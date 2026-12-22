# 02 · Reading someone's level: colour bars, soul power, divine sense

Source: Samba, 2026-12-22: "on top of their head there should be a colour bar that changes depending on their level... if they're lower than you it tells their level... same level too, except if their soul power stops you... stronger: orange to thick red... if your soul power is strong enough you can see the level of anyone whose soul power is under yours", plus "I don't know what the tiger's life is at", plus the Martial Peak perception notes Samba attached. Builds on `game-aura` (concealment, perception tiers, killing intent).

References: World of Warcraft's difficulty colours (grey gives no XP, green, yellow within 2 levels, orange 3 to 4 above, red 5 to 9 above, skull 10+ above, [wiki](https://warcraft.wiki.gg/wiki/Mob_difficulty_colors)); Elden Ring and Monster Hunter for a health bar that only appears when relevant; Martial Peak for the rule that reading cultivation is a contest of soul against soul. The Martial Peak points below come from Samba's notes and general knowledge of the novel. A [realm description](https://www.webnovel.com/book/martial-peak-the-star-emperor_29248323300992905/martial-realms_78653526577830326) confirms that Immortal Ascension opens the Knowledge Sea and Divine Sense; the rest is not checked against the chapters.

## 1. What Martial Peak does (the rules we copy)

1. Cultivation is not visible to plain eyes. People judge by aura, by pressure, and above all by Divine Sense.
2. Divine Sense is born when the soul wakes, normally at the Immortal Ascension realm. It reads people and surroundings without eyes, and its strength is the strength of the soul, which is trained separately from the body realm.
3. A stronger soul reads a weaker one. A weaker soul probing a stronger one learns nothing, and the stronger one feels the probe. Probing someone is rude and can start a fight.
4. Experts hide their cultivation and look like ordinary people until they act. Secret arts and artifacts help both hiding and seeing.
5. When someone releases their aura on purpose, everyone nearby knows roughly how strong they are.

## 2. The bar

One thin bar above the head of every person, beast and monster within range.

- **Frame colour** = how strong they are compared with you (section 3).
- **Fill** = their health, shown once you have hit them, they are wounded, or you read them (section 4). Otherwise the bar is a full plain strip. This answers "I don't know what the tiger's life is at".
- **Text** to the right of the bar = what you managed to read: nothing, the realm name, or "Lv 37 · True Element". Their name appears above only once you know it.
- **Pips** for people who cannot tell colours apart: 1 to 4 small ▲ above the bar for stronger, ▼ for weaker.

Size about 90 × 8 pixels at 1080p, always facing the camera, same size on screen at any distance. Shown within 30 m and in line of sight (60 m for a locked-on target or one fighting you). Fades in over 0.2 s. At most 12 bars on screen, nearest and most dangerous first. Hidden during cutscenes and when the HUD is off. A setting offers "Always / Only when looking at them / Off".

## 3. Colours

`gap = their level − your level`. If the two of you are in different great realms, the colour is never milder than one step per realm of difference.

| Gap | Colour | Meaning | Pips |
|---|---|---|---|
| −20 or lower | grey | harmless to you, gives no XP | ▼▼▼ |
| −19 to −6 | pale blue | clearly weaker | ▼▼ |
| −5 to −1 | green | a little weaker | ▼ |
| 0 | white-green | your equal | none |
| +1 to +3 | amber | a little above you | ▲ |
| +4 to +9 | orange | stronger, be careful | ▲▲ |
| +10 to +19 | red | much stronger | ▲▲▲ |
| +20 or more | thick dark red, slow pulse | do not provoke | ▲▲▲▲ |

Colours are muted, never neon (Samba's standing rule on shiny things).

## 4. What you can read

Three results, decided by a contest. Definitions:

- `soul` is a stat every being has. It rises a little with each level and much more with soul training (meditation, soul arts, soul treasures). A typical being has `soul ≈ 10 × level`. Soul cultivators and old monsters have far more than their level suggests.
- `read = your soul × (1 + perception skill / 100)`
- `hide = their soul × (1 + concealment skill / 100) × (1.5 if they are actively concealing)`

| Case | Result |
|---|---|
| They are your level or lower, and `read ≥ hide` | **Exact**: "Lv 23 · Qi Transformation". This is Samba's base rule: weaker or equal shows the number. |
| They are your level or lower, but `read < hide` | Colour only. Their soul blocks you. |
| They are stronger than you, without a probe | Colour only, amber to dark red. |
| Any level, `read ≥ hide`, and you have Divine Sense | Exact, even if their level is above yours. A body-strong brute with a weak soul can be read by a soul cultivator below him. |
| Any level, `read ≥ 0.8 × hide` | **Realm only**: "True Element?", no number. |
| They are concealing and you fail | **A false reading.** The bar shows what they choose to show, usually grey or a low level. If your perception tier is Refined or better you get a small "?" at the end of the bar: something feels off. |

Other rules:
- **Beasts cannot conceal** (from `game-aura`). A beast's colour is always true, and its number shows if it is your level or lower. A beast king's bar is dark red to anyone below it.
- **Aura release.** Anyone who releases their aura, fights at full power, or goes through a breakthrough shows their true colour to everyone within the aura radius for as long as it lasts, then 10 s more.
- **Once read, remembered.** After you read someone exactly, the game remembers the value you read for that person. If they grow, your memory is out of date until you read them again.
- **Killing intent is separate.** A hidden expert who decides to attack you still triggers the killing-intent warning from `game-aura`, even if the bar says grey.

## 5. Divine Sense (the active probe)

Unlocks at the Immortal Ascension realm of the agreed ladder (use the ladder's level table; it is the 6th of 15 realms, so around level 34 if they are spread evenly). Below that realm you only have the passive reading above.

- One button (keyboard `Q` hold, gamepad click right stick). Sends a pulse to `15 m × your realm number`, through walls.
- Costs 5% spirit energy per pulse, 2 s cooldown.
- While it is active your `read` is multiplied by 1.5, and every being in range is checked.
- It also shows hidden people (stealth, illusions) whose `hide` you beat, and marks them on the minimap for 10 s.
- **Being noticed.** If the target's soul is at least 0.7 × yours, they feel it. At 1.0 × or more they know exactly who did it.
  - Proud or hostile and stronger: they confront you ("Who dares probe me?"), relationship −5, and may attack.
  - Peers: annoyed, relationship −1.
  - Guards and sect elders in their own hall: a warning the first time.
  - Much weaker: they feel a chill and do not know why.
- If your probe fails against a much stronger soul (their soul ≥ 3 × yours) you take soul backlash: 3 s of blurred vision.

## 6. Learnable arts and items

- **Aura-watching art** (rare, from a teacher or tablet): reads realm from the way the world's energy moves around a person, so it ignores concealment for targets up to 1 great realm above you. It does not beat a soul 2× yours.
- **Breath-hiding art**: raises concealment skill; costs a little spirit energy while on. This is what the player uses to look weak.
- Masks, robes and talismans give flat concealment bonuses. Spirit-eye pills give a short perception bonus.

Our own names for all of these, as agreed. Realm names come from the agreed ladder.

## 7. NPCs use the same rules on you

- Every NPC and beast runs the same contest against the player and against each other, and acts on what it perceives, not on the truth.
- Bandits attack those they read as weaker and back off from red. Merchants are politer to amber and above. Guards call a captain for a dark red stranger. Beasts flee from what they read as far stronger unless cornered, starving or defending young.
- The player gets a **Conceal** toggle (needs the breath-hiding art). While concealed, weaker NPCs treat you as a commoner: some content only opens when you look weak (ambushes, arrogant young masters) and some only when you look strong.
- Sect entrance tests read you properly with an artifact; concealment does not work there.

## 8. Data and build notes

Fields on every character: `level`, `realmIndex`, `soul`, `perceptionSkill`, `perceptionTier`, `concealSkill`, `isConcealing`, `shownLevel` (what a concealer displays), `auraReleasedUntil`, `canConceal` (false for beasts).

Per observer, a small cache: `targetId → { result, shownColour, shownText, readAtTime }`, refreshed every 0.5 s for visible targets only.

Unity:
- One pooled world-space canvas, 12 bar instances, positioned in `LateUpdate` at the head bone + 0.25 m. No canvas per character.
- Line of sight by one raycast per target per 0.25 s, staggered.
- A single `PerceptionService.Read(observer, target)` used by the bar, by NPC decisions and by the minimap, so all three always agree.

## 9. Tests

1. Level 20 player, level 12 wolf: green, "Lv 12".
2. Level 20 player, level 20 villager with soul 200: white-green, "Lv 20". Same villager with soul 400: white-green, no number.
3. Level 20 player, level 26 tiger: orange, two ▲, no number. Hit it: the fill starts showing health.
4. Level 20 player, level 45 elder: dark red, pulsing.
5. Concealed level 60 elder: grey to the level 20 player. He draws his sword in anger: dark red for the fight.
6. Level 45 soul cultivator with soul 900 probes a level 50 brute with soul 500: exact read. The brute does not notice (500 < 0.7 × 900).
7. Level 42 player probes a level 70 elder: fails, elder turns and speaks.
8. Player turns on Conceal at level 30 near level 15 bandits: they attack. Turn it off: they flee.
