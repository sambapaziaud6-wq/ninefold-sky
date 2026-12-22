# 14 · The first continent: places, laws and sects

Source: Samba, 2026-12-22, 17:01 and 17:04 Paris (shortened): these are not the only villages, kingdoms and places; there should be a lot more, some safer than others whether big or small, some peaceful and some not, and the sects too; no level on places, because the only level limit is the boat to another continent; whether you are accepted depends on the law.

The names, moods and laws are proposals by Claude, except where an earlier file already had them. Settlement shapes, signs and surfaces stay in `07-lands-and-villages.md`.

## 1. Rules

- **No level limit on any place.** No gate, region, village or city checks the player's level. Remove any such check still in the build (the web prototype had level 10 for the beastkin camp and level 8 for the elf capital). The only travel limit is the ocean ship at level 50.
- **The law decides entry.** Each land has a `Law` asset: who may enter, at what hours, on what condition, what is a crime, and the punishment. Guards read it. Section 3 has the gate rules, including how your strength changes your welcome. Standing with that people changes how the law is applied: friends pass without questions, the disliked may be refused, enemies are attacked.
- **Danger is a description, not a lock.** It sets how strong the local beasts and people usually are, how often crimes happen and how many guards there are. It is separate from size.
- **Danger can change** with wars, a new lord, beast raids and the player's actions. Store it as a value that the world simulation moves.
- **The player learns danger from people, signs and sights,** never from a number on the screen.
- **Birth can happen in any settlement or sect on this list,** including dangerous ones. A dangerous birthplace must have adults who know how to survive there, and a better reward close by.

## 2. Lands

| Land | Who lives there | Where | Mood |
| --- | --- | --- | --- |
| Kingdom of Varendell | Humans | West and centre | The biggest and oldest kingdom. Mostly peaceful farmland, with noble feuds in the cities |
| Kingdom of Halvern | Humans | Cold hills in the north | Small, poor and tough. Beasts attack its wall every winter |
| The Tidemark League | Humans | South-west coast | Free ports run by merchants, with no king. Rich by day, dangerous by night |
| The Reedlands | Outcasts of every people | River marshes in the south | No ruler and no law. River clans, hideouts and hidden kindness |
| The Silverleaf Concord | Elves | Old forest in the north-west | Calm and strict. Outsiders are watched |
| Ironhold Deeps | Dwarves | Inside the central mountains | Safe near the gates, more dangerous the deeper you go |
| Free City of Accord | Every people | The main mountain pass | Peace by law, secrets under the streets |
| Ashmane Steppe | Beastkin | East of the mountains | Proud clans under a Dragon King. Strength earns respect |
| The Scarred March | Nobody for long | Between the steppe and the demons | Old battlefields, forts and graves |
| The Ember Wastes | Demons | The far east | A full kingdom. Normal life for demons, deadly for uninvited visitors |
| The Wild Reaches | Beasts, goblins, orcs, a few hermits | Far north, high peaks, southern jungle | No law at all |
| Dragon Isle | About 16 dragons | A sealed island in the north-east | Almost nobody has ever seen it |

## 3. Gates and laws

Approved by Samba on 2026-12-22 (17:09 Paris). The fees and thresholds below are Claude's starting values, to tune in play.

### 3.1 How a place lets you in

Each settlement has a `GatePolicy` asset, with the land's law as its default. The ruler can change it, and so can events such as a war, a raid or a new lord.

| Policy | What happens at the gate |
| --- | --- |
| Open | You walk in. Small villages use this. People watch strangers. For 7 game days after an attack, a villager stops you and asks your business |
| Identity check | You show a token: name, people, home, and sect or guild. Accepted: the token of your home village, a sect token, a guild card. Without one, you register at the gate (wait, answer questions, get a paper for a few days) or a resident vouches for you |
| Payment | You pay a sum, about one night at a local inn. Traders also pay a share of the value of their goods |
| Both | Token first, then payment |
| Special | The land's own custom: a night on the wall, a duel, an elf who speaks for you, an invitation |

### 3.2 Strength at the gate

