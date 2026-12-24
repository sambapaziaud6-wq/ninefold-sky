// Draft written in the cloud; not yet compiled in Unity. Built-in pipeline, forward.
// Goes to Assets/Shaders/ in the game project.
//
// Water as light sees it, instead of a blue sheet:
//  - you look THROUGH it: what lies behind is drawn bent by the ripples (refraction);
//  - the water takes colour away with every metre the light travels in it, red first, so a hand's depth is
//    clear as glass, a metre is faintly green, and deep water goes blue-green and dark (Beer-Lambert);
//  - the surface mirrors the sky more the flatter you look along it (Fresnel), plus the sun's glint;
//  - the edge is soft and carries a thin line of foam where the water is a few centimetres deep.
// Needs the camera's depth texture (WaterLook.cs asks for it).
Shader "Ninefold/OneWater"
{
    Properties
    {
        // The colour comes from ONE rule for every water (PlanetCore's WaterColour): how deep it is, and what it
        // carries, which the mesh gives as vertex colour (red silt, green glacier milk, blue peat, alpha the
        // share of sea water). No kind of water has a colour of its own. A mesh without vertex colours reads
        // as white, which is all sea water: clear. WaterLook sets these numbers for every material at once.
        _WaveScale ("Ripple size, metres", Float) = 2.2
        _WaveStrength ("Ripple strength (0 glass)", Range(0, 1)) = 0.16
        _Swell ("Share of the largest ripples (sea 1.2, brook 0.25)", Range(0, 2)) = 1.2
        _WaveSpeed ("Ripple speed", Float) = 0.35
        _Flow ("Drift of the ripples (x, z)", Vector) = (0.3, 0.1, 0, 0)
        _Refraction ("Bending of what lies behind", Range(0, 0.1)) = 0.022
        _FoamDepth ("Foam where shallower than, metres", Float) = 0.10
        _Foam ("Foam amount", Range(0, 1)) = 0.30
        _EdgeFade ("Soft edge over, metres", Float) = 0.05
        _SunGloss ("Sharpness of the sun's glint", Float) = 700
    }
    SubShader
    {
        Tags { "Queue" = "Transparent-10" "RenderType" = "Transparent" "IgnoreProjector" = "True" }
        GrabPass { "_NinefoldWaterBehind" }
        Pass
        {
            Tags { "LightMode" = "ForwardBase" }
            Blend SrcAlpha OneMinusSrcAlpha
            ZWrite Off
            Cull Off
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_fog
            #pragma target 3.0
            #include "UnityCG.cginc"
            #include "Lighting.cginc"

            sampler2D _NinefoldWaterBehind;
            UNITY_DECLARE_DEPTH_TEXTURE(_CameraDepthTexture);
            float4 _NinefoldWaterClear, _NinefoldWaterClearBody, _NinefoldWaterSiltBody, _NinefoldWaterMilkBody, _NinefoldWaterPeatBody, _NinefoldWaterSiltDims, _NinefoldWaterMilkDims, _NinefoldWaterPeatDims;
            float _WaveScale, _WaveStrength, _WaveSpeed, _Swell; float4 _Flow;
            float _Refraction, _FoamDepth, _Foam, _EdgeFade, _SunGloss;
            // The sun's shadows as the screen sees them (WaterLook hands them over with a command buffer on
            // the sun: water is drawn after the solid world and gets none by itself). 1 lit, 0 in shadow.
            sampler2D _NfSunShadow; float _NfSunShadowOn;
            // 1 / the strength the game gives the sky's mirror image (0.3, against shine on dry things): water mirrors all of it.
            float _NfSkyGain;

            struct v2f
            {
                float4 pos : SV_POSITION;
                float3 world : TEXCOORD0;
                float4 screen : TEXCOORD1;      // xy/w: screen place; z: eye depth of the surface
                float4 grab : TEXCOORD2;
                UNITY_FOG_COORDS(3)
                fixed4 tone : COLOR;            // silt, milk, peat, share of sea water
            };

            v2f vert(appdata_full v)
            {
                v2f o;
                o.tone = v.color;
                o.pos = UnityObjectToClipPos(v.vertex);
                o.world = mul(unity_ObjectToWorld, v.vertex).xyz;
                o.screen = ComputeScreenPos(o.pos);
                COMPUTE_EYEDEPTH(o.screen.z);
                o.grab = ComputeGrabScreenPos(o.pos);
                UNITY_TRANSFER_FOG(o, o.pos);
                return o;
            }

            float hash12(float2 p)
            {
                float3 p3 = frac(float3(p.xyx) * 0.1031);
                p3 += dot(p3, p3.yzx + 33.33);
                return frac((p3.x + p3.y) * p3.z);
            }

            // Smooth noise and its slope: x the value, yz the slope.
            float3 noised(float2 x)
            {
                float2 i = floor(x), f = frac(x);
                float2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
                float2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
                float a = hash12(i), b = hash12(i + float2(1, 0)), c = hash12(i + float2(0, 1)), d = hash12(i + float2(1, 1));
                float k1 = b - a, k2 = c - a, k4 = a - b - c + d;
                return float3(a + k1 * u.x + k2 * u.y + k4 * u.x * u.y, du * float2(k1 + k4 * u.y, k2 + k4 * u.x));
            }

            // The slope of the rippled surface at a place: three sizes of ripple drifting different ways.
            float2 ripple(float2 p, float t, float far)
            {
                float2 flow = _Flow.xy;
                float3 n1 = noised(p / _WaveScale + flow * t * _WaveSpeed + float2(0.0, t * 0.11));
                float3 n2 = noised(p / (_WaveScale * 0.37) - flow.yx * t * _WaveSpeed * 1.7 + float2(t * 0.23, 0.0));
                float3 n3 = noised(p / (_WaveScale * 3.1) + flow * t * _WaveSpeed * 0.4);
                // The small ripples fade with distance (they would only sparkle as noise there).
                float small = saturate(1.0 - far / 140.0), middle = saturate(1.0 - far / 500.0);
                return ((n1.yz - 0.0) * middle + (n2.yz) * 0.5 * small + n3.yz * _Swell) * _WaveStrength;
            }

            fixed4 frag(v2f i, fixed facing : VFACE) : SV_Target
            {
                float3 toEye = _WorldSpaceCameraPos - i.world;
                float far = length(toEye);
                float3 V = toEye / max(far, 1e-4);
                float t = _Time.y;

                float2 slope = ripple(i.world.xz, t, far);
                float3 N = normalize(float3(-slope.x, 1.0, -slope.y));
                bool below = facing < 0;                       // the eye is under the surface, looking up
                if (below) N = -N;

                // How much water lies behind this point of the surface.
                float2 uv = i.screen.xy / i.screen.w;
                float surfZ = i.screen.z;
                float sceneZ = LinearEyeDepth(SAMPLE_DEPTH_TEXTURE(_CameraDepthTexture, uv));
                float thick = max(sceneZ - surfZ, 0.0);

                // What lies behind, bent by the ripples; never something in front of the water.
                float2 bend = N.xz * _Refraction * saturate(thick * 1.5) / (1.0 + surfZ * 0.03);
                float2 uv2 = uv + bend;
                float sceneZ2 = LinearEyeDepth(SAMPLE_DEPTH_TEXTURE(_CameraDepthTexture, uv2));
                if (sceneZ2 < surfZ) { bend = 0; sceneZ2 = sceneZ; }
                float4 grabAt = i.grab; grabAt.xy += bend * i.grab.w;
                float3 behind = tex2Dproj(_NinefoldWaterBehind, UNITY_PROJ_COORD(grabAt)).rgb;

                float along = max(sceneZ2 - surfZ, 0.0) * far / max(surfZ, 1e-3);     // metres the light travels under water to the eye
                float deep = along * abs(V.y);                                        // metres straight down

                float3 L = normalize(_WorldSpaceLightPos0.xyz);
                // Under trees or a cliff's shadow the sun does not reach the water: no glint, no sunlit foam, no
                // sunlit glow in the water. (The shadow is read where the eye sees the bed, which for a brook is
                // the same place; beyond the shadow distance everything counts as lit.)
                float shade = lerp(1.0, tex2D(_NfSunShadow, uv).r, _NfSunShadowOn);
                float3 skylight = ShadeSH9(float4(0, 1, 0, 1));
                float3 daylight = _LightColor0.rgb * saturate(L.y * 1.5 + 0.1) * shade + skylight;

                float3 col;
                if (below)
                {
                    col = behind;                               // from under water the surface is a bent window to the sky
                }
                else
                {
                    // Twice the path: light goes down to the bed and comes back up to the eye.
                    float3 carried = i.tone.rgb * (1.0 - saturate(i.tone.a));
                    float sum = carried.r + carried.g + carried.b, load = min(1.0, sum), share = sum > 1e-5 ? load / sum : 0.0;
                    float3 dims = _NinefoldWaterClear.rgb + carried.r * _NinefoldWaterSiltDims.rgb + carried.g * _NinefoldWaterMilkDims.rgb + carried.b * _NinefoldWaterPeatDims.rgb;
                    float3 own = _NinefoldWaterClearBody.rgb * (1.0 - load) + (carried.r * _NinefoldWaterSiltBody.rgb + carried.g * _NinefoldWaterMilkBody.rgb + carried.b * _NinefoldWaterPeatBody.rgb) * share;
                    float3 through = exp(-dims * (along + deep));
                    float3 body = behind * through + own * daylight * (1.0 - through);

                    float fresnel = 0.02 + 0.98 * pow(1.0 - saturate(dot(N, V)), 5.0);
                    float3 R = reflect(-V, N); R.y = abs(R.y);
                    half4 env = UNITY_SAMPLE_TEXCUBE_LOD(unity_SpecCube0, R, 0);
                    float3 sky = DecodeHDR(env, unity_SpecCube0_HDR) * (_NfSkyGain > 0.0 ? min(_NfSkyGain, 20.0) : 1.0);
                    // The sky's picture has the sun's disc in it: in shadow that mirror image is hidden too.
                    float atSun = saturate((dot(R, L) - 0.94) / 0.05) * (1.0 - shade);
                    sky = lerp(sky, min(sky, skylight * 1.6), atSun);
                    col = lerp(body, sky, fresnel);

                    float3 H = normalize(V + L);
                    float glint = pow(saturate(dot(N, H)), _SunGloss) * saturate(L.y * 4.0) * shade;
                    col += _LightColor0.rgb * glint * 3.0;

                    // A thin broken line of foam where the water is a few centimetres deep.
                    float line0 = saturate(1.0 - deep / max(_FoamDepth, 1e-3));
                    float broken = noised(i.world.xz * 2.3 + float2(t * 0.3, -t * 0.2)).x;
                    float foam = line0 * line0 * _Foam * smoothstep(0.25, 0.8, broken + line0 * 0.5);
                    col = lerp(col, daylight * 0.85, foam);
                }

                float alpha = below ? 1.0 : saturate(thick / max(_EdgeFade, 1e-3));
                UNITY_APPLY_FOG(i.fogCoord, col);
                return fixed4(col, alpha);
            }
            ENDCG
        }
    }
    FallBack Off
}
