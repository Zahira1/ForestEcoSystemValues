
import * as geoprocessor from "@arcgis/core/rest/geoprocessor";
import showTable from './showTable';
import {  hideSpinner } from './showHideSpinner';
import Swal from 'sweetalert2';
import { resetToolsPanel } from "./setResetToolsPanel";
import  calculateValuesFromFeatureObject from './calculateValuesFromFeatureObject';

export async function CallStatsGP(featureLayer, isMobile, sketchViewModel, featureSet, document, eventName,   view, originalExtent, sketchLayer)  {
  sessionStorage.removeItem('StatsObject');
  var isTooSmallMessage = ""
    // const gpUrl = "https://tfsgis-dfe02.tfs.tamu.edu/arcgis/rest/services/ForestEcosystemValues/FEVStatsTEST17/GPServer/FEVStats";
    const gpUrl = "https://gis2dev.tfs.tamu.edu/arcgis/rest/services/ForestEcosytemValue/CalculateStat/GPServer/CalculateStat";
    const gpParams = {
      polygonFeatureset: featureSet,
     };
   await geoprocessor.submitJob(gpUrl, gpParams)
        .then(async (jobInfo) => {
   return jobInfo.waitForJobCompletion().then(async (results) => {
                return results.fetchResultData("Output_JSON").then((data) => {
                  featureLayer.source = [];
                  // view.extent = originalExtent;
                   if (jobInfo.jobStatus === "job-succeeded") {
                    isTooSmallMessage = data.value
                    if (data.value  == "The Area is too small" || data.value == "")
                    {
                      document.getElementById('polygon-geometry-button').classList.remove("greenbutton");
                        sketchViewModel.cancel()
                   Swal.fire({
                     html: "<span style='padding-top: 12px'>The boundary is too small.</span> <p>Please try again</p>"
                     });
                     resetToolsPanel(document, isMobile);
                   showTable(tableExpand);
                   hideSpinner(document)
                    }
                    else
                    {

                      const data1 = JSON.parse(data.value)
                      const dataparsed = JSON.parse(data1)
                    //  console.log(dataparsed)
                      const featureObject = dataparsed.summaryReportResults

                      calculateValuesFromFeatureObject("GPService", featureObject, data, eventName)
                    if(eventName == "Uploaded Shapefile Area" || eventName == "Drawn Boundary")
                    {
                      const elementsToUpdate = document.querySelectorAll(".AOIUrban, .AOI, .AOITotal");
                      elementsToUpdate.forEach(element => {
                        element.innerText = eventName;
                      });
                  }
                    }
                }
                // showTable(tableExpand);
                ResetButtons()
                  resetToolsPanel(document, isMobile); 
                   hideSpinner(document)
                })
            });
       })
       .catch((error) => {
        resetToolsPanel(document, isMobile);
        ResetButtons()
            //the first error is the error message from gp output parameter
            if (error.messages) {
                    hideSpinner(document)
                    if(error.messages[2].description.includes('Invalid extent'))
                    {
                      var htmlString = "<span style='padding-top: 12px'>The boundary is not in Texas.</span> <p>Please try again</p>";
                      hideSpinner(document)
                    }
                    else
                    {
               //       console.log(error.messages[2].description)
                      var htmlString = "<span style='padding-top: 12px; font-weight: bold'>An error occurred</span></br> <p> Make sure the boundary is in Texas and the boundary is not extremely large or small.</p>";
                      hideSpinner(document)
                    }
                    // hideSpinner(document)
                    sketchLayer.removeAll();
                    Swal.fire({
                      html: htmlString
                      });
                 
            } else {

              {
                 if (isTooSmallMessage ==  "The Area is too small" || isTooSmallMessage == "")
                 {
                  var htmlString =  "<span style='padding-top: 12px'>The boundary is too small.</span> <p>Please try again</p>"
                
                 }
                 else{
                  var htmlString =  "<span style='padding-top: 12px'>ERROR : Failed to run geoprocessing task</span><p>'" + error + "'</p> <p> Please contact technical support</p>"
                
                }
            
              }
              hideSpinner(document)
              Swal.fire({
                html: htmlString
                });
              hideSpinner(document)
            }
        });
        function ResetButtons()
        {
          if(eventName == "Uploaded Shapefile Area" || eventName == "Drawn Boundary")
          {
            if(isMobile)
            {
              document.getElementById('generateReportSubdiv').style.paddingTop = "1px";
              document.getElementById('generateReportSubdiv').style.display =  "grid"
            }
            else
            {
              document.getElementById('generateReportSubdiv').style.paddingTop = "5px";
          document.getElementById('generateReportSubdiv').style.display =  "block"
            }
          document.getElementById('polygon-geometry-button').classList.remove("greenbutton");
          }
        }
}

