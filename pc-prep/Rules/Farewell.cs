using System;
using System.Text.RegularExpressions;

namespace Ninefold.Rules
{
    /// <summary>
    /// Decides whether what the player said ends the talk (bug B5).
    /// Only the last clause counts, and it must be nothing but a farewell,
    /// so "say goodbye to your brother for me" keeps the talk open.
    /// </summary>
    public static class Farewell
    {
        private const string Filler =
            @"(?:ok|okay|alright|all right|well|so|thanks|thank you|thx|yeah|yes|no|right|then|and|now|cool|great|merci|bon|allez|d accord)";
        private const string Phrase =
            @"(?:good ?bye|bye|bye bye|see you|see ya|see u|farewell|take care|later|laters|good night|that s all|that is all" +
            @"|(?:i m|i am) (?:going|leaving|off)|i(?: have| ve got| got|) (?:to|gotta|must|should) (?:go|leave)|i gotta go|gotta go|i must go" +
            @"|au revoir|a plus|a bientot|adieu|je m en vais|je dois y aller|c est tout)";
        private const string Tail =
            @"(?:now|then|later|soon|around|tomorrow|again|for now|my friend|friend|man|bro|brother|sister|sir|madam|master|elder|everyone|guys|all)";

        private static readonly Regex Whole = new Regex(
            "^(?:" + Filler + " )*" + Phrase + "(?: (?:" + Filler + "|" + Phrase + "|" + Tail + "))*$",
            RegexOptions.CultureInvariant | RegexOptions.Compiled);

        private static readonly Regex OnlyFiller = new Regex("^" + Filler + "(?: " + Filler + ")*$", RegexOptions.CultureInvariant);
        private static readonly Regex HoldOn = new Regex("^(?:wait|stop|actually|sorry|hold|attends)$", RegexOptions.CultureInvariant);

        public static bool EndsTalk(string transcript)
        {
            if (string.IsNullOrWhiteSpace(transcript) || transcript.TrimEnd().EndsWith("?")) return false;
            string[] clauses = Regex.Split(transcript.ToLowerInvariant(), @"[.,!;:\n]+");
            for (int i = clauses.Length - 1; i >= 0; i--)
            {
                string clause = Normalise(clauses[i]);
                // "That's all, thank you": politeness after the farewell does not count as a new clause.
                if (clause.Length == 0 || OnlyFiller.IsMatch(clause)) continue;
                if (Whole.IsMatch(clause)) return true;
                // "Bye, Marta": a single trailing word after a farewell is a name.
                if (clause.IndexOf(' ') < 0 && i > 0 && !HoldOn.IsMatch(clause) && Whole.IsMatch(Normalise(clauses[i - 1]))) return true;
                return false;
            }
            return false;
        }

        private static string Normalise(string text)
        {
            string plain = text.Replace('à', 'a').Replace('ô', 'o');
            return Regex.Replace(plain, @"[^a-z0-9]+", " ").Trim();
        }
    }
}
