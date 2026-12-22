# 11 · How fights look and feel at each of the first six realms

Source: Samba, 2026-12-22, wants fights to feel like the cultivation comics Samba reads. Section 6 is agreed with Samba; the rest is a first draft for Samba to correct.

**Basis.** What each realm can do comes from `10-how-people-grow.md`. The moves, names and numbers here are our own. No Martial Peak chapter was read and no move is copied from it. Footwork, kicks and hit detection follow `08-combat-and-movement.md`. Energy costs follow `04-energy-and-xp.md`. Looks follow the aura and element rules in project memory: energy is shown through air, dust, heat, frost and pressure, never as a neon shell.

References for feel: Sifu (weight of bare-hand hits), Sekiro (parry rhythm and posture), Ghost of Tsushima (stances, wind and leaves), Black Myth: Wukong (big strikes that move the ground), Devil May Cry 5 (air combos), Dragon Ball FighterZ (readable long-range power).

## 1. One idea per realm

| Realm | The idea | What a bystander sees | Largest mark on the ground |
|---|---|---|---|
| Tempered Body | flesh and bone | two people hitting hard; dust, sweat, bruises | scuffs, a cracked board |
| Initial Element | power inside the body | veins stand out, the hit lands with a deep thud and the target slides | a 0.3 m crack mark |
| Qi Transformation | power leaves the body | palm blasts, energy along a blade, a shield of thick air | crater 1 to 2 m wide |
| Separation and Reunion | power takes a shape and a path | the element is clear: frost, embers, grit; a righteous or a demonic feel | crater 2 to 4 m wide, a small tree falls |
| True Element | the fight leaves the ground | flight, dives, long blade waves | crater 6 to 10 m wide, a line of trees falls |
| Immortal Ascension | the soul joins the fight | people stop before a blow is struck; artifacts fly on their own | crater 10 to 16 m wide, plus a pressure field |

Widths are across. They fit the low and middle bands of `game-dynamic-world`; the high bands belong to later realms.

## 2. Shared rules

- **Stance.** Every fighter has a guard they return to: fists, one-hand blade, two-hand blade, spear, staff or caster. Entering combat raises the guard in 0.25 s.
- **Rhythm.** Basic attacks land every 0.35 to 0.5 s. An art has a tell of 0.3 s at low realms and up to 0.9 s for the biggest, so it can be read and answered.
- **Block and parry.** Holding block cuts basic damage by 80%. Blocking in the 0.15 s before the hit is a parry: no damage, and the attacker is open for 0.8 s. Neither costs energy.
- **Balance.** Each fighter has a hidden balance value. Heavy hits, parries and pushes lower it; at zero they stagger for 1.2 s. It refills after 3 s without being hit.
- **Realm gap.** One realm above: you take 30% less and deal 30% more. Two above: 60%. Three or more: basic attacks from the weaker side do nothing visible beyond a flinch of cloth. Art, poison, traps and numbers can still help across one realm.
- **Clash.** Two arts of similar strength that meet push against each other for up to 1.5 s, then burst. The stronger art passes through with what is left of its force.
- **Hurt bodies.** Health under 50%: breathing hard, torn clothes, blood. Under 20%: limping, one arm low.

## 3. The six realms

Damage is a multiple of the fighter's basic hit. Cooldown is in seconds.

### 3.1 Tempered Body: bone against bone
- **Feels like** a real street or ring fight. No energy effects at all.
- **Moves:** the full set of punches, kicks, low strikes and running attacks. Add a **clinch** (grab within 0.8 m, then knee, throw or push) and a **sweep** that drops a target with low balance.
- **Look:** dust at the feet, sweat, reddened knuckles, a dull slap or crack by where it lands.
- **World:** planks and thin fences break. Trees only shake.
- **Growth:** at stage 7 the breath starts to steady between hits, a sign that energy is waking.

