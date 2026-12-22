# Preparation for the PC playtest fixes (2026-12-22)

The PC game's code is only on Samba's PC, in `D:\NinefoldSky`. This folder is what could be made ready without it. Nothing here is in the game yet.

- `Rules/`: the numbers and decisions from the specs as plain C# 9, with no Unity types. Copy into the PC project as `Assets/Scripts/Rules`.
- `Tests/`: `dotnet test pc-prep/Tests`. `RulesTests.cs` also runs in Unity's Test Runner (put it in an EditMode test assembly).
- Specs: `specs/playtest-2026-12-22/` in PR 1.

The causes in spec 09 are guesses until checked on the PC. For each bug: reproduce it, find the real cause, then fix.

## Who does what

| This thread (`playtest-fixes`) | Planet and movement thread (`planet-movement`) |
|---|---|
| B1, B2, B4 to B8, B17 to B23, B25, B26, B28 to B30; specs 02 to 07 | B3, B9 to B16, B24, B27; specs 01, 08, 11 |
| B20: only a small rescue to the surface | B20: the real fix, the round world |
| Owns the energy value, the death event, the merge and the desktop build | Sprint, roll and climb ask the energy pool; every hit packet carries its attacker |

## First steps on the PC

1. Check that nothing else is editing `D:\NinefoldSky` (the "Build animal variants" thread uses it too; Unity editor closed).
2. Check free space, then back up the folder without `Library`, `Temp` and `Logs`.
3. If it is not a git repository: Unity `.gitignore`, then one baseline commit. Do not push it: this GitHub repository is public, and the project holds purchased or restricted assets and may hold the Groq key.
4. Make a worktree for branch `playtest-fixes`. A worktree needs its own `Library`, so its first import is slow; agree with the other thread who imports first.
5. Record the Unity version, input package, scene list and script list here, then reproduce the group A bugs before changing code.

## Fix order

| # | Bug | Rules ready | What to look at first on the PC | Closed when |
|---|---|---|---|---|
| 1 | B1 stuck after the map | `InputGate` | every write to action map, `timeScale`, cursor lock and lock flags | open and close 20 times by M, Esc and controller; movement and refill return |
| 2 | B19 energy | `EnergyPool` | every write to the energy field, logged for 10 s while idle | idle 60 s and 100 punches: no change; empty to full in about 5 s at full health |
| 3 | B20 falling out | none | the fall check and what damages the player | forced under the ground: back on the surface, health unchanged |
| 4 | B21 beastkin in the old world | none | what each species loads at the start | all four beings start in the same world |
| 5 | B17 dead tiger, skinning | `InteractionResolver` | what still runs on the animal after death; who handles the interact button | tiger still for 5 minutes; skinning finishes |
| 6 | B18 no XP | `Experience` | who listens to the death; needs B16 from the other thread for animals | kill pays, the number and bar show it, "×3" visible |
| 7 | B5 "bye", B4 cutting in | `Farewell` | the microphone and speech queue | "okay, bye" closes the mic; speaking stops the NPC within 0.3 s |
| 8 | B8 voices too far | `VoiceRange` | spatial blend, max distance and walls on NPC voices | silent at 9 m; a murmur outside the tavern |
| 9 | B6 skill choice, B7 bag scroll | none | selected object and navigation when each panel opens | controller only: learn a skill; reach the last of 60 items |
| 10 | B2 rope skill | none | skill list, unlock table, HUD slot, dialogue, save | no rope anywhere; Filled Fist, then Qi Palm one realm later; old saves load |
| 11 | B25 level bars (spec 02) | `Perception` | level, realm and soul fields on people and animals | spec 02 tests 1 to 8 |
| 12 | Minimap and online light (spec 03) | `Compass` | the big map's camera and fog data | spec 03 tests |
| 13 | B23 news (spec 05) | `NewsSpread` | every place that shows news on screen | spec 05 tests |
| 14 | B22, B26, animals, horse taming (spec 06) | none | wander code; bird sounds in ambience | spec 06 tests |
| 15 | B28 to B30, signs, demon lands (specs 07 and 14) | none | old village generators; waits for the planet's surface | spec 07 tests |

After each group: run the tests, build once, play the fixed bugs in the build, then update the desktop game. The desktop shortcut must keep starting the game through `explorer.exe`, or it freezes at launch.

## Not covered by the rules yet

- Wall checks, noise level of the microphone and the NPC's remark when interrupted are Unity work.
- `Perception` does not include being noticed when probing, soul backlash or the aura-watching art (spec 02 sections 5 and 6).