- Guards read your strength with the perception rules in `02-level-perception.md`. They react to what they sense, never to a level number.
- **Very strong is relative to the place:** your realm is at least equal to that of the strongest protector living there. Someone who impresses a small town may be ordinary in a capital.
- **Very strong and not hostile:** no payment and no waiting. The captain greets you. If you stay, the ruler may invite you, then offer a paid place as the city's protector (a wage, a house, and the duty to defend the city when it is attacked). While you are in the city, crime and raids go down slightly.
- **Strength hidden:** you are treated like everyone else. If it is discovered later, the guards become wary but it is not a crime.
- **Very strong and wanted, or an enemy of that people:** alarm bell, gates close, and the protectors are called. Weak guards do not attack someone far above them.
- Special customs still apply to the very strong, unless the land's row below says otherwise.

### 3.3 Other ways in

A fake token (checked against the guard's skill), a bribe (depends on the guard's character), hiding in a caravan, climbing or flying over the wall, a tunnel. If caught: a fine for a first small offence, then jail or a wanted notice. This uses the existing crime and witness rules.

### 3.4 Law of each land

| Land | Villages | Cities and big towns | What its law punishes most |
| --- | --- | --- | --- |
| Varendell | Open | Identity check. Gates close at night | Theft, killing without reason, drawn blades in town |
| Halvern | Open | One night of guard on the wall | Leaving someone to freeze, running from the wall |
| Tidemark League | Open | Harbour fee. The very strong enter free | Unpaid debts. Money settles most other things |
| Reedlands | Open | Nobody stops you, and nobody protects you | Nothing |
| Silverleaf | Open by day | By day, if an elf speaks for you | Hurting a living tree |
| Ironhold | Open | Toll. The very strong enter free | Breaking a contract, using fire arts in the halls |
| Accord | Open | Open to everyone, no check, no fee | Insulting another people, drawing a weapon |
| Ashmane | Open | A short duel with a gate guard. Courage counts more than winning | Breaking the rules of a duel, theft |
| Scarred March | Open, if you dare | Whoever holds the fort decides, and that changes | Spying |
| Ember Wastes | Demons only. Others need a demon friend, a pass or a good disguise | The same, with stricter guards | Entering without permission |
| Dragon Isle | Invitation only | Invitation only | Coming without an invitation |

The Wild Reaches have no gates and no law.

### 3.5 Sects

You need a disciple token, an invitation or a reason to visit (a trial, a trade, a message). A very strong visitor is received by an elder. Each sect decides which halls stay closed.

## 4. Cities, towns and villages

These are the main named places. Hamlets, camps, inns and shrines fill the land between them under the "no empty quarter" rule in `07`.

### Varendell

| Place | Size | What it is like | Danger |
| --- | --- | --- | --- |
| Varenhold | Capital | The king’s city, royal library and great market. Clean streets by day, thieves and noble plots by night | Low, medium at night |
| Highmarket | City | The biggest trade fair on the continent. Guards at every corner | Safe |
| Blackharrow | City | Mines, smoke and angry workers. A revolt is close | Medium |
| Rosewick | Town | Scholars, schools and gardens. Fighting is forbidden | Safe |
| Greywall | Town | A border fort that faces the Scarred March | High |
| Saltreach | Town | A fishing port with loud inns and honest people | Low |
| Willowmere | Village | Farms, a market, an elder’s hall and a training yard | Safe |
| Brookhollow | Village | Wheat and sheep. Everyone helps with the harvest | Safe |
| Redbarrow | Village | Loggers living on old burial mounds they prefer not to talk about | Low |
| Thornfield | Village | Hedges and horse catchers | Low |
| Ferncross | Village | The tallest windmill in the south | Safe |
| Stonebridge | Village | A road village where messengers change horses | Low |
| Lowmeadow | Village | Good land and a cruel landlord. Families go hungry | Medium |
| Last Acre | Village | The last fields before the deep woods. Beasts come at night | High |
| Weeping Stone | Hamlet | A quiet place with a strange well. People disappear | High |

### Halvern, the Tidemark League and the Reedlands

| Place | Size | What it is like | Danger |
| --- | --- | --- | --- |
| Halvern Keep | Capital | A small stone capital where every adult can fight | Low |
| Frostgate | Town | The fort on the northern wall. Attacked every winter | Very high |
| Coldhearth | Village | Poor and warm-hearted. No traveller is left outside | Safe |
| Wolfsgap | Village | Hunters who live beside a huge wolf pack, under an old truce | Medium |
| Pearlhaven | City | The richest port, with the best auctions. Everything has a price | Low, high at night |
| Threemasts | City | Shipyards for the ocean ships that leave from level 50 | Low |
| Gullrock | Town | Smugglers and pirates who follow their own rules | High |
| Lanternquay | Village | Pearl divers and floating lanterns | Safe |
| Driftwood | Hamlet | Houses built from wrecked ships. Some wrecks were no accident | Medium |
| Sinkwater | Town | An outlaw town on stilts. Nobody asks your name | Very high |
| Eelstand | Village | Eel fishers who pay river bandits to be left alone | Medium |
| Quiet Ferry | Hamlet | One old ferry family that even the bandits protect | Safe |

