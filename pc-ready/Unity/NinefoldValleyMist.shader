// Mist lying in valleys, for the Built-in pipeline. A full-screen pass: no particles, no lights, no textures but a 64 x 64 map of the valley floor.
Shader "Hidden/Ninefold/ValleyMist"
{
    Properties { _MainTex ("", 2D) = "white" {} }
    SubShader
    {
        Cull Off ZWrite Off ZTest Always
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma target 3.0
            #include "UnityCG.cginc"

            sampler2D _MainTex; float4 _MainTex_TexelSize;
            UNITY_DECLARE_DEPTH_TEXTURE(_CameraDepthTexture);
            sampler2D _Floor;            // r: height of the valley floor, g: depth of the valley
            float4 _FloorArea;           // xy: corner of the map in the world, z: 1 / its size
            float4x4 _Corners;           // rows: rays to the reach corners of the view
            float4 _MistColour, _MistSun; // rgb; _MistSun.a: strength of the glow toward the sun
            float3 _SunDir; float _Mist, _Reach;

            struct v2f { float4 pos : SV_POSITION; float2 uv : TEXCOORD0; float2 duv : TEXCOORD1; float3 ray : TEXCOORD2; };

            v2f vert (appdata_img v)
            {
                v2f o; o.pos = UnityObjectToClipPos(v.vertex); o.uv = v.texcoord.xy; o.duv = v.texcoord.xy;
                #if UNITY_UV_STARTS_AT_TOP
                if (_MainTex_TexelSize.y < 0) o.duv.y = 1 - o.duv.y;
                #endif
                float3 low = lerp(_Corners[0].xyz, _Corners[1].xyz, o.duv.x), high = lerp(_Corners[2].xyz, _Corners[3].xyz, o.duv.x);
                o.ray = lerp(low, high, o.duv.y);
                return o;
            }

            // The same numbers as Rules/SkyLight.MistDensity.
            float Density (float3 p)
            {
                float2 f = tex2Dlod(_Floor, float4((p.xz - _FloorArea.xy) * _FloorArea.z, 0, 0)).rg;
                float top = 2 + min(45, f.y * 0.35) * _Mist, above = p.y - f.x;
                float inside = above <= top ? 1 : exp(-(above - top) / (2 + top * 0.25));
                return 0.022 * _Mist * (0.25 + 0.75 * smoothstep(4, 40, f.y)) * inside;
            }

            fixed4 frag (v2f i) : SV_Target
            {
                fixed4 c = tex2D(_MainTex, i.uv);
                float depth = Linear01Depth(SAMPLE_DEPTH_TEXTURE(_CameraDepthTexture, i.duv));
                float3 way = i.ray * depth; float len = length(way); float3 dir = way / max(len, 1e-4);
                float reach = min(len, _Reach);
                // Twelve steps, close together near the eye; a fixed ripple per pixel hides the steps without shimmering from frame to frame.
                float grain = frac(52.9829189 * frac(dot(i.pos.xy, float2(0.06711056, 0.00583715))));
                float thick = 0, before = 0;
                for (int s = 0; s < 12; s++)
                {
                    float k = (s + grain) / 12.0, at = reach * k * k, to = reach * ((s + 1.0) / 12.0) * ((s + 1.0) / 12.0);
                    thick += Density(_WorldSpaceCameraPos + dir * at) * (to - before); before = to;
                }
                float hide = 1 - exp(-thick);
                float glow = pow(saturate(dot(dir, _SunDir)), 6) * _MistSun.a;
                c.rgb = lerp(c.rgb, _MistColour.rgb + _MistSun.rgb * glow, hide * 0.92);
                return c;
            }
            ENDCG
        }
    }
    Fallback Off
}