### 3.2 Initial Element: power under the skin
| Art | Effect | Damage | Energy | Cooldown |
|---|---|---|---|---|
| Filled Fist (or foot, or blade) | next touch hit staggers | 1.5 | 12 | 3 |
| Rooted Stance | 2 s, cannot be pushed, takes 40% less | none | 12 | 8 |
| Spring Step | one 4 m dash along the ground, feet push off and land | none | 10 | 4 |

- **Look:** skin flushes, veins rise on the striking arm, sleeve snaps from the force. The target's back foot ploughs a short furrow.
- **World:** a missed Filled Fist cracks a brick or snaps a trunk under 20 cm.

### 3.3 Qi Transformation: power leaves the hand
| Art | Effect | Damage | Energy | Cooldown |
|---|---|---|---|---|
| Qi Palm | 4 m blast, pushes 2 m; held 1 s it reaches 8 m | 1.4 (held 2.2) | 12 (held 24) | 4 |
| Edge Wave (needs a blade) | a thin crescent, 10 m | 1.6 | 18 | 5 |
| Air Shield | thick air in front, absorbs 3 basic hits, 4 s | none | 20 | 12 |

- **Look:** a ripple of bent light with dust and leaves dragged behind it, faintly tinted by the element. The shield is visible mainly where rain, dust or blows touch it.
- **World:** grass flattens along the path; water parts for a moment; first real craters.
- **Turning point:** fights now have range. A Tempered Body fighter must close the distance or lose.

### 3.4 Separation and Reunion: a shape and a path
The element decides how the same art behaves:

| Element | Added effect |
|---|---|
| Fire | burns for 3 s, dries and lights grass and wood by the material rules |
| Water, ice | slows 30% for 3 s, wet ground freezes |
| Earth | short wall or raised stones, more push |
| Metal | ignores 25% of armour, blades ring |
| Wood | roots hold a target for 1 s, small self-heal |
| Wind | wider and faster, less damage, carries fire downwind |
| Lightning | jumps to a second target within 3 m, interrupts |

- **New art, Twin Current:** two small streams circle the arms and strike from both sides. Damage 2.4, energy 30, cooldown 10.
- **The path shows.** A righteous fighter's energy settles after a fight. A demonic one's lingers: dim light, silent birds, wilted grass within 3 m. Taking power from a fallen enemy is offered here for the first time, with its price shown.

### 3.5 True Element: the fight leaves the ground
- **Flight in combat:** hover, dash 12 m, climb, dive. Costs 4 energy per second in combat. At zero energy you glide down; you do not drop like a stone unless stunned.

| Art | Effect | Damage | Energy | Cooldown |
|---|---|---|---|---|
| Falling Star Dive | from 10 m or higher, lands with a shock ring 5 m in radius | 3.0 | 45 | 14 |
| Long Edge | blade wave of 40 m that cuts a line through brush and young trees | 2.4 | 35 | 9 |
| Body Mantle | 8 s, 35% less damage taken, element touches those who strike you | none | 40 | 25 |

- **Look:** a pressure ring in the dust at take-off, cloth and hair streaming, a trail of mist or embers. In close fights the two fly around each other and meet in short bursts, not a constant blur, so the player can follow.
- **Camera:** pulls back to 9 m, keeps both fighters in view, and never spins on its own.
- **World:** roofs lose tiles, trees fall in a line. Villagers run for cover and guards come, because flying fighters over a village are a crime by its rules board.

### 3.6 Immortal Ascension: the soul joins in
- **Divine Sense in a fight:** you see an attack's tell 0.2 s earlier, and hidden enemies within range are outlined by moving dust.

| Art | Effect | Damage | Energy | Cooldown |
|---|---|---|---|---|
| Soul Needle | 15 m, passes through body armour; the soul contest from `02` decides if it works. If it fails, you are dazed 1.5 s | 2.0 to the soul | 40 | 10 |
| Weight of Presence | 12 m field; weaker beings slow 40%, those two realms below kneel | none | 8 per second | 20 |
| Guided Artifact | your bonded weapon flies and strikes on its own for 10 s | 0.8 per hit | 50 | 30 |

