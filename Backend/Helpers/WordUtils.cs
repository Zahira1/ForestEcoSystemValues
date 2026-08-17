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
                using WordprocessingDocument doc = WordprocessingDocument.Open(finalFile, true);
                TextReplacer.SearchAndReplace(doc, kvp.Key, kvp.Value, false);
                doc.Save();
                doc.Dispose();
            }
        }
    }
   
}
