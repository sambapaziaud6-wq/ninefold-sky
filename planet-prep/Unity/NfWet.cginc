// Wet cloth, hair, skin and fur: darker and more saturated where water is held, shining where it still runs.
// The amounts come from Wetness.cs per renderer (a property block), in eight bands from the soles to the top
// of the head, so only what went under water is wet and the line between wet and dry follows the body however
// it stands, lies or swims.
//
// USE, in Cloth.shader, Skin.shader, Hair.shader and Pelt.shader:
//   #include "NfWet.cginc"
//   ... in the surface function, after albedo and smoothness are known:
//   NfWet(IN.worldPos, 1.0, o.Albedo, o.Smoothness);      // cloth 1.0, fur 0.8, hair 0.7, skin 0.12
// The surface Input needs `float3 worldPos;`. Hair has no smoothness property: give it a local float (its
// present constant) and use the result for its highlight. Nothing changes for a body that was never wet:
// with no block set every value is 0 and the function returns at once.
#ifndef NF_WET_INCLUDED
#define NF_WET_INCLUDED

float4 _NfWetFeet;      // xyz: the soles, world. w: 1 when this body is wet at all
float4 _NfWetUp;        // xyz: soles to the top of the head, divided by its length squared
float4 _NfWetSoakA, _NfWetSoakB;      // water held in the cloth, bands 0..3 and 4..7 (0 at the feet)
float4 _NfWetSheenA, _NfWetSheenB;    // water still running, the same bands

float NfWetBand(float4 a, float4 b, float i)
{
    i = clamp(i, 0.0, 7.0);
    float4 pick = i < 3.5 ? a : b;
    float j = i < 3.5 ? i : i - 4.0;
    return j < 0.5 ? pick.x : j < 1.5 ? pick.y : j < 2.5 ? pick.z : pick.w;
}

// porosity: how much the stuff drinks. Cloth 1, fur 0.8, hair 0.7, skin 0.12 (skin hardly darkens, it shines).
void NfWet(float3 worldPos, float porosity, inout float3 albedo, inout float smoothness)
{
    if (_NfWetFeet.w < 0.5) return;
    float h = saturate(dot(worldPos - _NfWetFeet.xyz, _NfWetUp.xyz)) * 8.0 - 0.5;
    float i = floor(h), u = h - i;
    float soak = lerp(NfWetBand(_NfWetSoakA, _NfWetSoakB, i), NfWetBand(_NfWetSoakA, _NfWetSoakB, i + 1.0), u);
    float sheen = lerp(NfWetBand(_NfWetSheenA, _NfWetSheenB, i), NfWetBand(_NfWetSheenA, _NfWetSheenB, i + 1.0), u);
    // Wet cloth looks dark until it is nearly dry, and gives back about half the light of dry cloth
    // (water fills the weave, light goes in deeper and comes out more coloured).
    float dark = sqrt(saturate(soak)) * porosity;
    float grey = dot(albedo, float3(0.30, 0.59, 0.11));
    albedo = lerp(grey.xxx, albedo, 1.0 + 0.25 * dark) * lerp(1.0, 0.52, dark);
    // A film of running water shines on what does not drink it: wet skin gleams. Cloth, fur and hair take
    // the water in: they go dark and only a little glossy, never like a mirror. (With one shine for all,
    // streaming cream trousers under a bright sky gave back as much light as dry ones and did not look wet.)
    float film = lerp(0.86, 0.42, saturate(porosity));
    smoothness = max(smoothness, lerp(smoothness + 0.10 * dark, film, saturate(sheen)));
}

#endif