- **Look:** a soul attack has almost no light. Sound drops out, the edge of the screen darkens, the target's eyes lose focus, and the blow arrives in silence.
- **World:** the pressure field cracks the ground slowly, birds leave, candles bend away.

## 4. How opponents use this

- Beasts use the same steps through their bodies: a low beast bites and charges; one at Qi Transformation spits or roars its element; one at True Element flies or leaps very far; one at Immortal Ascension stares and freezes you.
- People choose sensibly. They test you with basics, use an art when you are off balance, and flee, bargain or beg when they read that they will lose.
- Strong elders do not waste power: against someone two realms below they use only basics and presence.

## 5. Build order and tests

1. Shared rules in section 2, with Tempered Body, on the current build.
2. Initial Element and Qi Transformation (these replace the rope skill).
3. The element table, using one effect graph per element shared by all arts.
4. Flight combat, after normal flight works.
5. Soul arts, after the soul stat and Divine Sense exist.

Tests:
1. Two Tempered Body fighters: no glow of any kind, feet planted, a clinch and a throw happen.
2. Filled Fist on a brick wall leaves a crack; Qi Palm from 3 m moves a crate without touching it.
3. The same Qi Palm in fire and in ice leaves scorched and frozen ground.
4. A True Element duel over a field: both fighters stay in view, and the field keeps its marks afterwards.
5. A failed Soul Needle against a stronger soul dazes the player.
6. Twenty fighters using arts at once stay above 45 frames per second on the RTX 2060.

## 6. How fights look and sound (agreed with Samba, 2026-12-22)

The rules are agreed. The exact numbers are first values to tune while playing. Everything here applies to fights on the ground and in the air alike; most fights happen on the ground.

**6.1 Move names**
- The player's character never speaks a move's name.
- Other characters stay silent too, unless their temperament is proud or talkative (`game-npc-life`). Those may boast and name a big move during its tell, which warns the player.
- Cold or professional killers say nothing.

**6.2 Fast but readable**
- Movement between hits is fast; the hit itself is easy to see. A heavy hit holds for 0.08 s, the strongest art for 0.15 s.
- The camera keeps both fighters in view and never spins on its own.
- Every attack has a visible sign before it lands (the tells in section 2).
- **Much stronger enemies are hard to follow.** The gap in realms decides it, and it fades as the player grows:

| Enemy is above you by | What you see |
|---|---|
| 0 or 1 realm | everything, clearly |
| 2 realms | dashes leave a smear; hits stay clear |
| 3 realms or more | almost a blur; you follow them by dust, sound and moved air |

- Your own character is always drawn clearly, whatever the gap.
- Even at 3 realms, the sign before a strike stays (a sound and disturbed dust), so an attack is never invisible. Divine Sense lowers the gap by one realm for this rule.
- An accessibility setting turns the blur off.

**6.3 Big attacks: force and shapes, growing with the realm**

| Realms | What a big attack looks like |
|---|---|
| Tempered Body to Qi Transformation | force only: dust, cracked ground, pushed air |
| Separation and Reunion to Immortal Ascension | force, and a few special arts take a shape (palm, blade, beast), from body size up to a house, about 8 m |
| Transcendent and above | shapes grow realm by realm up to the size of a mountain; the pressure is felt before they land |

- Shapes are made of air, dust, water, fire, ice or stone, never a neon or glowing outline.
- Only named special arts have a shape. Ordinary arts stay force only, so a shape means something.
- Ground damage still follows the widths in section 1.

**Tests**
1. The player's character uses every art without speaking. A proud rival names a big move; a hired killer does not.
2. On the ground and again in the air: against an enemy 3 realms higher, a tester can still hear or see the sign before each strike. After two breakthroughs the same enemy is clearly easier to follow.
3. No art below Separation and Reunion shows a shape.
