import Swal from 'sweetalert2'
import { showSpinner, hideSpinner } from './showHideSpinner';
import { resetToolsPanel } from './setResetToolsPanel';
import * as print from "@arcgis/core/rest/print.js";
import PrintParameters from "@arcgis/core/rest/support/PrintParameters.js";
export function generateReport(isMobile, basemapGallery, event, countiesLayer, BoundariesWithValuesLayer, sketchLayer, view, map, document)  {
    
  // if map is not showing all Texas change see below on how to change view zoom:
   
  var activebasemap = map.basemap;
  sessionStorage.removeItem('ReportPNGMap');
  function resetMap()
  {
    setTimeout(() => {
      basemapGallery.activeBasemap = activebasemap;
      map.basemap = activebasemap
    }, 3000);
   
  }
  var printServiceUrl = "https://gis2dev.tfs.tamu.edu/arcgis/rest/services/ForestEcosytemValue/WebMaptoPNG/GPServer/WebMaptoPNG";
  const params = new PrintParameters({
    view: view
  });
  

  const setBasemap = (basemap) => {
    return new Promise((resolve, reject) => {
      basemapGallery.activeBasemap = basemap;
      map.basemap = basemap
      resolve();
    });
  };
  
  function callErrorMessage(error) {
    Swal.fire({
      allowOutsideClick: false,
      html: "<span style='padding-top: 12px'>An error occurred:</span><p>'" + error.message + "'</p> <p> Contact technical support at iwilson@tfs.tamu.edu</p>"
    });
    resetToolsPanel(document, isMobile);
    hideSpinner(document);
  }
  
  var objJSON = sessionStorage.getItem('StatsObject');
  if (objJSON != null || sketchLayer.graphics.length > 0) {
    view.center = [-100.15, 31.0686];
    // if map is not showing all Texas change:
    view.zoom = 3;
  
    showSpinner(document, "TreeCycle");
  
    // Call the executePrint function
    executePrint(printServiceUrl, params);
  
    async function executePrint(printServiceUrl, params) {
      try {
        await setBasemap("satellite"); // Set the basemap before executing the print service
        const result = await print.execute(printServiceUrl, params);
        printResult(result);
        console.log('map print for report:',result);
      } catch (error) {
        printError(error);
      }
    }
  
    function printResult(result) {
    //  console.log('map print for report:');
    //  console.log(result.url);
      sessionStorage.setItem('ReportPNGMap', result);
      var _mapurl = result;
      const body = JSON.stringify({
        mapURL: _mapurl,
        stats: objJSON,
      });
     // console.log(objJSON)
   //const url = "https://texasforestinfo.tamu.edu/ForestEcosystemValues/FEVReport/FEVReport/CreatePDFReport";
    const url = 'https://localhost:7078/FEVReport/CreatePDFReport';
    //  const url = 'https://txfidev.tfs.tamu.edu/ForestEcosystemValuesBackend/FEVReport/FEVReport/CreatePDFReport';
      fetch(url, {
          method: 'POST',
          body: body,
          headers: {
            'Content-Type': 'application/json'
          }
        })
        .then(response => response.json())
        .then(data => {
          download(data.fileName);
        })
        .catch(error => {
          console.error(error);
          callErrorMessage(error);
        });
       resetMap()
    }
  
    function download(pdfUrl) {
      Swal.fire({
        cancelButtonText: "Close",
        showCancelButton: true,
        allowOutsideClick: false,
        confirmButtonText: 'Open',
        html: "<p style='padding-top: 12px'> The PDF report for the selected area has been generated</p>"
      }).then((result) => {
        if (result.isConfirmed) {
          window.open(pdfUrl, "_blank");
        }
      });
  
      resetToolsPanel(document, isMobile);
      hideSpinner(document);
      view.extent = sketchLayer.graphics.items[0].geometry.extent.expand(1.3);
    }
  } else {
    Swal.fire({
      allowOutsideClick: false,
      html: "<span style='padding-top: 12px'>Make sure a valid boundary is displayed on the map before generating a report</p>"
    });
    resetToolsPanel(document, isMobile);
    hideSpinner(document);
  }
  
  function printError(error) {
    console.log(error.message);
     resetMap()
    callErrorMessage(error);
  }
            
              }