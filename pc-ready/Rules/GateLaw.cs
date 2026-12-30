using System;

namespace Ninefold.Rules.Folk
{
    public enum Kin { Human, Elf, Dwarf, Beastkin, Demon, Dragon }

    [Flags]
    public enum Token { None = 0, HomeTown = 1, Sect = 2, Guild = 4, DemonPass = 8, Invitation = 16, DayPaper = 32 }

    public enum GatePolicy { Open, IdentityCheck, Payment, Both, WallNight, SpokenFor, Duel, HolderDecides, OwnKindOnly, InvitationOnly, None }

    public enum GateOutcome { Enter, Questioned, Register, Pay, WallNight, Duel, Greeted, Refused, Caught, Alarm }

    /// <summary>Who stands at the gate, as the guards can see them. There is no level here on purpose (spec 14, section 1).</summary>
    public struct Visitor
    {
        public Kin Kin;
        /// <summary>Place on the 15-realm ladder.</summary>
        public int Realm;
        public bool HidesStrength;
        public Token Tokens;
        public bool TokenIsFake;
        /// <summary>0 to 100: how good the forgery or the disguise is.</summary>
        public float ForgerySkill, DisguiseSkill;
        /// <summary>A resident vouches; an elf speaks for them; a demon friend walks beside them.</summary>
        public bool ResidentVouches, LocalFriend;
        public int Coins, GoodsValue;
        public bool WantedHere, EnemyOfThisPeople;
        /// <summary>-100 hated to 100 loved.</summary>
        public int Standing;
        public bool LivesHere;
    }

    public struct Gate
    {
        public Land Land;
        public TownSize Size;
        /// <summary>The ruler's own choice. Null: the land's law.</summary>
        public GatePolicy? RulersPolicy;
        public int InnNight;
        public int StrongestProtectorRealm;
        /// <summary>0 to 100: how well the guard on duty knows papers and faces.</summary>
        public float GuardSkill;
        /// <summary>Game days since the last raid; a large number when there was none.</summary>
        public float DaysSinceAttack;
        /// <summary>Scarred March: does whoever holds the fort today let this visitor's people in?</summary>
        public bool HolderAllows;
    }

    public struct GateAnswer
    {
        public GateOutcome Outcome;
        public int Coins;
        /// <summary>Game minutes spent at the gate.</summary>
        public float Minutes;
        public string Says;
        /// <summary>The ruler may later offer the paid place as the town's protector.</summary>
        public bool MayBeOfferedProtector;
        /// <summary>Caught with false papers or hiding: what the law asks.</summary>
        public int Fine;
    }

    /// <summary>What happens when someone comes to a gate (spec 14, section 3). Pure: same visitor, same answer.</summary>
    public static class GateLaw
    {
        public const float WatchfulDays = 7f, PaperDays = 3f;
        const float Day = 6f, Night = 20f;

        public static bool IsNight(float hour) => hour < Day || hour >= Night;

        public static GatePolicy PolicyOf(Land land, TownSize size)
        {
            bool big = size >= TownSize.Town;
            switch (land)
            {
                case Land.Varendell: return big ? GatePolicy.IdentityCheck : GatePolicy.Open;
                case Land.Halvern: return big ? GatePolicy.WallNight : GatePolicy.Open;
                case Land.Tidemark: return big ? GatePolicy.Payment : GatePolicy.Open;
                case Land.Ironhold: return big ? GatePolicy.Payment : GatePolicy.Open;
                case Land.Silverleaf: return big ? GatePolicy.SpokenFor : GatePolicy.Open;
                case Land.Ashmane: return big ? GatePolicy.Duel : GatePolicy.Open;
                case Land.ScarredMarch: return big ? GatePolicy.HolderDecides : GatePolicy.Open;
                case Land.EmberWastes: return GatePolicy.OwnKindOnly;
                case Land.DragonIsle: return GatePolicy.InvitationOnly;
                case Land.WildReaches: return GatePolicy.None;
                default: return GatePolicy.Open;     // Accord, the Reedlands
            }
        }

        /// <summary>A gate set up from the book. The one demon town that welcomes quiet visitors keeps its door open.</summary>
        public static Gate For(TownEntry t, int strongestProtectorRealm, int innNight, float guardSkill, float daysSinceAttack = 1000f)
            => new Gate { Land = t.Land, Size = t.Size, StrongestProtectorRealm = strongestProtectorRealm, InnNight = innNight, GuardSkill = guardSkill,
                          DaysSinceAttack = daysSinceAttack, RulersPolicy = t.Name == "Steamvale" ? GatePolicy.Open : (GatePolicy?)null };

