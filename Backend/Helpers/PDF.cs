using FEV_Report.Models;
using Microsoft.Extensions.Configuration;

namespace FEV_Report.Helpers
{
    public class PDF
    {
        public string CreatePDFReport(Dictionary<string, string> summaryValuesDict, string mapURL, string serverAddr, ApiSettings settings, IConfiguration config)
        {
            string directory = Directory.GetCurrentDirectory();
            string tempFileName = "";
            StringUtils stringUtils = new StringUtils();
            ReportUtils ReportUtils = new ReportUtils();
            string fileName = settings.filePrefix + "_" + DateTime.Now.ToString("MM-dd-yyyy") + "_" + DateTime.Now.ToString("HHmmss");
            tempFileName = directory + "\\wwwroot\\reports\\" + fileName + ".docx";
            string templateFileName = directory + "\\wwwroot\\template\\" + settings.template;
            try
            {
                File.Copy(templateFileName, tempFileName);
            }
            catch (Exception e) { throw (e); }
            /*  FOR ASYNC WITHOUT A RETURN*/
            /*            If you don't need to handle any exceptions that might be thrown by the 
                            task, and you're not concerned about blocking the current thread, 
                            using _ = to discard the result of a task can be a simpler and more concise approach.*/
            /*_ = ReportUtils.ReplaceImage(tempFileName, mapURL, settings.mapImageId, false);*/
            /*            We're then calling the Task.Wait() method on task to block the current thread 
                            and wait for the task to complete.*/
            Task task = ReportUtils.ReplaceImage(tempFileName, mapURL, settings.mapImageId, false);
            task.Wait();

            stringUtils.SearchAndReplaceText(tempFileName, summaryValuesDict);
            DocxToPDF.ConvertDocxToPDF(config, tempFileName);
            string pdfPath = serverAddr + "reports/" + fileName + ".pdf"; ;
            File.Delete(tempFileName);
            return pdfPath;
        }
    }
}