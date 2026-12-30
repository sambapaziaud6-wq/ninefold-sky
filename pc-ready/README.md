# pc-ready: game rules written and tested without the PC

Engine-free C# 9 for the Unity 6.3 game, with thin Unity parts on top. Nothing here comes from the PC project.

| Folder | What | Checked how |
|---|---|---|
| `Rules/` | The rules. No Unity in them. Copy to `Assets/Scripts/Rules/Folk/` | `Tests/`, run in the cloud |
| `Unity/` | The parts that touch the scene | Compile only, against Unity's public API (`Compile/`). Never run yet |
| `Tests/` | NUnit tests on .NET 8 | `cd Tests && dotnet test` |
| `tools/make_places.py` | Makes `Rules/PlacesBook.cs` from spec 14 | |

## Rules
- `PlacesBook`, `GateLaw`: towns, sects and wild places; who gets in, tokens, fees, bribes, duels, punishments.
- `SectLife`, `Birth`: joining a sect, ranks, points, duels, expulsion after three years with a warning; what a newborn may become.
- `OwnRooms`, `DoorTurn`: a bed for each person by family and status, wide ways through, turns at doors and stairs.
- `DayPlan`, `BodyNeeds`, `Generations`: work hours by trade, hunger and wages, weddings, births, illness, death, heirs.
- `MovingWorld`: sects, realms, bandits and demons act by themselves; the player can change the outcome.
- `HiddenArts`, `SkyLight`: rare skills and where they hide; low golden sun, mist in valleys.
- `FrameQueue`: long work cut into small steps, nearest first, inside a time budget per frame.
- `FolkCheck`: the short test that runs inside the game.

## Unity parts and their switches
| Part | Switch |
|---|---|
| `FolkLife` (world day by day, day plans, save file) | `-nofolk`, `-nofolkplans`, `-nomovingworld` |
| `DoorKeeper` | `-nodoorturns` |
| `TownQueue` | `-notownqueue` (all at once, as before) |
| `ValleyMist` + shader | off unless `-valleymist` |
| `FolkTest` | `-folktest` |

None of them starts by itself: the game must call `Begin` or `Add`. The game implements one interface, `IFolkHost`.

If a rule changes, `FolkCheck.Expected` changes too; the test prints the new number.
