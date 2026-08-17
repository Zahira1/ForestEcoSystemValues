namespace FEV_Report.Models
{
    public class SummaryReportResults
    {

        public string? Biodiversity_ruralPerAcresValue { get; set; }
        public string? Biodiversity_ruralThousandDollarsPerYear { get; set; }
        public string? Biodiversity_totalPerAcresValue { get; set; }
        public string? Biodiversity_totalThousandDollarsPerYear { get; set; }
        public string? Biodiversity_urbanPerAcresValue { get; set; }
        public string? Biodiversity_urbanThousandDollarsPerYear { get; set; }
        public string? Climate_ruralPerAcresValue { get; set; }
        public string? Climate_ruralThousandDollarsPerYear { get; set; }
        public string? Climate_totalPerAcresValue { get; set; }
        public string? Climate_totalThousandDollarsPerYear { get; set; }
        public string? Climate_urbanPerAcresValue { get; set; }
        public string? Climate_urbanThousandDollarsPerYear { get; set; }
        public string? Cultural_ruralPerAcresValue { get; set; }
        public string? Cultural_ruralThousandDollarsPerYear { get; set; }
        public string? Cultural_totalPerAcresValue { get; set; }
        public string? Cultural_totalThousandDollarsPerYear { get; set; }
        public string? Cultural_urbanPerAcresValue { get; set; }
        public string? Cultural_urbanThousandDollarsPerYear { get; set; }
        public string? Economic_ruralThousandDollarsPerYear { get; set; }
        public string? Economic_totalPerAcresValue { get; set; }
        public string? Economic_totalThousandDollarsPerYear { get; set; }
        public string? Economic_urbanPerAcresValue { get; set; }
        public string? Economic_urbanThousandDollarsPerYear { get; set; }
        public string? HumanHealth_totalPerAcresValue { get; set; }
        public string? HumanHealth_totalThousandDollarsPerYear { get; set; }
        public string? HumanHealth_urbanPerAcresValue { get; set; }
        public string? HumanHealth_urbanThousandDollarsPerYear { get; set; }
        public string? RuralThousandTotalValues { get; set; }
        public string? SumTotalThousandDollarsPerYear { get; set; }
        public string? UrbanThousandTotalValues { get; set; }
        public string? Watershed_ruralPerAcresValue { get; set; }
        public string? Watershed_ruralThousandDollarsPerYear { get; set; }
        public string? Watershed_totalPerAcresValue { get; set; }
        public string? Watershed_totalThousandDollarsPerYear { get; set; }
        public string? Watershed_urbanPerAcresValue { get; set; }
        public string? Watershed_urbanThousandDollarsPerYear { get; set; }
        public string? aoiForestTotalAcres { get; set; }
        public string? aoiRuralForestAcres { get; set; }
        public string? aoiUrbanForestAcres { get; set; }
    }

    public class RootObject
    {
     
        public SummaryReportResults? summaryReportResults { get; set; }
    }
    public class toolParams
    {
        public string? mapURL { get; set; }
       
    }
}
