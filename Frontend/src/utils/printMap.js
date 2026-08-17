import * as print from "@arcgis/core/rest/print.js";
import PrintParameters from "@arcgis/core/rest/support/PrintParameters.js";
import getVisibleLayersforPrintMap from "./getVisibleLayersforPrintMap";
import { showSpinner, hideSpinner } from './showHideSpinner';
import Swal from 'sweetalert2'
export default function printMap(event, view, sketchLayer, LayerList, document) {
  let urbanOrRuralLayer = 'None';
  let visibleLayers = getVisibleLayersforPrintMap(view.map)
  var isMapImageLayerVisibleYesOrNO = visibleLayers.length > 0 ? "Yes" : "No";
  if (visibleLayers.length > 0) {
  visibleLayers.some((mapSubLayer) => {

  //  console.log(mapSubLayer.title);
  
  if (mapSubLayer.parent.title == "Urban" || mapSubLayer.parent.title == "Rural" || mapSubLayer.parent.title == "Total") {
    if (isMapImageLayerVisibleYesOrNO == "Yes") {
      // Determine which layer it is (Urban, Rural, or Total)
      if (mapSubLayer.parent.title.trim() === "Urban") {
        urbanOrRuralLayer = "Urban";
      } else if (mapSubLayer.parent.title.trim() === "Rural") {
        urbanOrRuralLayer = "Rural";
      } else if (mapSubLayer.parent.title.trim() === "Total") {
        urbanOrRuralLayer = "Total";  // Handle the 'Total' case
      }
      return true;  // Stop iterating through sublayers
    }
  }
    
    return false; // Continue to the next mapSubLayer
  
    //to make forestland invisible when forest ecosystem values sublayers are clicked
//     if (mapSubLayer.title == "Forest")
//     {
//       // mapSubLayer.visible = false;
//       console.log("Forest layer?: " +   mapSubLayer.allSublayers.items[1].title)
// //      mapSubLayer.allSublayers.items[1].visible = false;
//     }
})
}
       // Perform the desired action when a button is clicked
       showSpinner(document, "TreeCycle");

      //  console.log(`${event.target.id} button clicked`);
       let printButtonId = event.target.id
     
var printServiceUrl = "https://gis2dev.tfs.tamu.edu/arcgis/rest/services/ForestEcosytemValue/ExportMapTool/GPServer/ExportMapTool";
 //var printServiceUrl = "https://tfsgis-dfe02.tfs.tamu.edu/arcgis/rest/services/ForestEcosystemValues/FEVPrintMapLaptop3/GPServer/FEVPrintMap";
      
       var hasBoundaryYesOrNO = sketchLayer.graphics.length == 0 ? "No" : "Yes";
         // if any layers are selected in layer list in layers tool, if any layer is visible
//console.log("hasBoundaryYesOrNO: " + hasBoundaryYesOrNO)
//console.log("isMapImageLayerVisibleYesOrNO: " + isMapImageLayerVisibleYesOrNO)
//console.log("urbanOrRuralLayer: " + urbanOrRuralLayer)
            // view.center = [-99.9018, 31.9686]; // Longitude and Latitude of Texas
            const params = new PrintParameters({
                     view: view
                   });
                   params.extraParameters = {
                    hasBoundary: hasBoundaryYesOrNO,
                    isMapImageLayerVisible: isMapImageLayerVisibleYesOrNO,
                    urbanOrRural: urbanOrRuralLayer,
                     Format: printButtonId
                   };
                   setTimeout(() => {
                    event.target.classList.remove("greenbutton");
                  }, "5700");
                  console.log(params.view);
          
                  print.execute(printServiceUrl, params).then(printResult).catch(printError);
                  function printResult(result) {
                 //   console.log("print result:")
                   console.log(result);
                   var mapUrl = result
                  //  window.open(result.url);
                         Swal.fire({
                          cancelButtonText: "Close",
                          showCancelButton: true,
                          confirmButtonText: 'Open',
                          allowOutsideClick: false,
                          html: "<p style='padding-top: 12px'> Successfully exported the map</p>"
                          //  html: "<span style='padding-top: 12px'>Successfully printed the map.</span><p style='padding-top: 12px'> Please click <a href='" + result.url + "' target='_blank' style='color: blue !important'>here</a> to open it</p>"
                           }).then((result) => {
         
                            if (result.isConfirmed) {
                              window.open(mapUrl, "_blank");
                            } 
                          });;
                  //  sessionStorage.setItem('PrintMap', result.url)
                   hideSpinner(document)
                 }
                 function printError(error) {
                  hideSpinner(document)
                  console.error('Error printing:', error);
                  if (error.messages) {
                       //   console.log(error.messages[2].description);
                       //   console.log(error.messages[3].description);
                          Swal.fire({
                            allowOutsideClick: false,
                            html: "<span style='padding-top: 12px'>Printing Map Failed.</span><p>" + error.messages[2].description + "</p><p>" + error.messages[3].description + "</p><p>Please contact technical support.</p>"
                            });
                  } else {
                 //   console.log(error);
                   // console.log("ERROR : Failed to run printing task")
               
                  Swal.fire({
                    allowOutsideClick: false,
                    html: "<span style='padding-top: 12px'>ERROR : Failed to run printing task</span><p>'" + error + "'</p> <p>Please contact technical support. </p>"
                    });




                  }
                  }
}