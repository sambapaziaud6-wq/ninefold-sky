# 03 · Round minimap with compass, and the online/offline light

Source: Samba, 2026-12-22: people give directions like "north-west" but nothing on screen shows north; wants "a circular minimap like Call of Duty but round, zoomed on where you are, with the four directions, that turns with you, you are the point of view"; and "a box where it's written online or offline, green when online, red when offline".

References: Call of Duty (rotating minimap, player arrow fixed in the centre), GTA V and Red Dead Redemption 2 (round minimap, north marker riding on the ring, objective markers that slide to the rim when off-map), The Witcher 3 (round minimap with rotation as an option), Skyrim (compass headings).

## 1. Minimap

**Place and size.** Top right of the screen, 190 px across at 1080p (scales with resolution), 24 px from the edges, inside the safe area. A thin dark ring frames it. 85% opaque.

**Rotation.** The map turns so that "up" on the minimap is always the way the camera is looking. The player arrow stays in the centre pointing up. In first person this is exactly where you look. An option in settings locks north up instead (then the arrow turns).

**Compass ring.** The letters N, E, S, W ride on the ring and turn with the map. N is red and slightly larger, the others are pale. Small ticks every 45°. Under the minimap a small label gives the heading as text and degrees, for example "NW 315°", so a direction heard from an NPC can be matched exactly.

**North** is the direction to the planet's north pole along the ground (see `01-planet-and-water.md`, section 4.1). The sun rises in the east and sets in the west, so the sky agrees with the compass.

**Zoom.** Radius of world shown: 60 m indoors and in villages, 120 m on foot, 250 m riding or flying. It changes by itself with a 0.5 s blend. D-pad up or `=`/`-` cycles it by hand.

**What it shows**
- Ground from the same height function as the world: land tinted by biome, sand, water in blue, roads and paths as lines, building footprints, walls, bridges.
- Fog of war: places never seen are a dark parchment tone. The existing fog-of-war data is shared with the big map.
- Icons only for things you know: discovered shops, shrine, inn, smith, guild, your home, your mount, companions. A shop you have never seen has no icon.
- People and beasts are **not** drawn by default. Exceptions: your companions and mount (always), anyone you revealed with Divine Sense (10 s), a tracked quarry while the tracking skill is active, and attackers who have hit you (red dot for 5 s). This keeps strangers' strength and position something you must sense.
- Quest or waypoint marker: inside the map when in range, otherwise a small arrow that slides along the rim in its direction, with distance ("1.2 km").
- Height hint: a small ▲ or ▼ on an icon if it is more than 5 m above or below you.
- Indoors and in caves: the floor plan of the level you are on, grey.

**Controls.** `M` or the View/Back button opens the big map. Holding D-pad down hides the minimap. Opening and closing the map must never lock movement (bug B1 in `09-bugs.md`).

**NPC directions.** When an NPC gives directions it uses the same north: one of 8 compass words, a rough distance, and a landmark. "North-west, about a thousand paces, past the mill." The dialogue system gets `Compass.Describe(from, to)` so every NPC and every quest text is consistent.

### Unity build

1. `MinimapCamera`: orthographic, looks straight down from 300 m above the player, `orthographicSize` = zoom radius, culling mask = `MinimapTerrain`, `MinimapIcons` only. Its Y rotation follows the main camera's yaw (or 0 when north is locked).
2. Renders into a 512 × 512 RenderTexture every 0.1 s (not every frame) and when the player turns more than 2°. Cost target under 0.4 ms.
3. The ground under it is not the real scene. A cheap flat mesh per terrain chunk on the `MinimapTerrain` layer carries a small baked colour texture (biome tint, water, roads, footprints). This is cheaper than drawing the real world twice and looks cleaner.
4. UI: a `RawImage` with a material that cuts a circle with a soft edge in the shader. Do not use a UI `Mask` (it costs an extra pass and gives jagged edges).
5. Icons are sprites on the `MinimapIcons` layer that counter-rotate so they stay upright. Rim markers are UI elements placed by angle.
6. The N/E/S/W letters are UI elements placed at `angle = heading of north − camera yaw`.
7. Fog of war is a second texture multiplied in the shader.

### Tests
1. Face the rising sun: E is at the top of the ring.
2. Turn 360°: the map turns smoothly, the arrow never moves, letters stay upright.
3. Ask an NPC for the shrine, read "north-east", turn until NE is on top, walk: you arrive.
4. Stand in a place you have never been: surroundings beyond sight are fogged.
5. Mount a horse: zoom widens. Enter a house: zoom narrows and the floor plan shows.
6. Open and close the big map 20 times with keyboard and with the controller: movement works every time.

## 2. Online / offline light

**What it means.** The game works offline. Online adds the cloud brain for NPC talk (Samba's Groq key); offline, NPCs use the local model. Samba wants to see at a glance which one is active and whether the Wi-Fi is up.

**Look.** A small pill at the top left, under the health and energy bars: a dot and a word.
- Green dot, "Online".
- Red dot, "Offline".
- Amber dot, "Checking…" only during the first check after launch.
- A second, smaller line under it says which NPC brain is in use: "NPC voices: cloud" or "NPC voices: local". This catches the case where the internet is up but the cloud key or service fails.
- When the state changes, the pill grows slightly for 2 s and a soft tone plays once. No pop-up.

**How to check (Unity)**
1. Fast test each 5 s: `Application.internetReachability`. If it says not reachable, show Offline at once.
2. Real test each 20 s, and immediately after any failed cloud NPC call: a `UnityWebRequest` HEAD to the cloud NPC service's host with a 4 s timeout. Any HTTP answer, even 401 or 404, counts as online, because it proves the route works. Do not send the API key with this request.
3. Two failures in a row switch to Offline. One success switches to Online. This stops flicker on weak Wi-Fi.
4. `ConnectionStatus.IsOnline` is the single flag the NPC dialogue system reads to choose cloud or local. If a cloud call fails or takes more than 6 s, that reply falls back to local and the second line shows "local" until the next success.
5. All checks run in a coroutine with async requests. They never block a frame.

**Tests**
1. Turn Wi-Fi off: red "Offline" within 10 s, NPCs still answer through the local model.
2. Turn it back on: green within 25 s.
3. Break the API key on purpose: stays green "Online", second line says "local".
