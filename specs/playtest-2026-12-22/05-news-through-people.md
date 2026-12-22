# 05 · News only travels through people

Source: Samba, 2026-12-22: "where am I hearing news about the village in the middle of the bush? ... you have to be in the village, or cross a traveller who heard it ... it only happens when you actually ask, except crucial information, then the person can approach you: did you hear about this? You can ignore them or talk to them."

This corrects how the news system from `game-news` reaches the player. Everything in `game-news` about letters, couriers, criers, taverns, storytellers and distortion stays. What goes away is any news that appears on screen by itself.

References: Kingdom Come: Deliverance (rumours and reputation spread from witnesses, town by town), Red Dead Redemption 2 (strangers call out to you; you can answer or walk on; newspapers must be bought), Mount & Blade (you ask travellers and tavern keepers for news), Dwarf Fortress adventure mode (asking people about events; knowledge depends on where they were).

## 1. The one rule

**The player learns a piece of news only from a source standing in the world.** There are no global news messages, no pop-up feed, and no "while you were away" summary of world events.

Remove:
- every toast or ticker that announces village or world events to a player who is not there;
- the offline catch-up list of world news (keep only private facts the player would know: their own age, hunger, what is in their home);
- any quest or map marker that appears because something happened far away.

## 2. The seven ways to learn something

| Way | How it works |
|---|---|
| 1. You see it | You are within sight or earshot of the event (a birth cry, a fire, a fight, a funeral). It enters your journal as "seen". |
| 2. A public announcement | You are inside the settlement when the bell rings and the crier or chief speaks (already in `game-news`). You must be within earshot. |
| 3. A notice board | You walk up and read it. Boards hold official news only. |
| 4. You ask | "Any news?", "What happened here?", "Where are you coming from?" to any NPC. They tell what they know, at their hop count and distortion, in their own voice. |
| 5. Someone comes to tell you | Only for important news (section 4). |
| 6. You overhear | Two NPCs talking within hearing range; the listening skill decides how much you catch. |
| 7. A letter or messenger sent to you | Family, sect, guild, a friend. Travels by the courier rules. |

In the wild with nobody around you hear nothing. Meeting a traveller, a caravan, a hunter or a courier on the road is how news reaches you out there, and only if you talk.

## 3. Who knows what

With about 15,000 NPCs, knowledge is stored per place and per carrier, and worked out per person when needed.

**News item** (extends the object in `game-news`): `id, type, importance 1 to 5, origin settlement, origin time, about (people or places), official text, versions by hop (1 to 4+), expires`.

**Per settlement**: `knows[newsId] = { arrival time, hop count, carrier }`.

**Per carrier** (caravan, merchant, courier, storyteller, hunter, pilgrim, guard patrol, travelling NPC, and the player): a list of up to 12 news ids picked up at places visited, most important first.

**Spread inside a settlement.** The share of residents who have heard it after `t` hours is `1 − exp(−t / T)`, with `T` by importance: 5 → 1 h (bell and crier), 4 → 4 h, 3 → 12 h, 2 → 36 h, 1 → 72 h and never past 60% of residents. Whether a given NPC has heard yet is decided by a fixed hash of (npc id, news id) against that share, so the same person gives the same answer when asked twice. Family, neighbours and the people named in the news know at once. The tavern keeper, the chief and the gossip know 3× sooner.

**Spread between places.** Only by carriers. When a carrier arrives, the place learns each item it carries at hop + 1, and the carrier picks up the place's top items. Speeds are the five tiers of `game-news`. A village nobody travels to stays ignorant; a village on a trade road hears quickly.

**What travels how far.** Importance sets how many hops an item survives: 1 → stays in its village; 2 → neighbouring villages; 3 → the region; 4 → the kingdom; 5 → across borders.

| Importance | Examples |
|---|---|
| 1 | a baby is born, a cow calved, a couple quarrelled |
| 2 | a wedding, a death of old age, a good harvest, a villager reached a new realm |
| 3 | a theft, a wolf raid, a new shop, a stranger's duel, a traveller's tale |
| 4 | a killing, bandits on the road, a beast king seen, a tax change, a sect recruiting, plague |
| 5 | war, a king's death, a beast tide, a tribulation seen in the sky, an invasion |

**Forgetting.** People stop bringing an item up after 3 days × importance, and forget it when asked after 20 days × importance (importance 5 is never forgotten).

**Distortion** by hop stays as in `game-news`: first hand accurate, then small changes, then exaggeration.

## 4. NPCs who walk up to you

Reference: strangers in Red Dead Redemption 2.

An NPC approaches when all of these hold:
- they know an item of importance 4 or 5, or an item of importance 2 or more that is about you, your family, your home or your sect;
- you have not heard it;
- they are within 25 m, can see you, are not afraid of you, are not hostile to your people, and their temperament allows it (shy people do it only for importance 5 or for friends);
- you are not fighting, sneaking, meditating or already talking;
- nobody has approached you in the last 3 minutes.

What happens:
1. They turn, wave or call from 6 to 10 m: "Hey! Traveller! Did you hear?" in their own voice. No subtitle unless subtitles for hails are on. A small speech icon appears over their head.
2. They walk to 2 m and wait.
3. You choose: **Talk** (interact button, or simply answer with the mic) or **Ignore** (walk on, or press the cancel button). If you ignore, they stop after 6 s, shrug or mutter according to temperament, and go back to what they were doing. Proud people remember being ignored (relationship −1). The same person will not try again with the same item.
4. If you talk, they tell the item at their hop and distortion, and you can ask "Who told you that?".

Friends and family also share small news (importance 1 to 2) as part of their greeting when you come home: "Your sister had her baby while you were gone."

Guards, criers and couriers on duty do not chat; they announce or deliver.

## 5. What the player keeps

A journal page "What I've heard": each entry shows the text as told, who told you, where, when, and how many mouths it passed through ("from Marta the miller, Willowmere, second hand"). If you later hear a more direct version, the entry is updated and the old wording is kept below it. Rumour markers on the map follow the rules already in `game-news` (uncertain position until confirmed).

The player is also a carrier: tell a villager what you know and it starts spreading there.

## 6. Build notes

- `NewsService`: creates items, runs carrier arrivals on the world clock, answers `Knows(npc, newsId)` and `BestNewsFor(npc, listener)`.
- `PlayerKnowledge`: the set of heard items with source records. The UI reads only from this.
- A lint test fails the build if any code path shows news text to the player without going through `PlayerKnowledge.Learn(item, source)`, where `source` must be a world object within range.
- Dialogue: the "Any news?" option calls `BestNewsFor`, which ranks by importance, freshness and relevance to the listener, and returns at most 3 items per conversation.
- The cloud and local NPC brains receive only the items that NPC knows, as part of its knowledge card, so free talk cannot leak far-away news.

## 7. Tests

1. A baby is born in Willowmere while you are 3 km away in the forest: nothing appears on screen.
2. Walk into Willowmere an hour later and ask a random villager: most have not heard yet. Ask the mother's neighbour: she knows. Three days later about 60% of the village knows.
3. Go to the next village the same day: nobody knows about the baby. Two days later, after the miller's cart has been there: the tavern keeper mentions it if asked.
4. Bandits kill a merchant on the east road (importance 4). Enter the nearest village next morning: within a minute a villager hails you. Press ignore: he shrugs and leaves. Ask someone else: you get the story.
5. Meet a caravan in the wild and ask where they come from: you get up to 3 items from places on their route.
6. Quit the game for a day and come back: no world-news list. Your mother tells you the village news when you greet her.
