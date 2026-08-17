using DocumentFormat.OpenXml.Packaging;
using FEV_Report.Helpers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System.Text.Json.Nodes;
using System;
using Report;
using Newtonsoft.Json.Linq;
using Microsoft.Extensions.Hosting;
using System.Text.Json;
using System.Xml.Linq;
using JsonSerializer = System.Text.Json.JsonSerializer;
using Newtonsoft.Json.Converters;
using System.Dynamic;
using System.Globalization;
using DocumentFormat.OpenXml.Vml.Spreadsheet;
using System.Data;
using DocumentFormat.OpenXml.Office2013.Word;
using Microsoft.AspNetCore.Cors;
using FEV_Report.Models;
using Microsoft.Extensions.Options;
using DocumentFormat.OpenXml.Wordprocessing;

namespace FEV_Report.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class WeatherForecastController : ControllerBase
    {
       /* public string config(string name)
        {

            var AppName = new ConfigurationBuilder().AddJsonFile("appsettings.json").Build().GetSection("AppSettings")["APP_Name"];
            return AppName;
        }*/
        private static readonly string[] Summaries = new[]
        {
        "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
    };

        JObject jsonObject = new JObject(
            new JProperty("summaryReportResults", new JObject(
                new JProperty("Biodiversity_ruralPerAcresValue", "152.77"),
                new JProperty("Biodiversity_ruralThousandDollarsPerYear", "4,140.85"),
                new JProperty("Biodiversity_totalPerAcresValue", "152.77"),
                new JProperty("Biodiversity_totalThousandDollarsPerYear", "4,140.85"),
                new JProperty("Biodiversity_urbanPerAcresValue", "0"),
                new JProperty("Biodiversity_urbanThousandDollarsPerYear", "0"),
                new JProperty("Climate_ruralPerAcresValue", "41.42"),
                new JProperty("Climate_ruralThousandDollarsPerYear", "1,122.80"),
                new JProperty("Climate_totalPerAcresValue", "107.32"),
                new JProperty("Climate_totalThousandDollarsPerYear", "1,251.63"),
                new JProperty("Climate_urbanPerAcresValue", "65.90"),
                new JProperty("Climate_urbanThousandDollarsPerYear", "128.83"),
                new JProperty("Cultural_ruralPerAcresValue", "590.95"),
                new JProperty("Cultural_ruralThousandDollarsPerYear", "16,018.20"),
                new JProperty("Cultural_totalPerAcresValue", "729.06"),
                new JProperty("Cultural_totalThousandDollarsPerYear", "16,288.21"),
                new JProperty("Cultural_urbanPerAcresValue", "138.11"),
                new JProperty("Cultural_urbanThousandDollarsPerYear", "270.01"),
                new JProperty("Economic_ruralThousandDollarsPerYear", "--"),
                new JProperty("Economic_totalPerAcresValue", "72.78"),
                new JProperty("Economic_totalThousandDollarsPerYear", "142.30"),
                new JProperty("Economic_urbanPerAcresValue", "72.78"),
                new JProperty("Economic_urbanThousandDollarsPerYear", "142.30"),
                new JProperty("HumanHealth_totalPerAcresValue", "245.06"),
                new JProperty("HumanHealth_totalThousandDollarsPerYear", "479.13"),
                new JProperty("HumanHealth_urbanPerAcresValue", "245.06"),
                new JProperty("HumanHealth_urbanThousandDollarsPerYear", "479.13"),
                new JProperty("RuralThousandTotalValues", "22,499.61"),
                new JProperty("SumTotalThousandDollarsPerYear", "23,566.81"),
                new JProperty("UrbanThousandTotalValues", "1,067.20"),
                new JProperty("Watershed_ruralPerAcresValue", "44.93"),
                new JProperty("Watershed_ruralThousandDollarsPerYear", "1,217.76"),
                new JProperty("Watershed_totalPerAcresValue", "68.93"),
                new JProperty("Watershed_totalThousandDollarsPerYear", "1,264.69"),
                new JProperty("Watershed_urbanPerAcresValue", "24.01"),
                new JProperty("Watershed_urbanThousandDollarsPerYear", "46.93"),
                new JProperty("aoiForestTotalAcres", "14,810.8"),
                new JProperty("aoiRuralForestAcres", "13,762.9"),
                new JProperty("aoiUrbanForestAcres", "1,047.9")
          )));

        private readonly ILogger<WeatherForecastController> _logger;
        private readonly ApiSettings _settings;

        public WeatherForecastController(ILogger<WeatherForecastController> logger, IOptions<ApiSettings> settings)
        {
            _logger = logger;
            _settings = settings.Value;
        }



        [HttpGet(Name = "GetWeatherForecast")]
        public IEnumerable<WeatherForecast> Get()
        {
            return Enumerable.Range(1, 5).Select(index => new WeatherForecast
            {
                Date = DateTime.Now.AddDays(index),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            })
            .ToArray();
        }

        [HttpPost("CreatePDFReportOriginal")]

        public ActionResult<SaveFileResult> CreatePDFReportOriginal([FromBody] dynamic content)
        {
            var pdf = new PDF();
            var serverAddr = $"{this.Request.Scheme}://{this.Request.Host}{this.Request.PathBase}/";
            string myString = "Hello, World!";
            var converter = new ExpandoObjectConverter();
            var exObjExpandoObject = JsonConvert.DeserializeObject<ExpandoObject>(content.ToString(), converter) as dynamic;

            var mapURL = exObjExpandoObject.mapURL;
            var stats = exObjExpandoObject.stats;

            var deserializedObj = JsonConvert.DeserializeObject<dynamic>(stats);
            var exObjExpandoObject2 = JsonConvert.DeserializeObject<ExpandoObject>(deserializedObj.ToString(), converter) as dynamic;
            dynamic deserializedObjSummaryResults = exObjExpandoObject2.summaryReportResults;
            Dictionary<string, string> summaryValuesDict = new Dictionary<string, string>();
        /*    SummaryReportResultsStatsClass reportSummaryStats = new SummaryReportResultsStatsClass();*/
            string json = Newtonsoft.Json.JsonConvert.SerializeObject(deserializedObjSummaryResults);
            System.Diagnostics.Debug.WriteLine(json);
            foreach (KeyValuePair<string, object> kvp in deserializedObjSummaryResults) // enumerating over it exposes the Properties and Values as a KeyValuePair
            {

                summaryValuesDict.Add("ZZ"+ kvp.Key.ToString() + "ZZ", kvp.Value.ToString());
                System.Diagnostics.Debug.WriteLine("{0} = {1}", kvp.Key, kvp.Value);
            }

            var targetPdfName = pdf.CreatePDFReport(summaryValuesDict, mapURL, serverAddr, _settings);
           
            var returnResponse = new SaveFileResult();
            returnResponse.FileName = targetPdfName;
            ReportUtils reportUtils = new ReportUtils();
            reportUtils.DeleteOldFiles();

            return returnResponse;
        
    }

    /*                [HttpPost("CreatePDFReport/{reportData}/{serverAddr}")]
            public ActionResult<string> CreatePDFReport(string reportData, string serverAddr)*/
    [HttpPost("CreatePDFReport")]
        public ActionResult<string> CreatePDFReport([FromBody] dynamic content)
        {
            /*for this to work i need to include Class.cs to project*/
            string myString = "Hello, World!";
            var serverAddr = $"{this.Request.Scheme}://{this.Request.Host}{this.Request.PathBase}/";

            var converter = new ExpandoObjectConverter();
            var exObjExpandoObject = JsonConvert.DeserializeObject<ExpandoObject>(content.ToString(), converter) as dynamic;
      
            var mapURL = exObjExpandoObject.mapURL;
            var stats = exObjExpandoObject.stats;

            var deserializedObj = JsonConvert.DeserializeObject<dynamic>(stats);
            var exObjExpandoObject2 = JsonConvert.DeserializeObject<ExpandoObject>(deserializedObj.ToString(), converter) as dynamic;
            dynamic deserializedObjSummaryResults = exObjExpandoObject2.summaryReportResults;
            IDictionary<string, string> summaryValues = new Dictionary<string, string>();
            SummaryReportResultsStatsClass reportSummaryStats = new SummaryReportResultsStatsClass();
            string json = Newtonsoft.Json.JsonConvert.SerializeObject(deserializedObjSummaryResults);
            System.Diagnostics.Debug.WriteLine(json);
            foreach (KeyValuePair<string, object> kvp in deserializedObjSummaryResults) // enumerating over it exposes the Properties and Values as a KeyValuePair
            {


                summaryValues.Add(kvp.Key.ToString(), kvp.Value.ToString());
                System.Diagnostics.Debug.WriteLine("{0} = {1}", kvp.Key, kvp.Value);
            }


            string json2 = JsonConvert.SerializeObject(summaryValues);
            // cast to an IDictionary<string, object>
            IDictionary<string, object> expDict = deserializedObjSummaryResults;

            string directory = Directory.GetCurrentDirectory();
            var setting = new OpenSettings();
            setting.AutoSave = false;
            var dateUtils = new DateUtils();
            StringUtils stringUtils = new StringUtils();
            ReportUtils ReportUtils = new ReportUtils();
            string fileName = "FEV" + "_" + DateTime.Now.ToString("MM-dd-yyyy") + "_" + DateTime.Now.ToString("HHmmss");
            string tempFileName = directory + "\\wwwroot\\reports\\" + fileName + ".docx";
            string templateFileName = directory + "\\wwwroot\\template\\" + "fev1.docx";
            try
            {
                System.IO.File.Copy(templateFileName, tempFileName);
            }
            catch (Exception e) { throw (e); }

            ReportUtils.ReplaceImage(tempFileName, mapURL, "rId8");
            return Ok(myString);
        }
    }
}