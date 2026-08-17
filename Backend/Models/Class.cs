using System;
using System.Collections.Generic;
using System.Globalization;
using Newtonsoft.Json;
using Newtonsoft.Json.Converters;

namespace Report { 
// generated using this cool tool called app.quicktype.io
    public partial class ReportData
{
   [JsonProperty("summaryReportResults")]
    public SummaryReportResultsClass? SummaryReportResults { get; set; }


   public List<SummaryReportResultsStatsClass> SummaryReportStatsResults { get; set; }
        [JsonProperty("summaryResults")]
    public SummaryResultClass[]? SummaryResults { get; set; }
}
    public partial class SummaryReportResultsJsonObjectStatsClass
    {
        public SummaryReportResultsStatsClass? SummaryReportResults { get; set; }
    }
    public partial class SummaryReportResultsClass
    {
        public object this[string propertyName]
        {
            get { return this.GetType().GetProperty(propertyName).GetValue(this, null); }
            set { this.GetType().GetProperty(propertyName).SetValue(this, value, null); }
        }

        [JsonProperty("Biodiversity_ruralPerAcresValue")]
        public string? BiodiversityRuralPerAcresValue { get; set; }

        [JsonProperty("Biodiversity_ruralThousandDollarsPerYear")]
        public string? BiodiversityRuralThousandDollarsPerYear { get; set; }

        [JsonProperty("Biodiversity_totalPerAcresValue")]
        public string? BiodiversityTotalPerAcresValue { get; set; }

        [JsonProperty("Biodiversity_totalThousandDollarsPerYear")]
        public string? BiodiversityTotalThousandDollarsPerYear { get; set; }

        [JsonProperty("Biodiversity_urbanPerAcresValue")]
        [JsonConverter(typeof(ParseStringConverter))]
        public long BiodiversityUrbanPerAcresValue { get; set; }

        [JsonProperty("Biodiversity_urbanThousandDollarsPerYear")]
        [JsonConverter(typeof(ParseStringConverter))]
        public long BiodiversityUrbanThousandDollarsPerYear { get; set; }

        [JsonProperty("Climate_ruralPerAcresValue")]
        public string? ClimateRuralPerAcresValue { get; set; }

        [JsonProperty("Climate_ruralThousandDollarsPerYear")]
        public string? ClimateRuralThousandDollarsPerYear { get; set; }

        [JsonProperty("Climate_totalPerAcresValue")]
        public string? ClimateTotalPerAcresValue { get; set; }

        [JsonProperty("Climate_totalThousandDollarsPerYear")]
        public string? ClimateTotalThousandDollarsPerYear { get; set; }

        [JsonProperty("Climate_urbanPerAcresValue")]
        public string? ClimateUrbanPerAcresValue { get; set; }

        [JsonProperty("Climate_urbanThousandDollarsPerYear")]
        public string? ClimateUrbanThousandDollarsPerYear { get; set; }

        [JsonProperty("Cultural_ruralPerAcresValue")]
        public string? CulturalRuralPerAcresValue { get; set; }

        [JsonProperty("Cultural_ruralThousandDollarsPerYear")]
        public string? CulturalRuralThousandDollarsPerYear { get; set; }

        [JsonProperty("Cultural_totalPerAcresValue")]
        public string? CulturalTotalPerAcresValue { get; set; }

        [JsonProperty("Cultural_totalThousandDollarsPerYear")]
        public string? CulturalTotalThousandDollarsPerYear { get; set; }

        [JsonProperty("Cultural_urbanPerAcresValue")]
        public string? CulturalUrbanPerAcresValue { get; set; }

        [JsonProperty("Cultural_urbanThousandDollarsPerYear")]
        public string? CulturalUrbanThousandDollarsPerYear { get; set; }

        [JsonProperty("Economic_ruralThousandDollarsPerYear")]
        public string? EconomicRuralThousandDollarsPerYear { get; set; }

        [JsonProperty("Economic_totalPerAcresValue")]
        public string? EconomicTotalPerAcresValue { get; set; }

        [JsonProperty("Economic_totalThousandDollarsPerYear")]
        public string? EconomicTotalThousandDollarsPerYear { get; set; }

        [JsonProperty("Economic_urbanPerAcresValue")]
        public string? EconomicUrbanPerAcresValue { get; set; }

