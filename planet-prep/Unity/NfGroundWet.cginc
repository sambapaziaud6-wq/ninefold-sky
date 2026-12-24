// Draft written in the cloud; not yet compiled in Unity.
// Rain on the ground, drawn BY the ground: damp earth goes dark, and water stands in the hollows of level
// ground, most of all on lanes. It is part of the ground's own shader, as the big open-world games do it,
// because a sheet of water laid over a terrain never lies on it: Unity draws its terrain within some
// centimetres of the true heights (more with distance), so a film a centimetre thick is under the ground
// in one place and floats in the next. Here there is nothing to line up: the ground's own pixel becomes
// wet, and a foot, a wheel or a barrel standing in a puddle meets it exactly.
//
// The amounts are Core's (GroundWeather, Continent.PuddleShares), set as globals by SnowAndRain:
//   _NfGroundWet = (damp 0..1, share of open ground under water, share of trodden ground under water, frozen 0/1)
//   _NfRain      = rain falling now, 0..1 (rings on the water)
//
// USE, in every ground surface shader (the valley terrain's and the land tiles'), after albedo, smoothness
// and the tangent-space normal are known, and before snow is laid over them:
//   #include "NfGroundWet.cginc"
//   float water = NfGroundWet(IN.worldPos, worldNormal, trodden, holds, porous, o.Albedo, o.Smoothness, o.Normal);
//   o.Emission += NfGroundWetGlow(IN.worldPos);      // the sky in the puddles at full strength; see below
// worldNormal: the ground's normal in the world (its y decides whether water can stand).
// trodden:  0 open ground .. 1 a lane, road or yard: the weight of the road and bare-earth layers here.
// holds:    0 where water never stands (sand, gravel, scree), 1 elsewhere: 1 less the weight of those layers.
// porous:   how much the stuff darkens when damp: earth, sand and road 1, rock 0.6, grass 0.45.
// Multiply the returned water by (1 - snow) yourself if the shader lays snow afterwards, or call this only
// where snow is absent. Metallic stays 0. Returns the share of this pixel that is a mirror, 0..1.
#ifndef NF_GROUND_WET_INCLUDED
#define NF_GROUND_WET_INCLUDED

float4 _NfGroundWet;
float _NfRain;
// The game turns the sky's mirror image down for everything (RenderSettings.reflectionIntensity 0.3, so
// that nothing dry looks shiny). Water is a true mirror: _NfSkyGain = 1 / that intensity (set by WaterLook
// every frame) lets NfGroundWetGlow add the missing part on puddles only.
float _NfSkyGain;
// 1: NfGroundWetGlow returns a picture of the numbers instead (red trodden, green level, blue water), to
// see in the game which of them is missing when no puddle shows.
float _NfGroundWetDebug;
static float3 nfGwProbe = float3(0, 0, 0);     // trodden, level, water of the pixel, kept for NfGroundWetGlow

