using DocumentFormat.OpenXml.Packaging;
using System.Text.RegularExpressions;

namespace FEV_Report.Helpers
{
    public class StringUtils
    {
        public void SearchAndReplaceText(string document, Dictionary<string, string> myDictionary)
        {
            bool isDocumentInUse = true;
            while (isDocumentInUse)
            {
                /*to make sure ReportUtils.ReplaceImage is done with the file*/
                try
                {
/*                    using WordprocessingDocument doc = WordprocessingDocument.Open(document, true);
                    MainDocumentPart mainPart = doc.MainDocumentPart;
                    doc.Save();
                    doc.Close();*/
                    isDocumentInUse = false;
                    WordUtils.ReplaceTextFromDictionary(myDictionary, document);
                }
                catch (IOException)
                {
                    // Document is being used by another process, wait and try again
                    Thread.Sleep(2000); // Wait for 1 second
                }
            }
        }
    }
}
