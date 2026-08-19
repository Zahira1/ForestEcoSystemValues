using DocumentFormat.OpenXml.Packaging;
using OpenXmlPowerTools;
namespace FEV_Report.Helpers
{
    public class WordUtils
    {
        public static void ReplaceTextFromDictionary(Dictionary<string, string> textToReplace, string finalFile, bool avoidWritingNull = false)
        {
            foreach (KeyValuePair<string, string> kvp in textToReplace)
            {
                // OpenXmlPowerTools' TextReplacer throws IndexOutOfRangeException when
                // the replace value is null or an empty string. Guard against that here
                // rather than letting the whole report generation crash on one blank field.
                string safeValue = string.IsNullOrEmpty(kvp.Value) ? " " : kvp.Value;

                using WordprocessingDocument doc = WordprocessingDocument.Open(finalFile, true);
                TextReplacer.SearchAndReplace(doc, kvp.Key, safeValue, false);
                doc.Save();
                doc.Dispose();
            }
        }
    }

}