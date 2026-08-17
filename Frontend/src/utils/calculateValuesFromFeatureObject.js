import showTable from './showTable';
import { hideSpinner, showSpinner } from './showHideSpinner';
import { excludedKeysR, excludedKeysU } from './statsVariables';
export default function calculateValuesFromFeatureObject(functionOrigin, featureObject, response, aoiNameVar) {
  let totalAcres = 0;
  var reportObjectFromquery = {};
  var totalValuePerAcre = 0;
  var totalValueDollars = 0;
  var totalValueDollarsFormatted = "";
  var ruralValueDollars = 0;
  var urbanValueDollars = 0;
  var urbanTotalValue = "0";
  var ruralTotalValue = "0";
  var urbanTotalValueString = "0";
  var ruralTotalValueString = "0";
  var valueBackToNumberUrban = 0;
  var valueBackToNumberSumUrban = 0;
  var valueBackToNumberRural = 0;
  var valueBackToNumberSumRural = 0;
  var result = {};
  const uAcres = featureObject["uAcres"];
  const rAcres = featureObject["rAcres"];
  const keys = Object.keys(featureObject);
  reportObjectFromquery["RuralDollTotal"] = "0"
  reportObjectFromquery["UrbanDollTotal"] = "0"

  function formatAndAssignValue(value, suffix) {
    const formattedValue = formatNumberWithCommas(value, suffix);
    return formattedValue;
  }
  // console.log(featureObject)
  for (const key of keys) {
  
  // console.log(keys)
    // console.log("key in beggining", key)
    const tableColumClass = "." + key;
    // If the key starts with "u" and is not included in the excludedKeysU array, it calculates an objectPerAcreValue
    if (key.startsWith("u") && !excludedKeysU.includes(key)) {
      // console.log("Processing urban key:", key);
      if (uAcres != 0) {
        var objectPerAcreValue = (featureObject[key]) / uAcres;
      }
      else {
        var objectPerAcreValue = 0;
      }
      totalValuePerAcre += objectPerAcreValue;
      // totalValueDollars += featureObject[key];
      //It combines a substring of the key value (from index 1 to 4) with the string "_urbanPerAcr". 
      reportObjectFromquery[`${key.substring(1, 5)}_urbanPerAcr`] = formatAndAssignValue(objectPerAcreValue, '_urbanPerAcr');
      reportObjectFromquery[`${key.substring(1, 5)}_urbanDollars`] = formatAndAssignValue(featureObject[key], '_urbanDollars');
      urbanValueDollars += featureObject[key];
    }
    // If the key starts with "r" and is not included in the excludedKeysR array, it 
    // calculates an objectPerAcreValue based on the corresponding value in featureObject and the rAcres
    if (key.startsWith("r") && !excludedKeysR.includes(key)) {
      // console.log("Processing rural key:", key);
      if (rAcres != 0) {
        var objectPerAcreValue = (featureObject[key]) / rAcres;
      }
      else {
        var objectPerAcreValue = 0
      }
      totalValuePerAcre += objectPerAcreValue;
      // totalValueDollars += featureObject[key];
      reportObjectFromquery[`${key.substring(1, 5)}_ruralPerAcr`] = formatAndAssignValue(objectPerAcreValue, '_ruralPerAcr');
      reportObjectFromquery[`${key.substring(1, 5)}_ruralDollars`] = formatAndAssignValue(featureObject[key], '_ruralDollars');
      ruralValueDollars += featureObject[key];
    }
    const eachtableColumn = document.querySelector(tableColumClass);
    if (eachtableColumn != null) {
      var value;
      if (["uAcres", "rAcres", "rForestAcres", "uCanopyAcres"].includes(key)) {
  // Add uAcres to totalAcres if key is "uAcres"
        if (key === "uAcres" && featureObject[key] != null) {
          totalAcres += featureObject[key];
        }
        // Add rAcres to totalAcres if key is "rAcres"
        if (key === "rAcres" && featureObject[key] != null) {
          totalAcres += featureObject[key];
        }
        if (key === "uCanopyAcres" && featureObject[key] != null) {
          var uCanopyAcresTotal =   (typeof featureObject[key] != "string") ? formatAndAssignValue(featureObject[key], key) : featureObject[key];
          document.querySelector(".uTotalCanopyAcres").innerText = uCanopyAcresTotal
        }
        if (key === "rForestAcres" && featureObject[key] != null) {
          var rForestAcresTotal =  (typeof featureObject[key] != "string") ? formatAndAssignValue(featureObject[key], key) : featureObject[key];
          document.querySelector(".rTotalForestAcres").innerText = rForestAcresTotal
        }
        value = (typeof featureObject[key] != "string") ? formatAndAssignValue(featureObject[key], key) : featureObject[key];
      } 
      //AOI, uWatershed, rWatershed, uBiodiversity, rBiodiversity, rWatershed, rTotal, uClimate,
      // uEconomic, rClimate, uCultural, rCultural,  uHumanHealth
      else {
        // console.log("key in else", key)
        value = (typeof featureObject[key] != "string") ? Number(featureObject[key]).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : featureObject[key];
      }
      eachtableColumn.innerText = value;
    }
    const dupAOIUrban = document.querySelector(".AOIUrban");
    const AOITotal = document.querySelector(".AOITotal");
    if (aoiNameVar != "Drawn Boundary" && aoiNameVar != "Uploaded Shapefile Area") {
      // the value for the selected area in rural is coming directly from the 
      // gpservice and applied at  eachtableColumn.innerText = value;
      if (dupAOIUrban != "" || dupAOIUrban != null  || AOITotal != "" || AOITotal != null) {
        dupAOIUrban.innerText = response.features[0].attributes.AOI;
        AOITotal.innerText = response.features[0].attributes.AOI;
      }
      if (key === "rCulturalWTP") {
        document.querySelector(".rCultural").innerText = response.features[0].attributes.rCulturalWTP.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }
      if (key === "uCulturalWTP") {
        document.querySelector(".uCultural").innerText = response.features[0].attributes.uCulturalWTP.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }
    }
  };
  // function processValueByType(type, number, reportObject, totalValueDollars) {
  //   // Format the number
  //   let value = Number(number).toFixed(0);
  //   value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  //   let valueBackToNumber = Number(value.replace(/,/g, ''));
  //   totalValueDollars += valueBackToNumber;
  //   let totalValue = Number(valueBackToNumber).toFixed(0);
  //   let totalValueString = totalValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  //   if (type === "urban") {
  //     reportObject["UrbanDollTotal"] = totalValueString;
  //   } else if (type === "rural") {
  //     reportObject["RuralDollTotal"] = totalValueString;
  //   }

  //   return totalValueDollars;
  // }
  // After the loop, you can use totalAcres
//console.log("//Total Acres (rAcres + uAcres):", totalAcres);
document.querySelector(".totalAcres").innerText = formatNumberWithCommas(totalAcres, "totalAcres")
  function formatNumberWithCommas(number, measureName) {
    var numberWithDecimals;
    if (number != 0) {
      if (measureName == "totalAcres" || measureName == "uAcres" || measureName == "rAcres" || measureName == "uCanopyAcres" || measureName == "rForestAcres") {
        let numberWithDecimals;
        if (number >= 10000) {
          numberWithDecimals = number.toLocaleString();
        }
        else if (number < 10000) {
          numberWithDecimals = Number(number.toFixed(1)); // 1 decimal place for precision
          numberWithDecimals = numberWithDecimals.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); // Add commas
        }
        return numberWithDecimals;
      }
      else {
        if (measureName.includes("PerAcr")) {
          // numberWithDecimals = Number(number.toFixed(1))            
          value = Number(number).toFixed(1);
          value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }
        else {
          if (measureName.includes("urban")) {
            // this is so that the total matches with the total of adding the individual numbers
            // format the number, to format it becomes a string
            //convert to 1 decimal string
            value = Number(number).toFixed(0);
            // add commas to string if needed
            value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            // get this value and convert to number again so I can add to it
            valueBackToNumberUrban = Number(value.replace(/,/g, ''));
            // add the value the number to create total
            valueBackToNumberSumUrban += valueBackToNumberUrban
            // this is to add to the rural to the main total of report
            totalValueDollars += valueBackToNumberUrban
            totalValueDollarsFormatted = totalValueDollars.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            // then format it again
            urbanTotalValue = Number(valueBackToNumberSumUrban).toFixed(0);
            urbanTotalValueString = urbanTotalValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            reportObjectFromquery["UrbanDollTotal"] = urbanTotalValueString
          }
          if (measureName.includes("rural")) {
            // format the number, to format it becomes a string
            value = Number(number).toFixed(0);
            value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            // get this value and convert to number again so I can add to it
            valueBackToNumberRural = Number(value.replace(/,/g, ''));
            // add the value the number to create total
            valueBackToNumberSumRural += valueBackToNumberRural
            // this is to add to the urban to the main total of report
            totalValueDollars += valueBackToNumberRural
            totalValueDollarsFormatted = totalValueDollars.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            // then format it again
            ruralTotalValue = Number(valueBackToNumberSumRural).toFixed(0);
            ruralTotalValueString = ruralTotalValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            reportObjectFromquery["RuralDollTotal"] = ruralTotalValueString
          }
        }
        numberWithDecimals = value
      }
      var formattedNumber = numberWithDecimals
      return formattedNumber;
    } else {
      return "0";
    }
  }
  reportObjectFromquery["SumPerAcres"] = formatAndAssignValue(totalValuePerAcre, "SumPerAcres");
  reportObjectFromquery["SumDollars"] = totalValueDollarsFormatted;
  document.querySelector(".SumDollars").innerText = totalValueDollarsFormatted;
  // check if this value equal to rTotal
  // reportObjectFromquery["RuralDollTotal"] =  formatAndAssignValue(ruralValueDollars, "RuralDollTotal");
  // check if this value equal to uUrbanTotal
  // reportObjectFromquery["UrbanDollTotal"] =  formatAndAssignValue(urbanValueDollars, "UrbanDollTotal");
  // this comes from the GP service so the name is different for these 3 properties
  reportObjectFromquery["aoiRuralForestAcres"] = formatAndAssignValue(featureObject["rForestAcres"], "rForestAcres");
  reportObjectFromquery["aoiUrbanForestAcres"] = formatAndAssignValue(featureObject["uCanopyAcres"], "uCanopyAcres");
  reportObjectFromquery["aoiForestTotalAcres"] = formatAndAssignValue((featureObject["rForestAcres"] + featureObject["uCanopyAcres"]), "totalForestAcres");
  reportObjectFromquery["AOI"] = aoiNameVar;
  document.querySelector(".uCanopyAcres").innerText = reportObjectFromquery["aoiUrbanForestAcres"];
  document.querySelector(".rForestAcres").innerText = reportObjectFromquery["aoiRuralForestAcres"];
  for (var key in reportObjectFromquery) {
    if (key.endsWith("_urbanPerAcr") || key.endsWith("_ruralPerAcr")) {
      addTotalValues("_urbanPerAcr", "_ruralPerAcr", "_totalPerAcres")
    }
    if (key.endsWith("_urbanDollars") || key.endsWith("_ruralDollars")) {
      addTotalValues("_urbanDollars", "_ruralDollars", "_totalDollars")
    }
  }
  function addTotalValues(urbanValue, ruralValue, totalKey) {
    if (key.endsWith(urbanValue) || key.endsWith(ruralValue)) {
      // it will keep only the first 4 letters
      var baseKey = key.replace(/_[^_]+$/, ""); // Extract the base key (e.g., "Cult")
      var totalKey = baseKey + totalKey;
      // initialize thes property totalKey in the result object to 0 if it doesn't already exist
      if (!result[totalKey]) {
        result[totalKey] = 0
      }
      // result[totalKey] += ...: Adds the obtained number to the existing value of 
      //  parseFloat(...): Converts the modified string value to a floating-point number.
      if (totalKey.includes("Econ") || totalKey.includes("Huma")) {
        result["Econ_ruralDollars"] = "--"
        result["Huma_ruralDollars"] = "--"
        result["Econ_ruralPerAcr"] = "--"
        result["Huma_ruralPerAcr"] = "--"
        result[totalKey] = parseFloat(reportObjectFromquery[key].replace(/,/g, ""));
      }
      else {
        result[totalKey] += parseFloat(reportObjectFromquery[key].replace(/,/g, ""));
      }
    }
  }
  // Convert the values to strings with 1 decimal and commas
  var newresult = {};
  for (var key in result) {
    if (key.includes("DollTotal") || key.includes("Dollars")) {
      newresult[key] = result[key].toLocaleString();
      const eachTotalTableColumn = document.querySelector("." + key);
      if (eachTotalTableColumn != null) {

        eachTotalTableColumn.innerText = newresult[key]
      }
    } else if (!key.includes("DollTotal") || !key.includes("Dollars")) {
      newresult[key] = result[key].toLocaleString(undefined, { minimumFractionDigits: 1 });
    }
  }
  document.querySelector(".uTotal").innerText = reportObjectFromquery["UrbanDollTotal"];
  document.querySelector(".rTotal").innerText = reportObjectFromquery["RuralDollTotal"];
  var mergedObj = { ...newresult, ...reportObjectFromquery };
  var existingJSON = {
    "summaryReportResults": mergedObj
  };
  selectDeselectTableTabClass(reportObjectFromquery["UrbanDollTotal"], reportObjectFromquery["RuralDollTotal"])
  function selectDeselectTableTabClass(UrbanDollTotal, RuralDollTotal) {
    const tabs = document.querySelectorAll('.tabtitle')
    const tabsArray = Array.from(tabs);
    tabsArray.forEach((tab, index) => {
      //urban tab 
      if (index === 0) {
        if (UrbanDollTotal === "0") {
          addRemoveClass(tab, "selected", "notselected")
        } else {
          addRemoveClass(tab, "notselected", "selected")
          document.getElementById("urbanTab").click()
        }
      }
      //rural tab
      if (index === 1) {
        if (RuralDollTotal === "0") {
          addRemoveClass(tab, "selected", "notselected")
        }
        if ((RuralDollTotal == "0" && UrbanDollTotal == "0") || (RuralDollTotal != "0" && UrbanDollTotal == "0")) {
          addRemoveClass(tab, "notselected", "selected")
          document.getElementById("ruralTab").click()
        }
      }
    });
  }
  function addRemoveClass(tab, removeClass, addClass) {
    tab.classList.remove(removeClass);
    tab.classList.add(addClass);
  }
  //for report:
  var finalJSON = JSON.stringify(existingJSON);
//console.log(finalJSON)
  sessionStorage.setItem('StatsObject', finalJSON);
  hideSpinner(document);
  // tableExpand.expand();
  //  showTable(tableExpand);
}