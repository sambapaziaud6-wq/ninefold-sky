// Made by tools/make_places.py from spec 14 (places, laws and sects). Change the spec, then make it again.
using System.Collections.Generic;

namespace Ninefold.Rules.Folk
{
    public enum Land { Varendell, Halvern, Tidemark, Reedlands, Silverleaf, Ironhold, Accord, Ashmane, ScarredMarch, EmberWastes, WildReaches, DragonIsle }
    public enum TownSize { Hamlet, Village, Town, City, Capital }
    public enum SectTier { Local, FirstClass, Great, Hidden }

    /// <summary>Danger: 0 safe, 1 low, 2 medium, 3 high, 4 very high, 5 deadly. A description, never a lock.</summary>
    public sealed class TownEntry
    {
        public string Name, About; public Land Land; public TownSize Size; public int Danger, DangerAtNight, DangerForStrangers;
    }
    public sealed class WildEntry { public string Name, About; public int Danger; }
    public sealed class SectEntry { public string Name, Home, Teaches, Character; public SectTier Tier; }

    /// <summary>The first continent's named places (spec 14).</summary>
    public static class PlacesBook
    {
        public static readonly TownEntry[] Towns =
        {
            new TownEntry { Name = "Varenhold", Land = Land.Varendell, Size = TownSize.Capital, Danger = 1, DangerAtNight = 2, DangerForStrangers = 1, About = "The king's city, royal library and great market. Clean streets by day, thieves and noble plots by night" },
            new TownEntry { Name = "Highmarket", Land = Land.Varendell, Size = TownSize.City, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "The biggest trade fair on the continent. Guards at every corner" },
            new TownEntry { Name = "Blackharrow", Land = Land.Varendell, Size = TownSize.City, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Mines, smoke and angry workers. A revolt is close" },
            new TownEntry { Name = "Rosewick", Land = Land.Varendell, Size = TownSize.Town, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Scholars, schools and gardens. Fighting is forbidden" },
            new TownEntry { Name = "Greywall", Land = Land.Varendell, Size = TownSize.Town, Danger = 3, DangerAtNight = 3, DangerForStrangers = 3, About = "A border fort that faces the Scarred March" },
            new TownEntry { Name = "Saltreach", Land = Land.Varendell, Size = TownSize.Town, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "A fishing port with loud inns and honest people" },
            new TownEntry { Name = "Willowmere", Land = Land.Varendell, Size = TownSize.Village, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Farms, a market, an elder's hall and a training yard" },
            new TownEntry { Name = "Brookhollow", Land = Land.Varendell, Size = TownSize.Village, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Wheat and sheep. Everyone helps with the harvest" },
            new TownEntry { Name = "Redbarrow", Land = Land.Varendell, Size = TownSize.Village, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "Loggers living on old burial mounds they prefer not to talk about" },
            new TownEntry { Name = "Thornfield", Land = Land.Varendell, Size = TownSize.Village, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "Hedges and horse catchers" },
            new TownEntry { Name = "Ferncross", Land = Land.Varendell, Size = TownSize.Village, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "The tallest windmill in the south" },
            new TownEntry { Name = "Stonebridge", Land = Land.Varendell, Size = TownSize.Village, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "A road village where messengers change horses" },
            new TownEntry { Name = "Lowmeadow", Land = Land.Varendell, Size = TownSize.Village, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Good land and a cruel landlord. Families go hungry" },
            new TownEntry { Name = "Last Acre", Land = Land.Varendell, Size = TownSize.Village, Danger = 3, DangerAtNight = 3, DangerForStrangers = 3, About = "The last fields before the deep woods. Beasts come at night" },
            new TownEntry { Name = "Weeping Stone", Land = Land.Varendell, Size = TownSize.Hamlet, Danger = 3, DangerAtNight = 3, DangerForStrangers = 3, About = "A quiet place with a strange well. People disappear" },
            new TownEntry { Name = "Halvern Keep", Land = Land.Halvern, Size = TownSize.Capital, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "A small stone capital where every adult can fight" },
            new TownEntry { Name = "Frostgate", Land = Land.Halvern, Size = TownSize.Town, Danger = 4, DangerAtNight = 4, DangerForStrangers = 4, About = "The fort on the northern wall. Attacked every winter" },
            new TownEntry { Name = "Coldhearth", Land = Land.Halvern, Size = TownSize.Village, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Poor and warm-hearted. No traveller is left outside" },
            new TownEntry { Name = "Wolfsgap", Land = Land.Halvern, Size = TownSize.Village, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Hunters who live beside a huge wolf pack, under an old truce" },
            new TownEntry { Name = "Pearlhaven", Land = Land.Tidemark, Size = TownSize.City, Danger = 1, DangerAtNight = 3, DangerForStrangers = 1, About = "The richest port, with the best auctions. Everything has a price" },
            new TownEntry { Name = "Threemasts", Land = Land.Tidemark, Size = TownSize.City, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "Shipyards for the ocean ships that leave from level 50" },
            new TownEntry { Name = "Gullrock", Land = Land.Tidemark, Size = TownSize.Town, Danger = 3, DangerAtNight = 3, DangerForStrangers = 3, About = "Smugglers and pirates who follow their own rules" },
            new TownEntry { Name = "Lanternquay", Land = Land.Tidemark, Size = TownSize.Village, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Pearl divers and floating lanterns" },
            new TownEntry { Name = "Driftwood", Land = Land.Tidemark, Size = TownSize.Hamlet, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Houses built from wrecked ships. Some wrecks were no accident" },
            new TownEntry { Name = "Sinkwater", Land = Land.Reedlands, Size = TownSize.Town, Danger = 4, DangerAtNight = 4, DangerForStrangers = 4, About = "An outlaw town on stilts. Nobody asks your name" },
            new TownEntry { Name = "Eelstand", Land = Land.Reedlands, Size = TownSize.Village, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Eel fishers who pay river bandits to be left alone" },
            new TownEntry { Name = "Quiet Ferry", Land = Land.Reedlands, Size = TownSize.Hamlet, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "One old ferry family that even the bandits protect" },
            new TownEntry { Name = "Silverbough", Land = Land.Silverleaf, Size = TownSize.Capital, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "The tree city around the Moon Tree. Very peaceful, very strict" },
            new TownEntry { Name = "Mossveil Hollow", Land = Land.Silverleaf, Size = TownSize.Village, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Healers and gardens in the mist" },
            new TownEntry { Name = "Lanternleaf", Land = Land.Silverleaf, Size = TownSize.Village, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "The border village of the forest, closed after dark" },
            new TownEntry { Name = "Nightfern", Land = Land.Silverleaf, Size = TownSize.Hamlet, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Elves who were sent away. They trust nobody" },
            new TownEntry { Name = "Deepforge", Land = Land.Ironhold, Size = TownSize.Capital, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Halls, forges and the Forge-lord's seat" },
            new TownEntry { Name = "Copperhall", Land = Land.Ironhold, Size = TownSize.City, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Copper, music and strong drink" },
            new TownEntry { Name = "Gatehold", Land = Land.Ironhold, Size = TownSize.Town, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "Guards the high pass and takes the toll" },
            new TownEntry { Name = "Lastlamp", Land = Land.Ironhold, Size = TownSize.Town, Danger = 4, DangerAtNight = 4, DangerForStrangers = 4, About = "The deepest hold. Half of it was lost to monsters" },
            new TownEntry { Name = "Goatstair", Land = Land.Ironhold, Size = TownSize.Village, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "The only dwarf village in the open air, on terraces" },
            new TownEntry { Name = "Accord", Land = Land.Accord, Size = TownSize.City, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Every people lives here as an equal. A black market lies under it" },
            new TownEntry { Name = "Threeflags", Land = Land.ScarredMarch, Size = TownSize.Town, Danger = 4, DangerAtNight = 4, DangerForStrangers = 4, About = "A fort that three peoples keep taking from each other" },
            new TownEntry { Name = "Nobody's Rest", Land = Land.ScarredMarch, Size = TownSize.Town, Danger = 3, DangerAtNight = 3, DangerForStrangers = 3, About = "A smugglers' town. Fighting inside the great inn means death" },
            new TownEntry { Name = "Gravetend", Land = Land.ScarredMarch, Size = TownSize.Hamlet, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Keepers who bury the dead of every side. No army touches them" },
            new TownEntry { Name = "Goldscale", Land = Land.Ashmane, Size = TownSize.Capital, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "The Dragon King's city on a mesa" },
            new TownEntry { Name = "Stripefall", Land = Land.Ashmane, Size = TownSize.City, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Tiger clan. Duels every day, and winning brings friends" },
            new TownEntry { Name = "Broadhorn", Land = Land.Ashmane, Size = TownSize.City, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Ox clan. Calm farmers nobody dares to anger" },
            new TownEntry { Name = "Coilmere", Land = Land.Ashmane, Size = TownSize.City, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Serpent clan. The best medicine, and the best poison" },
            new TownEntry { Name = "Howling Crag", Land = Land.Ashmane, Size = TownSize.Town, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "Wolf clan. Loyal to friends, cold to strangers" },
            new TownEntry { Name = "Ashmane Camp", Land = Land.Ashmane, Size = TownSize.Village, Danger = 2, DangerAtNight = 2, DangerForStrangers = 2, About = "A war camp that follows the herds" },
            new TownEntry { Name = "Redfern Steppe", Land = Land.Ashmane, Size = TownSize.Village, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "Horse riders in wide red grass" },
            new TownEntry { Name = "Burrowdown", Land = Land.Ashmane, Size = TownSize.Village, Danger = 0, DangerAtNight = 0, DangerForStrangers = 0, About = "Rabbit clan. Small, shy and very well hidden" },
            new TownEntry { Name = "Fangwater", Land = Land.Ashmane, Size = TownSize.Village, Danger = 3, DangerAtNight = 3, DangerForStrangers = 3, About = "Two clans share one river and hate each other" },
            new TownEntry { Name = "Cinderhold", Land = Land.EmberWastes, Size = TownSize.Capital, Danger = 1, DangerAtNight = 1, DangerForStrangers = 4, About = "The Demon Sovereign's city in a volcano" },
            new TownEntry { Name = "Hornwatch", Land = Land.EmberWastes, Size = TownSize.City, Danger = 3, DangerAtNight = 3, DangerForStrangers = 3, About = "The fortress facing the Scarred March" },
            new TownEntry { Name = "Blackglass", Land = Land.EmberWastes, Size = TownSize.City, Danger = 1, DangerAtNight = 1, DangerForStrangers = 4, About = "Obsidian quarries and proud craftsmen" },
            new TownEntry { Name = "Ashport", Land = Land.EmberWastes, Size = TownSize.City, Danger = 2, DangerAtNight = 2, DangerForStrangers = 4, About = "The black harbour on the eastern sea" },
            new TownEntry { Name = "Steamvale", Land = Land.EmberWastes, Size = TownSize.Town, Danger = 1, DangerAtNight = 1, DangerForStrangers = 1, About = "Hot springs. The one demon town that welcomes quiet visitors" },
            new TownEntry { Name = "Red Canyon Market", Land = Land.EmberWastes, Size = TownSize.Town, Danger = 3, DangerAtNight = 3, DangerForStrangers = 3, About = "Trade in rare things, some of them stolen" },
            new TownEntry { Name = "Pepperfield", Land = Land.EmberWastes, Size = TownSize.Village, Danger = 0, DangerAtNight = 0, DangerForStrangers = 4, About = "Farmers who have never seen a war" },
            new TownEntry { Name = "Blacksand", Land = Land.EmberWastes, Size = TownSize.Village, Danger = 1, DangerAtNight = 1, DangerForStrangers = 4, About = "Fishers on a black beach" },
            new TownEntry { Name = "Gloomcap", Land = Land.EmberWastes, Size = TownSize.Village, Danger = 2, DangerAtNight = 2, DangerForStrangers = 4, About = "Mushroom farmers living in caves" },
        };

        public static readonly WildEntry[] Wilds =
        {
            new WildEntry { Name = "Larkmeadow", Danger = 0, About = "Flowers, hares and birds. Something huge sleeps under the hill, and nobody wakes it" },
            new WildEntry { Name = "Honeywood", Danger = 1, About = "A bright wood with bees, deer and a few boars" },
            new WildEntry { Name = "Whisperpine Forest", Danger = 1, About = "Dense woods with herbs, wolves and the first spirit beasts" },
            new WildEntry { Name = "Hollowroot Warren", Danger = 2, About = "A goblin cave under a dead giant tree" },
            new WildEntry { Name = "The Drowned Fields", Danger = 2, About = "Flooded farms with ghosts, frogs and good loot" },
            new WildEntry { Name = "Mistveil Lake", Danger = 2, About = "A foggy lake with water spirits and a hidden shrine" },
            new WildEntry { Name = "Moonmilk Caves", Danger = 2, About = "White caves with rare ore, blind beasts and spirit stones" },
            new WildEntry { Name = "Emberstone Hills", Danger = 2, About = "Volcanic hills, ore mines and fire beasts" },
            new WildEntry { Name = "Greyfang Pass", Danger = 3, About = "A shortcut through the mountains, held by bandits and wolves" },
            new WildEntry { Name = "The Gravemoor", Danger = 3, About = "Orc and goblin clans who hate every people" },
            new WildEntry { Name = "Hollow Bell Ruins", Danger = 3, About = "A dead sect with a sealed gate to a secret realm" },
            new WildEntry { Name = "Thunder Mesa", Danger = 3, About = "Lightning strikes every day, and some come here to train in it" },
            new WildEntry { Name = "Hollowcrown Ruins", Danger = 3, About = "A fallen sect full of traps and old techniques" },
            new WildEntry { Name = "The Bone Field", Danger = 3, About = "The largest old battlefield. The dead do not rest well" },
            new WildEntry { Name = "The Sunken Palace", Danger = 4, About = "A palace at the bottom of a lake, still guarded" },
            new WildEntry { Name = "Blackroot Jungle", Danger = 4, About = "Poison, giant insects and beast kings" },
            new WildEntry { Name = "The White Silence", Danger = 4, About = "Frozen land where even beasts travel in groups" },
            new WildEntry { Name = "Cloudspear", Danger = 4, About = "The highest peak. Thin air, storms and strong energy" },
            new WildEntry { Name = "Ashfall Crater", Danger = 5, About = "A living volcano with a great fire beast" },
            new WildEntry { Name = "Dragon Isle", Danger = 5, About = "Sealed. You do not enter unless they let you" },
        };

        public static readonly SectEntry[] Sects =
        {
            new SectEntry { Name = "Ninefold Sky Sect", Tier = SectTier.Great, Home = "Cloudspear", Teaches = "A little of everything, only the best", Character = "Proud and far above daily life. They choose you" },
            new SectEntry { Name = "Azure Pine Sect", Tier = SectTier.Great, Home = "Skyreach Peak, Varendell", Teaches = "Sword and wood arts", Character = "Fair and strict. They protect nearby villages" },
            new SectEntry { Name = "Ashen Throne Temple", Tier = SectTier.Great, Home = "Cinderhold", Teaches = "Demon arts of fire and fear", Character = "Rules through strength. Any disciple may challenge a senior" },
            new SectEntry { Name = "Crimson Oath Hall", Tier = SectTier.FirstClass, Home = "Near Greywall", Teaches = "War arts", Character = "Loyal to each other, merciless to enemies" },
            new SectEntry { Name = "Winterglass Palace", Tier = SectTier.FirstClass, Home = "Mountains of Halvern", Teaches = "Ice arts", Character = "Cold, quiet and honourable" },
            new SectEntry { Name = "House of Nine Cauldrons", Tier = SectTier.FirstClass, Home = "Hills near Rosewick", Teaches = "Pills and medicine", Character = "Neutral. Even enemies need them, so nobody attacks" },
            new SectEntry { Name = "Moon Tree Grove", Tier = SectTier.FirstClass, Home = "Silverbough", Teaches = "Healing, wind and plants", Character = "Gentle, and slow to accept anyone who is not an elf" },
            new SectEntry { Name = "Deep Hammer Hall", Tier = SectTier.FirstClass, Home = "Deepforge", Teaches = "Forging and refining", Character = "Honest work, hard drinking" },
            new SectEntry { Name = "Hundred Fangs Hall", Tier = SectTier.FirstClass, Home = "Stripefall", Teaches = "Beast blood and close combat", Character = "Loud, brave, always fighting" },
            new SectEntry { Name = "Twin Crane Sect", Tier = SectTier.FirstClass, Home = "A valley near Accord", Teaches = "Opposite energies, trained in pairs", Character = "Peaceful. Two people always learn together" },
            new SectEntry { Name = "Tidecaller Pavilion", Tier = SectTier.FirstClass, Home = "Pearlhaven", Teaches = "Water arts", Character = "Rich, polite and for sale" },
            new SectEntry { Name = "Quiet Grave Sect", Tier = SectTier.FirstClass, Home = "The Scarred March", Teaches = "Soul arts", Character = "Feared by all, but they keep their word" },
            new SectEntry { Name = "The Black Reeds", Tier = SectTier.FirstClass, Home = "The Reedlands", Teaches = "Poison, stealth and killing for money", Character = "Criminals. You never know who is a member" },
            new SectEntry { Name = "Thunder Step Hall", Tier = SectTier.Local, Home = "Thunder Mesa", Teaches = "Speed and lightning", Character = "Reckless. Many injuries, fast progress" },
            new SectEntry { Name = "Three Coins Sect", Tier = SectTier.Local, Home = "Blackharrow", Teaches = "Simple fist arts", Character = "Corrupt. They force villages to pay for protection" },
            new SectEntry { Name = "Willow Fist School", Tier = SectTier.Local, Home = "Near Willowmere", Teaches = "Basic fighting", Character = "Poor and kind. Open to any child" },
            new SectEntry { Name = "Cloudstep Order", Tier = SectTier.Local, Home = "Cloudstep Hermitage", Teaches = "Meditation", Character = "Hermits who refuse every war" },
            new SectEntry { Name = "The Nameless Quarry", Tier = SectTier.Hidden, Home = "Hidden", Teaches = "Body training without Qi", Character = "Almost nobody believes it exists" },
            new SectEntry { Name = "Falling Star Pavilion", Tier = SectTier.Hidden, Home = "Hidden", Teaches = "Space and time", Character = "Appears in a different place each time" },
        };

        static Dictionary<string, TownEntry> _towns; static Dictionary<string, SectEntry> _sects;
        /// <summary>Null when the game has a place the book does not name.</summary>
        public static TownEntry Town(string name)
        {
            if (_towns == null) { var d = new Dictionary<string, TownEntry>(); foreach (var t in Towns) d[t.Name] = t; _towns = d; }
            return name != null && _towns.TryGetValue(name, out var e) ? e : null;
        }
        public static SectEntry Sect(string name)
        {
            if (_sects == null) { var d = new Dictionary<string, SectEntry>(); foreach (var s in Sects) d[s.Name] = s; _sects = d; }
            return name != null && _sects.TryGetValue(name, out var e) ? e : null;
        }
    }
}