        [JsonProperty("Economic_urbanThousandDollarsPerYear")]
        public string? EconomicUrbanThousandDollarsPerYear { get; set; }

        [JsonProperty("HumanHealth_totalPerAcresValue")]
        public string? HumanHealthTotalPerAcresValue { get; set; }

        [JsonProperty("HumanHealth_totalThousandDollarsPerYear")]
        public string? HumanHealthTotalThousandDollarsPerYear { get; set; }

        [JsonProperty("HumanHealth_urbanPerAcresValue")]
        public string? HumanHealthUrbanPerAcresValue { get; set; }

        [JsonProperty("HumanHealth_urbanThousandDollarsPerYear")]
        public string? HumanHealthUrbanThousandDollarsPerYear { get; set; }

        [JsonProperty("RuralThousandTotalValues")]
        public string? RuralThousandTotalValues { get; set; }

        [JsonProperty("SumTotalThousandDollarsPerYear")]
        public string? SumTotalThousandDollarsPerYear { get; set; }

        [JsonProperty("UrbanThousandTotalValues")]
        public string? UrbanThousandTotalValues { get; set; }

        [JsonProperty("Watershed_ruralPerAcresValue")]
        public string? WatershedRuralPerAcresValue { get; set; }

        [JsonProperty("Watershed_ruralThousandDollarsPerYear")]
        public string? WatershedRuralThousandDollarsPerYear { get; set; }

        [JsonProperty("Watershed_totalPerAcresValue")]
        public string? WatershedTotalPerAcresValue { get; set; }

        [JsonProperty("Watershed_totalThousandDollarsPerYear")]
        public string? WatershedTotalThousandDollarsPerYear { get; set; }

        [JsonProperty("Watershed_urbanPerAcresValue")]
        public string? WatershedUrbanPerAcresValue { get; set; }

        [JsonProperty("Watershed_urbanThousandDollarsPerYear")]
        public string? WatershedUrbanThousandDollarsPerYear { get; set; }

        [JsonProperty("aoiForestTotalAcres")]
        public string? AoiForestTotalAcres { get; set; }

        [JsonProperty("aoiRuralForestAcres")]
        public string? AoiRuralForestAcres { get; set; }

        [JsonProperty("aoiUrbanForestAcres")]
        public string? AoiUrbanForestAcres { get; set; }
    }

    public partial class SummaryReportResultsStatsClass
    {
        public string Biodiversity_ruralPerAcresValue { get; set; }
        public string Biodiversity_ruralThousandDollarsPerYear { get; set; }
        public string Biodiversity_totalPerAcresValue { get; set; }
        public string Biodiversity_totalThousandDollarsPerYear { get; set; }
        public string Biodiversity_urbanPerAcresValue { get; set; }
        public string Biodiversity_urbanThousandDollarsPerYear { get; set; }
        public string Climate_ruralPerAcresValue { get; set; }
        public string Climate_ruralThousandDollarsPerYear { get; set; }
        public string Climate_totalPerAcresValue { get; set; }
        public string Climate_totalThousandDollarsPerYear { get; set; }
        public string Climate_urbanPerAcresValue { get; set; }
        public string Climate_urbanThousandDollarsPerYear { get; set; }
        public string Cultural_ruralPerAcresValue { get; set; }
        public string Cultural_ruralThousandDollarsPerYear { get; set; }
        public string Cultural_totalPerAcresValue { get; set; }
        public string Cultural_totalThousandDollarsPerYear { get; set; }
        public string Cultural_urbanPerAcresValue { get; set; }
        public string Cultural_urbanThousandDollarsPerYear { get; set; }
        public string Economic_ruralThousandDollarsPerYear { get; set; }
        public string Economic_totalPerAcresValue { get; set; }
        public string Economic_totalThousandDollarsPerYear { get; set; }
        public string Economic_urbanPerAcresValue { get; set; }
        public string Economic_urbanThousandDollarsPerYear { get; set; }
        public string HumanHealth_totalPerAcresValue { get; set; }
        public string HumanHealth_totalThousandDollarsPerYear { get; set; }
        public string HumanHealth_urbanPerAcresValue { get; set; }
        public string HumanHealth_urbanThousandDollarsPerYear { get; set; }
        public string RuralThousandTotalValues { get; set; }
        public string SumTotalThousandDollarsPerYear { get; set; }
        public string UrbanThousandTotalValues { get; set; }
        public string Watershed_ruralPerAcresValue { get; set; }
        public string Watershed_ruralThousandDollarsPerYear { get; set; }
        public string Watershed_totalPerAcresValue { get; set; }
        public string Watershed_totalThousandDollarsPerYear { get; set; }
        public string Watershed_urbanPerAcresValue { get; set; }
        public string Watershed_urbanThousandDollarsPerYear { get; set; }
        public string aoiForestTotalAcres { get; set; }
        public string aoiRuralForestAcres { get; set; }
        public string aoiUrbanForestAcres { get; set; }
    }


