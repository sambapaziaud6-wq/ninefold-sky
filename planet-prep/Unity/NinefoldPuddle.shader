// Draft written in the cloud; not yet compiled in Unity. Built-in pipeline, forward.
// Standing rain water on the ground: clear water. Looking down into it you see the ground itself, only wetter
// and darker; looking along it, it mirrors the sky (Fresnel: 2% straight down, 40% ten metres away). It has
// no colour of its own: a puddle painted mud-brown or sky-blue reads as a sheet laid on the land. The mesh's
// vertex colour alpha says how deep the water is at each corner (0 at the dry edge, 1 from about a
// centimetre), which gives the puddle its soft outline. Ice is the exception: pale and nearly opaque.
Shader "Ninefold/Puddle"
{
    Properties
    {
        _Wet ("How much darker the ground under the water looks", Range(0, 0.8)) = 0.42
        _Frost ("Frozen (0 water, 1 ice)", Range(0, 1)) = 0
        _Ripple ("Ripple (rain falling into it)", Range(0, 1)) = 0
        _Centre ("Where the viewer stands (set by PuddleField)", Vector) = (0, 0, 0, 0)
        _Far ("Metres from the viewer at which the puddles end", Float) = 36
    }
    SubShader
    {
        Tags { "Queue" = "Transparent-20" "RenderType" = "Transparent" "IgnoreProjector" = "True" }
        Pass
        {
            Tags { "LightMode" = "ForwardBase" }
            Blend One OneMinusSrcAlpha            // premultiplied: mirror added, ground darkened, no paint
            ZWrite Off
            Offset -1, -1
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_fog
            #pragma target 3.0
            #include "UnityCG.cginc"
            #include "Lighting.cginc"

            float _Wet, _Frost, _Ripple, _Far;
            float4 _Centre;

            struct appdata { float4 vertex : POSITION; fixed4 color : COLOR; };
            struct v2f
            {
                float4 pos : SV_POSITION;
                float3 world : TEXCOORD0;
                fixed depth : TEXCOORD1;
                UNITY_FOG_COORDS(2)
            };

            v2f vert(appdata v)
            {
                v2f o;
                o.pos = UnityObjectToClipPos(v.vertex);
                o.world = mul(unity_ObjectToWorld, v.vertex).xyz;
                o.depth = v.color.a;
                UNITY_TRANSFER_FOG(o, o.pos);
                return o;
            }

            float hash12(float2 p)
            {
                float3 p3 = frac(float3(p.xyx) * 0.1031);
                p3 += dot(p3, p3.yzx + 33.33);
                return frac((p3.x + p3.y) * p3.z);
            }

            // Rings spreading from raindrops: one drop per 0.35 m square, each at its own moment.
            float2 rings(float2 p, float t)
            {
                float2 cell = floor(p / 0.35), slope = 0;
                for (int j = -1; j <= 1; j++)
                    for (int i = -1; i <= 1; i++)
                    {
                        float2 c = cell + float2(i, j);
                        float2 centre = (c + float2(hash12(c), hash12(c + 17.0))) * 0.35;
                        float age = frac(t * 0.9 + hash12(c + 5.0));
                        float2 d = p - centre; float r = length(d) + 1e-4;
                        float wave = sin((r - age * 0.45) * 60.0) * exp(-abs(r - age * 0.45) * 22.0) * (1.0 - age);
                        slope += d / r * wave;
                    }
                return slope;
            }

            fixed4 frag(v2f i) : SV_Target
            {
                // Puddles are only drawn round the viewer: they thin out over the last 10 m instead of ending on a line.
                float edge = smoothstep(0.10, 0.45, i.depth) * saturate((_Far - distance(i.world.xz, _Centre.xz)) / 10.0);
                clip(edge - 0.01);
                float3 toEye = _WorldSpaceCameraPos - i.world;
                float far = length(toEye);
                float3 V = toEye / max(far, 1e-4);
                float2 slope = _Ripple > 0.001 && far < 40.0 ? rings(i.world.xz, _Time.y) * 0.25 * _Ripple * (1.0 - _Frost) : float2(0, 0);
                float3 N = normalize(float3(-slope.x, 1.0, -slope.y));

                float3 L = normalize(_WorldSpaceLightPos0.xyz);
                float3 daylight = _LightColor0.rgb * saturate(L.y * 1.5 + 0.1) + ShadeSH9(float4(0, 1, 0, 1));
                float fresnel = 0.02 + 0.98 * pow(1.0 - saturate(dot(N, V)), 5.0);
                float3 R = reflect(-V, N); R.y = abs(R.y);
                // Ice mirrors a blurred sky and is pale; water a sharp one and is dark.
                half4 env = UNITY_SAMPLE_TEXCUBE_LOD(unity_SpecCube0, R, _Frost * 4.0);
                float3 sky = DecodeHDR(env, unity_SpecCube0_HDR);
                float3 H = normalize(V + L);
                float3 glint = _LightColor0.rgb * pow(saturate(dot(N, H)), lerp(900.0, 60.0, _Frost)) * saturate(L.y * 4.0) * lerp(3.0, 0.4, _Frost);

                // What the water does to the picture: it mirrors (the sky comes in), and what is not mirrored
                // is the ground under it, darker for being wet; a little more so under deeper water.
                float mirror = edge * fresnel;
                float cover = edge * lerp(_Wet * 0.6, _Wet, i.depth);
                float3 coverColour = float3(0, 0, 0);
                // Ice: a pale sheet over the ground.
                cover = lerp(cover, edge * 0.9, _Frost);
                coverColour = lerp(coverColour, float3(0.62, 0.68, 0.72) * daylight, _Frost);
                float alpha = mirror + cover * (1.0 - mirror);
                float3 col = (sky + glint) * mirror + coverColour * cover * (1.0 - mirror);
                UNITY_APPLY_FOG_COLOR(i.fogCoord, col, unity_FogColor * alpha);
                return fixed4(col, alpha);
            }
            ENDCG
        }
    }
    FallBack Off
}