### Elves and dwarves

| Place | Size | What it is like | Danger |
| --- | --- | --- | --- |
| Silverbough | Capital | The tree city around the Moon Tree. Very peaceful, very strict | Safe |
| Mossveil Hollow | Village | Healers and gardens in the mist | Safe |
| Lanternleaf | Village | The border village of the forest, closed after dark | Low |
| Nightfern | Hamlet | Elves who were sent away. They trust nobody | Medium |
| Deepforge | Capital | Halls, forges and the Forge-lord’s seat | Safe |
| Copperhall | City | Copper, music and strong drink | Safe |
| Gatehold | Town | Guards the high pass and takes the toll | Low |
| Lastlamp | Town | The deepest hold. Half of it was lost to monsters | Very high |
| Goatstair | Village | The only dwarf village in the open air, on terraces | Low |

### Accord and the Scarred March

| Place | Size | What it is like | Danger |
| --- | --- | --- | --- |
| Accord | City | Every people lives here as an equal. A black market lies under it | Safe above, high below |
| Threeflags | Town | A fort that three peoples keep taking from each other | Very high |
| Nobody’s Rest | Town | A smugglers’ town. Fighting inside the great inn means death | High |
| Gravetend | Hamlet | Keepers who bury the dead of every side. No army touches them | Safe |

### Beastkin of the Ashmane Steppe

| Place | Size | What it is like | Danger |
| --- | --- | --- | --- |
| Goldscale | Capital | The Dragon King’s city on a mesa | Low |
| Stripefall | City | Tiger clan. Duels every day, and winning brings friends | Medium |
| Broadhorn | City | Ox clan. Calm farmers nobody dares to anger | Safe |
| Coilmere | City | Serpent clan. The best medicine, and the best poison | Medium |
| Howling Crag | Town | Wolf clan. Loyal to friends, cold to strangers | Medium |
| Ashmane Camp | Village | A war camp that follows the herds | Medium |
| Redfern Steppe | Village | Horse riders in wide red grass | Low |
| Burrowdown | Village | Rabbit clan. Small, shy and very well hidden | Safe |
| Fangwater | Village | Two clans share one river and hate each other | High |

### Demons of the Ember Wastes

| Place | Size | What it is like | Danger |
| --- | --- | --- | --- |
| Cinderhold | Capital | The Demon Sovereign’s city in a volcano | Low for demons |
| Hornwatch | City | The fortress facing the Scarred March | High for everyone |
| Blackglass | City | Obsidian quarries and proud craftsmen | Low for demons |
| Ashport | City | The black harbour on the eastern sea | Medium for demons |
| Steamvale | Town | Hot springs. The one demon town that welcomes quiet visitors | Low |
| Red Canyon Market | Town | Trade in rare things, some of them stolen | High for everyone |
| Pepperfield | Village | Farmers who have never seen a war | Safe for demons |
| Blacksand | Village | Fishers on a black beach | Low for demons |
| Gloomcap | Village | Mushroom farmers living in caves | Medium for demons |

## 5. Wild places

| Wild place | What you find | Danger |
| --- | --- | --- |
| Larkmeadow | Flowers, hares and birds. Something huge sleeps under the hill, and nobody wakes it | Safe, for now |
| Honeywood | A bright wood with bees, deer and a few boars | Low |
| Whisperpine Forest | Dense woods with herbs, wolves and the first spirit beasts | Low |
| Hollowroot Warren | A goblin cave under a dead giant tree | Medium |
| The Drowned Fields | Flooded farms with ghosts, frogs and good loot | Medium |
| Mistveil Lake | A foggy lake with water spirits and a hidden shrine | Medium |
| Moonmilk Caves | White caves with rare ore, blind beasts and spirit stones | Medium |
| Emberstone Hills | Volcanic hills, ore mines and fire beasts | Medium |
| Greyfang Pass | A shortcut through the mountains, held by bandits and wolves | High |
| The Gravemoor | Orc and goblin clans who hate every people | High |
| Hollow Bell Ruins | A dead sect with a sealed gate to a secret realm | High |
| Thunder Mesa | Lightning strikes every day, and some come here to train in it | High |
| Hollowcrown Ruins | A fallen sect full of traps and old techniques | High |
| The Bone Field | The largest old battlefield. The dead do not rest well | High |
| The Sunken Palace | A palace at the bottom of a lake, still guarded | Very high |
| Blackroot Jungle | Poison, giant insects and beast kings | Very high |
| The White Silence | Frozen land where even beasts travel in groups | Very high |
| Cloudspear | The highest peak. Thin air, storms and strong energy | Very high |
| Ashfall Crater | A living volcano with a great fire beast | Deadly |
| Dragon Isle | Sealed. You do not enter unless they let you | Deadly |