float NfGwHash(float2 p)
{
    float3 p3 = frac(float3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return frac((p3.x + p3.y) * p3.z);
}

float NfGwNoise(float2 p)
{
    float2 i = floor(p), f = frac(p);
    f = f * f * (3.0 - 2.0 * f);
    return lerp(lerp(NfGwHash(i), NfGwHash(i + float2(1, 0)), f.x), lerp(NfGwHash(i + float2(0, 1)), NfGwHash(i + float2(1, 1)), f.x), f.y);
}

// How low a point lies among the small hollows of the ground: about 0.2 (a hollow) to 0.8 (a rise),
// mean 0.5. Hollows some metres across with ragged edges.
float NfGwHollow(float2 xz)
{
    return 0.62 * NfGwNoise(xz / 3.1) + 0.26 * NfGwNoise(xz / 0.83 + 17.3) + 0.12 * NfGwNoise(xz / 0.23 + 5.1);
}

// Rings spreading from raindrops: one drop per 0.35 m square, each at its own moment.
float2 NfGwRings(float2 p, float t)
{
    float2 cell = floor(p / 0.35), slope = 0;
    for (int j = -1; j <= 1; j++)
        for (int i = -1; i <= 1; i++)
        {
            float2 c = cell + float2(i, j);
            float2 centre = (c + float2(NfGwHash(c), NfGwHash(c + 17.0))) * 0.35;
            float age = frac(t * 0.9 + NfGwHash(c + 5.0));
            float2 d = p - centre; float r = length(d) + 1e-4;
            float wave = sin((r - age * 0.45) * 60.0) * exp(-abs(r - age * 0.45) * 22.0) * (1.0 - age);
            slope += d / r * wave;
        }
    return slope;
}

float NfGroundWet(float3 worldPos, float3 worldNormal, float trodden, float holds, float porous, inout float3 albedo, inout float smoothness, inout float3 normalTS)
{
    float damp = _NfGroundWet.x;
    if (damp <= 0.001 && _NfGroundWet.y + _NfGroundWet.z <= 0.0005) return 0.0;
    trodden = saturate(trodden);
    nfGwProbe = float3(trodden, smoothstep(0.9925, 0.9990, worldNormal.y), 0.0);

    // Damp ground: darker, deeper in colour, a little glossy. Trodden earth turns to mud and darkens most.
    float dark = saturate(damp) * saturate(porous + 0.3 * trodden);
    float grey = dot(albedo, float3(0.30, 0.59, 0.11));
    albedo = lerp(grey.xxx, albedo, 1.0 + 0.2 * dark) * lerp(1.0, 0.58, dark);
    smoothness = lerp(smoothness, max(smoothness, 0.38), dark);

    // Standing water: on ground flatter than about seven degrees, in the lowest share of its hollows.
    float level = smoothstep(0.9925, 0.9990, worldNormal.y);
    float share = lerp(_NfGroundWet.y, _NfGroundWet.z, trodden) * level * saturate(holds);
    if (share <= 0.0005) return 0.0;
    // The height under which the asked share of the ground lies: the hollow measure's own spread, measured
    // over two million points and fitted (within 0.4% of the ground between 0.2% and 40%).
    float p = clamp(share, 0.001, 0.6);
    float odds = log(p / (1.0 - p));
    float brim = 0.4949 + 0.0994 * odds + 0.00683 * odds * odds;
    float hollow = NfGwHollow(worldPos.xz);
    float deep = (brim - hollow) / 0.035;                    // 0 at the water's edge, 1 where it is a centimetre deep
    float water = smoothstep(0.0, 1.0, deep);
    if (water <= 0.0) return 0.0;

    float frozen = _NfGroundWet.w;
    // Water: the ground under it shows darker, and the surface is a mirror (the lighting's own Fresnel
    // brings in the sky at a low angle and the sun's glint). Ice: pale and dull.
    albedo = lerp(albedo, lerp(albedo * 0.55, float3(0.60, 0.66, 0.70), frozen * 0.85), water);
    smoothness = lerp(smoothness, lerp(0.96, 0.55, frozen), water);
    float3 flat = float3(0, 0, 1);
    if (_NfRain > 0.01 && frozen < 0.5)
    {
        float far = distance(worldPos, _WorldSpaceCameraPos);
        if (far < 35.0) flat = normalize(float3(NfGwRings(worldPos.xz, _Time.y) * (0.22 * _NfRain * saturate((35.0 - far) / 10.0)), 1.0));
    }
    normalTS = normalize(lerp(normalTS, flat, water));
    nfGwProbe.z = water;
    return water;
}

// Call right after NfGroundWet, in the same surf function, and ADD the result to o.Emission (times
// (1 - snow) if snow is laid on afterwards): the part of the sky's mirror image on the puddles that the
// game's turned-down reflections leave out. With _NfGroundWetDebug it returns the numbers as colours.
float3 NfGroundWetGlow(float3 worldPos)
{
    if (_NfGroundWetDebug > 0.5) return nfGwProbe;
    float water = nfGwProbe.z;
    if (water <= 0.001 || _NfSkyGain <= 1.001) return float3(0, 0, 0);
    float3 V = normalize(_WorldSpaceCameraPos - worldPos);
    float fresnel = 0.04 + 0.96 * pow(1.0 - saturate(V.y), 5.0);
    float3 R = reflect(-V, float3(0, 1, 0));
    half4 env = UNITY_SAMPLE_TEXCUBE_LOD(unity_SpecCube0, R, 0);
    float3 sky = DecodeHDR(env, unity_SpecCube0_HDR);
    return water * fresnel * sky * (min(_NfSkyGain, 20.0) - 1.0) * lerp(1.0, 0.3, _NfGroundWet.w);
}

// PLAN B, for a ground shader that must stay on plain Lambert lighting (if Standard lighting makes the dry
// ground look different or costs too much): keep NfGroundWet for the dark damp ground and the water's
// place, carry its returned water to the shader's finalcolor function (SurfaceOutput.Gloss is free under
// Lambert), and there, in the base pass only (#ifdef UNITY_PASS_FORWARDBASE), call this. It lays the sky's
// mirror and the sun's glint on the water by hand. `weight` is the pass's share of the pixel (the terrain
// add pass's o.Alpha, 1 in a single pass), so two passes add up to one mirror.
void NfGroundWetMirror(float3 worldPos, float water, float weight, inout float3 color)
{
    if (water <= 0.001) return;
    float3 V = normalize(_WorldSpaceCameraPos - worldPos);
    float3 N = float3(0, 1, 0);
    float fresnel = 0.02 + 0.98 * pow(1.0 - saturate(V.y), 5.0);
    float3 R = reflect(-V, N);
    half4 env = UNITY_SAMPLE_TEXCUBE_LOD(unity_SpecCube0, R, 0);
    float3 sky = DecodeHDR(env, unity_SpecCube0_HDR);
    float3 L = normalize(_WorldSpaceLightPos0.xyz);
    float glint = pow(saturate(dot(N, normalize(V + L))), 400.0) * saturate(L.y * 4.0) * (1.0 - _NfGroundWet.w);
    float mirror = fresnel * lerp(1.0, 0.35, _NfGroundWet.w);
    color = lerp(color, color * (1.0 - mirror), water) + weight * water * (mirror * sky + _LightColor0.rgb * glint * 2.0);
}

#endif