        /// <summary>At least as strong as the best protector living there, and not hiding it.</summary>
        public static bool VeryStrong(in Visitor v, in Gate g) => !v.HidesStrength && v.Realm > 1 && v.Realm >= g.StrongestProtectorRealm;

        public static Kin PeopleOf(Land l)
        {
            switch (l)
            {
                case Land.Silverleaf: return Kin.Elf;
                case Land.Ironhold: return Kin.Dwarf;
                case Land.Ashmane: return Kin.Beastkin;
                case Land.EmberWastes: return Kin.Demon;
                case Land.DragonIsle: return Kin.Dragon;
                default: return Kin.Human;
            }
        }

        public static int Fee(in Visitor v, in Gate g) => Math.Max(1, g.InnNight) + (int)Math.Ceiling(Math.Max(0, v.GoodsValue) * 0.05);

        public static GateAnswer Ask(in Visitor v, in Gate g, float hour)
        {
            var policy = g.RulersPolicy ?? PolicyOf(g.Land, g.Size);
            if (policy == GatePolicy.None) return Say(GateOutcome.Enter, 0f, "");

            bool strong = VeryStrong(v, g);
            bool enemy = v.WantedHere || v.EnemyOfThisPeople || v.Standing <= -60;
            // The Reedlands have no law and Accord knows no enemies by birth, so only a crime counts there.
            if (g.Land == Land.Reedlands) enemy = false;
            else if (g.Land == Land.Accord) enemy = v.WantedHere;
            if (enemy)
                return Say(GateOutcome.Alarm, 0f, strong ? "Ring the bell! Close the gate, and send for the protectors!" : "You. Stay where you are.");

            if (v.LivesHere) return Say(GateOutcome.Enter, 0f, "Welcome home.");

            switch (policy)
            {
                case GatePolicy.InvitationOnly:
                    return Has(v, Token.Invitation) && !v.TokenIsFake ? Say(GateOutcome.Greeted, 5f, "You are expected.")
                                                                      : Say(GateOutcome.Refused, 0f, "Nobody called you here. Turn back.");
                case GatePolicy.OwnKindOnly: return OwnKind(v, g, strong);
                case GatePolicy.SpokenFor:
                    if (v.Kin == PeopleOf(g.Land)) return Say(GateOutcome.Enter, 0f, "Welcome, kin.");
                    if (IsNight(hour)) return Say(GateOutcome.Refused, 0f, "The wood is closed until sunrise.");
                    return v.LocalFriend || v.Standing >= 60 ? Say(GateOutcome.Enter, 3f, "One of ours speaks for you. Walk softly.")
                                                             : Say(GateOutcome.Refused, 0f, "No elf speaks for you.");
            }

            // Everyone below may be greeted for their strength.
            // A hamlet with an open lane just lets them walk in.
            if (strong && policy != GatePolicy.WallNight && policy != GatePolicy.Duel && (policy != GatePolicy.Open || g.Size >= TownSize.Town))
                return new GateAnswer { Outcome = GateOutcome.Greeted, Minutes = 2f, MayBeOfferedProtector = g.Size >= TownSize.Town, Says = "Honoured guest, please. There is nothing to pay." };

            switch (policy)
            {
                case GatePolicy.Open:
                    if (g.DaysSinceAttack < WatchfulDays && v.Standing < 60)
                        return Say(GateOutcome.Questioned, 3f, "Wait. We were attacked not long ago. What brings you here?");
                    return Say(GateOutcome.Enter, 0f, "");
                case GatePolicy.HolderDecides:
                    return g.HolderAllows ? Say(GateOutcome.Enter, 2f, "Go in. Cause no trouble.") : Say(GateOutcome.Refused, 0f, "Not today, and not your kind.");
                case GatePolicy.WallNight:
                    return v.Standing >= 60 ? Say(GateOutcome.Enter, 0f, "You have stood on our wall before. Go in.")
                                            : Say(GateOutcome.WallNight, 0f, "Everyone who sleeps behind this wall guards it for one night.");
                case GatePolicy.Duel:
                    if (v.Kin == PeopleOf(g.Land) || v.Standing >= 60) return Say(GateOutcome.Enter, 0f, "Pass, friend.");
                    return Say(GateOutcome.Duel, 5f, "Show me you have a heart. One short round, bare hands.");
                case GatePolicy.IdentityCheck: return Identity(v, g, hour);
                case GatePolicy.Payment: return Pay(v, g);
                case GatePolicy.Both:
                {
                    var id = Identity(v, g, hour);
                    if (id.Outcome != GateOutcome.Enter) return id;
                    return Pay(v, g);
                }
            }
            return Say(GateOutcome.Enter, 0f, "");
        }

