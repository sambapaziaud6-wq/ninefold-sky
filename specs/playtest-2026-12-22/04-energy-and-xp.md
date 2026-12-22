# 04 · Energy (stamina) and experience

> Changed on 2026-12-22 by `13-power-system.md`: from Initial Element, arts are paid from a separate Qi bar with the same refill rules, and the grade names follow the new ladder.

Source: Samba, 2026-12-22: "my energy bar goes down faster than my food when I'm just standing", "it's not going back up", "too tired to climb", "it should recover very fast depending on my health and go down slower when my health is up; only big skills drain it fast", "punching, blocking or kicking, basic ones, cannot make you tired; only a punching skill that makes the punch much stronger"; and "my level did not go up at all, I didn't see the XP", "it doesn't look like my level is climbing 3 times faster", "level should go up fast depending on the level of the animal I kill".

References: Elden Ring (stamina is not spent by most actions outside combat, [wiki](https://eldenring.wiki.fextralife.com/Stamina)); Zelda: Breath of the Wild (stamina is for sprinting, climbing and swimming, not for basic sword swings; the wheel refills in a few seconds); Monster Hunter (hunger lowers the stamina ceiling slowly instead of draining the bar); World of Warcraft (XP scales with the level gap, grey enemies give none).

## 1. Energy

### 1.1 Rules

- **Idle costs nothing.** Standing, walking, jogging, talking, sitting: 0.
- **Basic fighting costs nothing.** Basic punches, basic kicks, basic weapon swings, blocking, a short side-step: 0.
- **Effort costs a little.** Sprinting, climbing, swimming, rolling.
- **Arts cost a lot.** Any learned technique, any empowered strike, any spell. This is the only thing that empties the bar quickly.
- **Recovery is fast and depends on health.** A healthy, fed character refills an empty bar in 5 seconds.
- **Hunger is a separate, slow clock.** It never drains energy directly. It only slows recovery when you are really hungry.

### 1.2 Numbers

`maxEnergy = 100 + 4 × level` (plus body-tempering bonuses).

| Action | Cost |
|---|---|
| Stand, walk, jog, crouch-walk, talk, sit | 0 |
| Basic punch, kick, weapon swing, block, side-step | 0 |
| Jump | 0 outside combat, 3 in combat |
| Sprint | 2 per second outside combat, 4 per second in combat |
| Roll / dodge | 8 |
| Swim | 2 per second (0 while floating still) |
| Climb | 3 per second while moving, 1 per second hanging still |
| Hold breath, Listen | as already built |
| Art, Mortal grade | 10 to 15 |
| Art, Dawn grade | 18 to 28 |
| Art, Dusk grade | 30 to 45 |
| Art, Earthbound grade and above | 50 to 70 |
| Empowered basic (charged punch that hits "much stronger") | 12 |

"In combat" means you dealt or took damage, or an enemy targeted you, in the last 6 seconds.

**Health changes cost.** `cost × lerp(1.4, 1.0, health%)`. At full health costs are as listed; near death everything tires you 40% more.

**Recovery**
- Starts 0.8 s after the last cost (1.5 s after an art).
- `regen per second = maxEnergy × 0.20 × healthFactor × foodFactor × restFactor`
- `healthFactor = lerp(0.35, 1.0, health%)`
- `foodFactor`: fed (hunger above 30%) 1.0, hungry (10 to 30%) 0.7, starving (below 10%) 0.4
- `restFactor`: moving 1.0, standing still 1.25, sitting 1.6, meditating 2.5
- So: full health, fed, standing still → full bar in 4 s. Half health → about 6 s. Near death and starving → about 30 s. It always goes up when you stop spending.

**Empty bar.** At 0 you are winded: no sprint, roll, climb-move or arts until the bar is back to 20%. You can always walk and throw basic punches. While climbing, hitting 0 makes you slide down slowly or drop, never freeze.

**Climbing gate.** Starting a climb needs only 10 energy. The message "too tired to climb" may only appear when the bar is under 10.

**Hunger and thirst** run on game time only: a full stomach lasts about 2 game days idle and about 1.2 game days of hard travel. Nothing else reads the hunger value except `foodFactor` and the starvation damage that already exists.

### 1.3 Why it is broken now (likely causes) and what to check

The PC code is not in the repo, so these are the usual causes for these exact symptoms. Check them in this order.

| Symptom | Likely cause | Check |
|---|---|---|
| Drains while standing | A drain applied every frame without `Time.deltaTime`, or two scripts both draining (old survival tick plus new one), or the hunger tick wired to energy | Search every write to the energy field; log caller and amount for 10 s while idle |
| Never comes back | Regen gated behind a flag that stays true: `isClimbing`, `inCombat`, `isSprinting`, `isMeditating`, or the "map open" flag from bug B1 | Print all gating flags in a debug overlay; reproduce after climbing and after the map |
| "Too tired to climb" with energy left | Climb check compares against the cost of a whole climb, or against max energy, or reads a stale value | Read the condition; replace with `energy >= 10` |
| Basic punches tire you | Basic attacks routed through the art cost path | Give basic attacks `cost = 0` explicitly |

**Fix shape.** One `EnergySystem` component owns the value. Nothing else may write it. It exposes `TrySpend(amount, reason)` and `AddDrainPerSecond(reason)`; costs come from one table (a ScriptableObject) that mirrors the table above. Regen is computed in one place. A debug overlay (F3) lists active drains with their reasons, the three factors and the current regen rate.

### 1.4 Tests

1. Stand 60 s: energy does not move. Hunger moves by less than 1%.
2. Throw 100 basic punches and block for 30 s: energy does not move.
3. Sprint to empty (about 50 s at level 1 outside combat), stop: full again in about 4 s.
4. At 30% health, same test: full in about 8 s.
5. Use a Dusk art three times in a row: bar near empty; this is the only fast way down.
6. Climb a 20 m cliff at full bar: no "too tired" message; arrive with energy left.
7. Open and close the map, the bag and meditation: regen still works after each.

## 2. Experience

### 2.1 Rules

- XP comes from hunting, fighting, sparring, training, missions and breakthroughs, as agreed earlier. Kills must always pay.
- The stronger the prey compared with you, the more it pays. Prey far below you pays nothing (grey bar in `02-level-perception.md`).
- The gain is always visible: a number floats up, the XP strip under the health bar fills, and a level-up is announced.

### 2.2 Numbers

- `baseXP(L) = 20 × L^1.5` for a normal beast or person of level L. Elite ×2.5, king or boss ×8.
- `xpToNext(L) = 100 × L^1.8` (the existing curve can stay if it is close to this; what matters is the ratio below).
- Gap multiplier, with `gap = target level − your level`:

| Gap | Multiplier |
|---|---|
| +10 or more | ×3.0 |
| +5 to +9 | ×2.0 |
| +1 to +4 | ×1.4 |
| 0 to −4 | ×1.0 |
| −5 to −9 | ×0.5 |
| −10 to −19 | ×0.1 |
| −20 or lower | 0 |

- At equal level and before the global rate, this means about 5 kills per level at level 1, 10 at level 10, 16 at level 50 (a third of that with the 3× rate). Killing a beast 5 levels above you is worth about three equal kills.
- Then the existing multipliers apply: species, bloodline, genius roll, and the global rate.
- **The 3× rate.** Samba could not tell whether the promised 3× is on. Put the global rate in one place (`Progression.globalXpRate = 3`), show it in the menu's character page ("XP rate ×3"), and include it in the floating number: "+420 XP (×3)".
- Shared kills: XP splits by damage dealt among the player and companions. If a wild predator or guard did most of the work, the player gets their share only.
- A realm's last level still needs the breakthrough; XP beyond the cap is banked up to one level.
- Other sources, so growth does not only come from killing: sparring a teacher (30% of kill XP, no death), winning a duel (100%), training an art (small, as built), first discovery of a place, missions.
- Skinning and butchering give profession XP (hunting), not level XP.

### 2.3 Why there is no XP now (likely causes)

| Likely cause | Check |
|---|---|
| The kill never registers because hits do not land on animals (bug B16) | Fix hit detection first, then retest |
| The animal's death code does not tell the progression system (only the old wolf did) | One `Health.Died(killer, damageLog)` event for every creature; `Progression` subscribes once |
| The killer is unknown for arts and projectiles (the damage has no owner) | Every damage packet carries `source` |
| XP is added but the HUD never refreshes | HUD listens to `Progression.XpChanged` |
| XP is blocked by the realm cap with no message | Show "Breakthrough needed" on the XP strip |

### 2.4 Tests

1. Kill a level 3 rabbit at level 3: "+312 XP (×3)" floats up (base 104 × the global rate 3), the strip moves.
2. Kill a level 15 tiger at level 8 (gap +7): the number is about twice the tiger's base.
3. Kill a level 2 rabbit at level 30: "+0", grey text.
4. Kill with an art, with a thrown weapon and with a companion's help: all three pay.
5. Reach the top of a realm: the strip says "Breakthrough needed".
