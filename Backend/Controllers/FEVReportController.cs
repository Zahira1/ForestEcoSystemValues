using FEV_Report.Helpers;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using Newtonsoft.Json.Converters;
using System.Dynamic;
using FEV_Report.Models;
using Microsoft.Extensions.Options;
using Microsoft.AspNetCore.Cors;

namespace FEV_Report.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class FEVReportController : ControllerBase
    {
        private readonly ILogger<FEVReportController> _logger;
        private readonly ApiSettings _settings;
        private readonly IConfiguration _config;
        public FEVReportController(ILogger<FEVReportController> logger, IOptions<ApiSettings> settings, IConfiguration config)
        {
            _logger = logger;
            _settings = settings.Value;
            _config = config;
        }
        /*        NEEDS THIS TO WORK WITH CORS, BUT COMMENT IT FROM HERE AND 
                    FROM PROGRAM.CS IF APP DOMAIN IS SAME AS WEB API DOMAIN*/
        [EnableCors("_myAllowSpecificOrigins")]
        [HttpPost("CreatePDFReport")]
        public ActionResult<SaveFileResult> CreatePDFReport([FromBody] dynamic content)
        {
            var pdf = new PDF();
            var serverAddr = $"{this.Request.Scheme}://{this.Request.Host}{this.Request.PathBase}/";
            var converter = new ExpandoObjectConverter();
            var exObjExpandoObject = JsonConvert.DeserializeObject<ExpandoObject>(content.ToString(), converter) as dynamic;
            var mapURL = exObjExpandoObject.mapURL;
            var stats = exObjExpandoObject.stats;
            var deserializedObj = JsonConvert.DeserializeObject<dynamic>(stats);
            var exObjExpandoObject2 = JsonConvert.DeserializeObject<ExpandoObject>(deserializedObj.ToString(), converter) as dynamic;
            dynamic deserializedObjSummaryResults = exObjExpandoObject2.summaryReportResults;
            Dictionary<string, string> summaryValuesDict = new Dictionary<string, string>();
            string json = Newtonsoft.Json.JsonConvert.SerializeObject(deserializedObjSummaryResults);
            System.Diagnostics.Debug.WriteLine(json);
            // enumerating over it exposes the Properties and Values as a KeyValuePair
            foreach (KeyValuePair<string, object> kvp in deserializedObjSummaryResults)
            {
                var keyValue = kvp.Value.ToString();

                if (keyValue == "0")
                {
                    keyValue = "0.0";
                }
                summaryValuesDict.Add("ZZ" + kvp.Key.ToString() + "ZZ", keyValue);
                /* System.Diagnostics.Debug.WriteLine("{0} = {1}", kvp.Key, kvp.Value);*/
            }
            var targetPdfName = pdf.CreatePDFReport(summaryValuesDict, mapURL, serverAddr, _settings, _config);
            var returnResponse = new SaveFileResult();
            returnResponse.FileName = targetPdfName;
            ReportUtils reportUtils = new ReportUtils();
            reportUtils.DeleteOldFiles();
            return returnResponse;
        }
    }
}