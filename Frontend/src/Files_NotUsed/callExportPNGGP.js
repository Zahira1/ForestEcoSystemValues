
import * as geoprocessor from "@arcgis/core/rest/geoprocessor";
import validate from '../utils/validate';
import FeatureSet from "@arcgis/core/rest/support/FeatureSet";
import { CallStatsGP } from "../utils/callStatsGP";
export async function callExportPNGGP(featureSet)  {
  const FeatureCollection = {
    type: "FeatureCollection",
    features: [featureSet.features]
  };
  console.log("FeatureCollection", FeatureCollection);
  const nextWidget = "stats";
  var summaryReportResults;
    // this one works for the data, but it is missing the sum of per acres values,
    // const gpUrl = "https://tfsgis-dfe02.tfs.tamu.edu/arcgis/rest/services/ForestEcosystemValues/FEVGP_NEW2/GPServer/Script%201";

    const gpUrl = "https://gis2dev.tfs.tamu.edu/arcgis/rest/services/ForestEcosytemValue/WebMaptoPNG/GPServer/WebMaptoPNG";
    document.getElementById('loading-image').src = "assets/images/TreeCycle.gif"
    document.getElementById('loading-text').innerText = "Processing..."

    document.getElementById('loading-image').src = "assets/images/TreeCycle.gif"
    document.getElementById('loading-text').innerText = "Processing..."
    $('#loadingMainDiv').show();
    const gpParams = {
      polygonFeatureset: featureSet,
     };
   await geoprocessor.submitJob(gpUrl, gpParams)
        .then(async (jobInfo) => {
  //if i need to see the status
            // const options = {
            //   statusCallback: (jobInfo1) => {
            //     console.log(jobInfo1);
            //   }
            // };
         //   return jobInfo.waitForJobCompletion(options)
   return jobInfo.waitForJobCompletion().then(async (results) => {
                return results.fetchResultData("url").then((data) => {
                   if (jobInfo.jobStatus === "job-succeeded") {
                    if (data.value  == "The Area is too small")
                    {
                   alert('The boundary is too small. Please try again')
                    }
                    else
                    {
                     const dataValueFormatted = data.value.replace(/\\/g, "/");
                     console.log(dataValueFormatted)
                    CallStatsGP(featureSet, document, dataValueFormatted)
                    }
                 
                }
                validate();
                })
            });
       })
       .catch((error) => {
        alert( "The calculations failed. Please contact technical support")
        $('#loadingMainDiv').hide();
        document.getElementById('loading-image').removeAttribute('src', '');
        // document.querySelector(`[data-action-id=${nextWidget}]`).active = true;
        // document.querySelector(`[data-panel-id=${nextWidget}]`).hidden = true;
       const modal = document.querySelector('.tableDiv');
        modal.classList.add('hiddenTable');
        modal.classList.remove('unhiddenTable');
            console.log(error)
           
            //the first error is the error message from gp output parameter
            if (error.messages) {
              console.log("======================================")
              console.log("FROM THE SERVER")
              console.log("======================================")
                   

                    console.log(error.messages[2].description);
                    console.log(error.messages[3].description);
                
            } else {
              console.log(error);
              console.log("ERROR : Failed to run geoprocessing task")
            }
            $('#loadingMainDiv').hide();
            document.getElementById('loading-image').removeAttribute('src', '');
        });


}

