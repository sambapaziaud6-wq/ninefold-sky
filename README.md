# Ascension of the Ninefold Sky — Chapter One

An original 3D fantasy cultivation RPG built in Unity. You are born as a child in Willowmere Village on the Azure Cradle, grow up on a clock that never stops, and become strong only by levelling up. Death is permanent.

Design document: https://claude.ai/artifact/AcMiUjTi7SdABkbYqvq38m

## What is in the prototype

- Character creation: 5 races (Human, Elf, Beastkin, Dwarf, Spiritborn) and 4 paths (Mage, Swordsman, Martial Artist, Elementalist), plus an element for Spiritborn and Elementalists.
- Two clocks that never stop: a 24-minute day/night cycle and a life clock (1 year per 10 real minutes). Body size follows age; power follows level only.
- 50 levels in 5 realms, with breakthroughs at the meditation stone. Each realm adds lifespan; outliving it means death by old age.
- Willowmere Village: your home with a door, bed (lie down / sleep), table and chair; training yard; meditation stone; market; villagers with daily routines and conversations.
- Whisperpine Forest with wolves to fight, and Mistveil Lake with a hidden shrine (web preview).
- Third-person and first-person cameras (V), lighting panel (L) with time of day, brightness and light style, hand torch (T).
- Permadeath: the save is erased; the Rebirth screen summarises the life and you choose a new being.
- End this life from the menu, with four confirmations (the last one asks you to type END).

## Layout

| Path | What |
| --- | --- |
| `Assets/Scripts/Core` | Game data, life state and save, game manager (clocks, levels, death), bootstrap |
| `Assets/Scripts/World` | World builder, interactables (door, bed, chair, dummy, meditation stone), villagers, wolves, lighting |
| `Assets/Scripts/Player` | Movement, cameras, combat |
| `Assets/Scripts/UI` | All screens (creation, HUD, dialogue, menu, End this life, Rebirth) |
| `Assets/Editor/BuildTools.cs` | Menu items to create the main scene and build WebGL / Windows |
| `web/` | A browser version of the same prototype (three.js), playable without Unity |

## Opening it in Unity

1. Install Unity 6 (6000.0 LTS) from Unity Hub and open this folder.
2. Menu **Ninefold → Create Main Scene**, then press Play. The whole world is built from code at start-up.

## Automatic builds

`.github/workflows/build.yml` builds WebGL and Windows versions with GameCI. It needs a free Unity account: add the repository secrets `UNITY_LICENSE`, `UNITY_EMAIL` and `UNITY_PASSWORD`, then run the workflow.
