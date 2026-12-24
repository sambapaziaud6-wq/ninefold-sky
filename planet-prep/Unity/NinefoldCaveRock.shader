// Draft written in the cloud; not yet compiled in Unity. Built-in pipeline, forward.
// The rock of a cave. Two things make a cave a cave:
//  - Daylight only reaches as far as the mesh says (vertex colour alpha, CaveMesh.Daylight: 1 under the
//    open sky at a mouth, 0 some 30 m in). The sun, the sky's light and the sky's reflection get that share;
//    a lamp or a fire (the added light passes) gets all of its own. Deep walls are black until a light
//    comes, and a tunnel's far end is dark.
//  - It takes no scene fog: the weather's haze has no business underground (with it the far end of a
//    tunnel was a disc of the sky's colour).
// The rock itself is one tiling rock texture laid on from three sides (the mesh has no texture
// coordinates), so it neither stretches on walls nor shows the mesh's flat pieces as plain colour.
Shader "Ninefold/CaveRock"
{
    Properties
    {
        _MainTex ("Rock", 2D) = "gray" {}
        _Tint ("Tint", Color) = (0.82, 0.80, 0.76, 1)
        _Scale ("Metres one tile covers", Float) = 3.0
        _Glossiness ("Smoothness", Range(0, 1)) = 0.10
        _Deep ("Daylight left in the depths", Range(0, 0.2)) = 0.0
    }
    SubShader
    {
        Tags { "RenderType" = "Opaque" }
        LOD 300
        CGPROGRAM
        #pragma surface surf Standard fullforwardshadows nofog finalcolor:daylight
        #pragma target 3.0

        sampler2D _MainTex;
        fixed4 _Tint;
        float _Scale, _Glossiness, _Deep;
        // The game dims all light by how far inside the viewer is (for the player, things carried, the air).
        // The rock has its own measure, place by place, so it takes that dimming off again: 1 outside,
        // 1 - 0.97 x darkness inside, set by whoever dims the lights. 0 (never set) counts as 1.
        float _NfCaveLit;

        struct Input
        {
            float3 worldPos;
            float3 worldNormal;
            fixed4 color : COLOR;
        };

        void surf(Input IN, inout SurfaceOutputStandard o)
        {
            float3 n = abs(normalize(IN.worldNormal));
            float3 w = n * n * n * n;
            w /= (w.x + w.y + w.z);
            float3 p = IN.worldPos / _Scale;
            fixed3 c = tex2D(_MainTex, p.zy).rgb * w.x + tex2D(_MainTex, p.xz).rgb * w.y + tex2D(_MainTex, p.xy).rgb * w.z;
            // A second, larger layer breaks the tiling's repeat along a long passage.
            fixed3 big = tex2D(_MainTex, p.zy * 0.23).rgb * w.x + tex2D(_MainTex, p.xz * 0.23).rgb * w.y + tex2D(_MainTex, p.xy * 0.23).rgb * w.z;
            o.Albedo = c * lerp(0.75, 1.25, dot(big, fixed3(0.33, 0.34, 0.33))) * _Tint.rgb;
            o.Metallic = 0;
            o.Smoothness = _Glossiness;
            o.Alpha = 1;
        }

        void daylight(Input IN, SurfaceOutputStandard o, inout fixed4 color)
        {
            #ifndef UNITY_PASS_FORWARDADD
            // The base pass holds the sun, the sky's light and the sky's reflection: daylight, all of it.
            float day = IN.color.a;
            color.rgb *= max(_Deep, day * day) / (_NfCaveLit > 0.0 ? max(_NfCaveLit, 0.03) : 1.0);
            #endif
        }
        ENDCG
    }
    FallBack "Diffuse"
}