        /// <summary>Courage counts more than winning: standing up again is enough.</summary>
        public static bool DuelLetsIn(bool won, int timesKnockedDownAndStoodUp, bool ranAway, bool brokeTheRules)
            => !ranAway && !brokeTheRules && (won || timesKnockedDownAndStoodUp >= 1);

        /// <summary>Chance that false papers pass: equal skill is an even bet.</summary>
        public static double FakePasses(float skill, float guardSkill) => Math.Max(0.05, Math.Min(0.95, 0.5 + (skill - guardSkill) / 100.0));

        /// <summary>Chance that this guard takes the coins. A guard's honesty is part of who they are, 0 to 1.</summary>
        public static double BribeWorks(int coins, int innNight, double honesty)
        {
            double offer = coins / (double)Math.Max(1, innNight * 3);
            return Math.Max(0, Math.Min(0.95, (1.0 - honesty) * Math.Min(1.5, offer)));
        }

        /// <summary>Caught climbing the wall, hiding or bribing. First small offence: a fine. After that: jail, then a wanted notice.</summary>
        public static string Punish(int earlierOffences) => earlierOffences <= 0 ? "fine" : earlierOffences == 1 ? "jail" : "wanted";

        static GateAnswer OwnKind(in Visitor v, in Gate g, bool strong)
        {
            if (v.Kin == PeopleOf(g.Land)) return Say(GateOutcome.Enter, 0f, "Pass.");
            if (Has(v, Token.DemonPass) && !v.TokenIsFake) return Say(GateOutcome.Enter, 3f, "The seal is real. Keep it in your hand.");
            if (v.LocalFriend) return Say(GateOutcome.Enter, 3f, "Your friend answers for what you do.");
            if (strong) return Say(GateOutcome.Greeted, 5f, "Nobody here will be the one to stop you.");
            // Papers and disguise are judged once per visitor and guard, not by a die thrown again at every try.
            if (Has(v, Token.DemonPass)) return v.ForgerySkill > g.GuardSkill ? Say(GateOutcome.Enter, 3f, "Pass.") : Caught(g);
            if (v.DisguiseSkill > 0f) return v.DisguiseSkill > g.GuardSkill + (g.Size >= TownSize.City ? 15f : 0f) ? Say(GateOutcome.Enter, 1f, "Pass.") : Say(GateOutcome.Alarm, 0f, "That is no demon! Take them!");
            return Say(GateOutcome.Alarm, 0f, "An outsider at the gate!");
        }

        static GateAnswer Identity(in Visitor v, in Gate g, float hour)
        {
            if (IsNight(hour) && v.Standing < 60) return Say(GateOutcome.Refused, 0f, "The gate opens at sunrise. There is an inn down the road.");
            if (Has(v, Token.HomeTown | Token.Sect | Token.Guild | Token.DayPaper))
            {
                if (!v.TokenIsFake || v.ForgerySkill > g.GuardSkill) return Say(GateOutcome.Enter, 2f, "Your token is in order. Go in.");
                return Caught(g);
            }
            if (v.ResidentVouches) return Say(GateOutcome.Enter, 4f, "They answer for you, then.");
            return Say(GateOutcome.Register, 20f, "No token? Name, home and business. You get a paper for three days.");
        }

        static GateAnswer Pay(in Visitor v, in Gate g)
        {
            int fee = Fee(v, g);
            if (v.Standing >= 60) return Say(GateOutcome.Enter, 0f, "Not from you, friend.");
            return v.Coins >= fee
                ? new GateAnswer { Outcome = GateOutcome.Pay, Coins = fee, Minutes = 2f, Says = "The toll is " + fee + (fee == 1 ? " coin." : " coins.") }
                : new GateAnswer { Outcome = GateOutcome.Refused, Coins = fee, Says = "The toll is " + fee + (fee == 1 ? " coin" : " coins") + ". Come back when you have it." };
        }

        static GateAnswer Caught(in Gate g) => new GateAnswer { Outcome = GateOutcome.Caught, Minutes = 5f, Fine = Math.Max(1, g.InnNight) * 5, Says = "This seal is false. Hands where I can see them." };
        static bool Has(in Visitor v, Token t) => (v.Tokens & t) != 0;
        static GateAnswer Say(GateOutcome o, float minutes, string says) => new GateAnswer { Outcome = o, Minutes = minutes, Says = says };
    }
}