## 6. Sects

| Sect | Home | What they teach | What they are like | Strength |
| --- | --- | --- | --- | --- |
| Ninefold Sky Sect | Cloudspear | A little of everything, only the best | Proud and far above daily life. They choose you | Great |
| Azure Pine Sect | Skyreach Peak, Varendell | Sword and wood arts | Fair and strict. They protect nearby villages | Great |
| Ashen Throne Temple | Cinderhold | Demon arts of fire and fear | Rules through strength. Any disciple may challenge a senior | Great |
| Crimson Oath Hall | Near Greywall | War arts | Loyal to each other, merciless to enemies | First class |
| Winterglass Palace | Mountains of Halvern | Ice arts | Cold, quiet and honourable | First class |
| House of Nine Cauldrons | Hills near Rosewick | Pills and medicine | Neutral. Even enemies need them, so nobody attacks | First class |
| Moon Tree Grove | Silverbough | Healing, wind and plants | Gentle, and slow to accept anyone who is not an elf | First class |
| Deep Hammer Hall | Deepforge | Forging and refining | Honest work, hard drinking | First class |
| Hundred Fangs Hall | Stripefall | Beast blood and close combat | Loud, brave, always fighting | First class |
| Twin Crane Sect | A valley near Accord | Opposite energies, trained in pairs | Peaceful. Two people always learn together | First class |
| Tidecaller Pavilion | Pearlhaven | Water arts | Rich, polite and for sale | First class |
| Quiet Grave Sect | The Scarred March | Soul arts | Feared by all, but they keep their word | First class |
| The Black Reeds | The Reedlands | Poison, stealth and killing for money | Criminals. You never know who is a member | First class |
| Thunder Step Hall | Thunder Mesa | Speed and lightning | Reckless. Many injuries, fast progress | Local |
| Three Coins Sect | Blackharrow | Simple fist arts | Corrupt. They force villages to pay for protection | Local |
| Willow Fist School | Near Willowmere | Basic fighting | Poor and kind. Open to any child | Local |
| Cloudstep Order | Cloudstep Hermitage | Meditation | Hermits who refuse every war | Local |
| The Nameless Quarry | Hidden | Body training without Qi | Almost nobody believes it exists | Hidden |
| Falling Star Pavilion | Hidden | Space and time | Appears in a different place each time | Hidden |

Quarrels that drive events:

- The Crimson Oath Hall and the Ashen Throne Temple have been at war for generations.
- The Azure Pine Sect wants to stop the Three Coins Sect, but a noble house in Varenhold protects it.
- The Black Reeds steal recipes from the House of Nine Cauldrons, then sell them back.
- Winterglass Palace and Thunder Step Hall each want the spirit stones in the Moonmilk Caves.

## 7. Tests

1. A level 1 character can walk into every region. Only the law, guards, beasts or terrain can stop them.
2. At the Silverbough gate by day with an elf friend, you enter at level 1. At night, or alone, you are refused at any level.
3. In three small villages and three cities, danger does not follow size.
4. Start ten lives: at least eight different birthplaces, in more than one land.
5. Help the Azure Pine Sect break the Three Coins Sect: Blackharrow and the villages around it become safer within a few game weeks.
6. Enter a Varendell city with a token, without one, and with a fake one: three different scenes.
7. At a Tidemark port, a weak traveller pays, a trader with goods pays more, and someone as strong as the port's best protector is greeted and pays nothing. The same strong person with hidden strength pays.
8. A very strong wanted person at the same gate hears the alarm bell and sees the gate close.
9. A small Varendell village lets a stranger walk in. After a raid, a villager asks questions first.