    public partial class SummaryResultClass
    {
        [JsonProperty("RuralThousandTotalValues")]
        public string? RuralThousandTotalValues { get; set; }

        [JsonProperty("UrbanThousandTotalValues")]
        public string? UrbanThousandTotalValues { get; set; }

        [JsonProperty("aoiRuralForestAcres")]
        public double AoiRuralForestAcres { get; set; }

        [JsonProperty("aoiTotalForestAcres")]
        public double AoiTotalForestAcres { get; set; }

        [JsonProperty("aoiUrbanForestAcres")]
        public double AoiUrbanForestAcres { get; set; }

        [JsonProperty("rAcres")]
        public double RAcres { get; set; }

        [JsonProperty("rBiodiversity")]
        public double RBiodiversity { get; set; }

        [JsonProperty("rClimate")]
        public double RClimate { get; set; }

        [JsonProperty("rCultural")]
        public double RCultural { get; set; }

        [JsonProperty("rTotal")]
        public double RTotal { get; set; }

        [JsonProperty("rWatershed")]
        public double RWatershed { get; set; }

        [JsonProperty("totalAcres")]
        public double TotalAcres { get; set; }

        [JsonProperty("uAcres")]
        public double UAcres { get; set; }

        [JsonProperty("uBiodiversity")]
        public long UBiodiversity { get; set; }

        [JsonProperty("uClimate")]
        public double UClimate { get; set; }

        [JsonProperty("uCultural")]
        public double UCultural { get; set; }

        [JsonProperty("uEconomic")]
        public double UEconomic { get; set; }

        [JsonProperty("uHumanHealth")]
        public double UHumanHealth { get; set; }

        [JsonProperty("uTotal")]
        public double UTotal { get; set; }

        [JsonProperty("uWatershed")]
        public double UWatershed { get; set; }
    }

        public partial class ReportData
{
        //ReportData is the class above that have an object and an array
    public static ReportData FromJson(string json) => JsonConvert.DeserializeObject<ReportData>(json, Report.Converter.Settings);
}

public static class Serialize
{
    public static string ToJson(this ReportData self) => JsonConvert.SerializeObject(self, Report.Converter.Settings);
}

internal static class Converter
{
    public static readonly JsonSerializerSettings Settings = new JsonSerializerSettings
    {
        MetadataPropertyHandling = MetadataPropertyHandling.Ignore,
        DateParseHandling = DateParseHandling.None,
        Converters =
            {
                new IsoDateTimeConverter { DateTimeStyles = DateTimeStyles.AssumeUniversal }
            },
    };
}

internal class ParseStringConverter : JsonConverter
{
    public override bool CanConvert(Type t) => t == typeof(long) || t == typeof(long?);

    public override object ReadJson(JsonReader reader, Type t, object existingValue, JsonSerializer serializer)
    {
        if (reader.TokenType == JsonToken.Null) return null;
        var value = serializer.Deserialize<string>(reader);
        long l;
        if (Int64.TryParse(value, out l))
        {
            return l;
        }
        throw new Exception("Cannot unmarshal type long ");
    }

    public override void WriteJson(JsonWriter writer, object untypedValue, JsonSerializer serializer)
    {
        if (untypedValue == null)
        {
            serializer.Serialize(writer, null);
            return;
        }
        var value = (long)untypedValue;
        serializer.Serialize(writer, value.ToString());
        return;
    }

    public static readonly ParseStringConverter Singleton = new ParseStringConverter();
}
}