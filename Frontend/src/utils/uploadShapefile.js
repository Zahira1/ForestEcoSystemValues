import Graphic from "@arcgis/core/Graphic";
import request from "@arcgis/core/request";
import FeatureSet from "@arcgis/core/rest/support/FeatureSet";
import { CallStatsGP } from "./callStatsGP";
import Swal from 'sweetalert2';
import { showSpinner, hideSpinner } from './showHideSpinner';
// import { selectFeatureBeforeCallStatsGP } from  "./selectFeatureBeforeCallStatsGP";
import { resetToolsPanel, setToolsPanel, } from './setResetToolsPanel';
import { createTexasQuery } from "./createTexasQuery";
export function uploadShapefile(countiesLayer, isMobile, sketchViewModel, event, sketchLayer, view, map, document, featureLayer, LayerListWidget, polygonSymbol) {
  // var	filedrag = document.getElementById("filedrag");
  sessionStorage.removeItem('StatsObject');
  let name = "";
  const fileName = event.target.value.toLowerCase();
    const portalUrl = "https://www.arcgis.com";
    var featureSet;
    sketchLayer.removeAll();
    function addNonSelectedButton(){
        // document.querySelector('.field').classList.add("buttonnotselected")
        // document.querySelector('.field').classList.remove("buttonselected")
      }
    if (fileName.indexOf(".zip") !== -1) {
      //is file a zip - if not notify user
          document.getElementById("upload-status").innerHTML =
        '<span class="uploadStatusMessage"></span>';
       generateFeatureCollection(fileName);
    } else {
      event.target.value = '';
      hideSpinner(document)
      document.getElementById("upload-status").innerHTML =
        '<span class="uploadStatusMessage" style="color:red">This is not a valid file. Add shapefile required files in a single .zip file</span>';   
      }
      function generateFeatureCollection(fileName) {
        showSpinner(document, "TreeCycle");
         name = fileName.split(".");
        // Chrome adds c:\fakepath to the value - we need to remove it
        name = name[0].replace("c:\\fakepath\\", "");
        const params = {
          name: name,
          targetSR: view.spatialReference,
          maxRecordCount: 4000,
          enforceInputFileSizeLimit: true,
          enforceOutputJsonSizeLimit: true
        };
        // generalize features to 10 meters for better performance
        params.generalize = true;
        params.maxAllowableOffset = 10;
        params.reducePrecision = true;
        params.numberOfDigitsAfterDecimal = 0;
        const myContent = {
          filetype: "shapefile",
          publishParameters: JSON.stringify(params),
          f: "json"
        };
        function removeHoverClass()
        {
          filedrag.className = ""
        }
        // use the REST generate operation to generate a feature collection from the zipped shapefile
        request(portalUrl + "/sharing/rest/content/features/generate", {
          query: myContent,
          body: document.getElementById("uploadForm"),
          responseType: "json"
        })
          .then((response) => {
            document.getElementById("upload-status").innerHTML =
              "<span style='font-weight:bold; color:red'>Loaded: &nbsp; </span>" + " " + name + ".zip";
            addShapefileToMap(response.data.featureCollection, name);
            removeHoverClass()
          })
          .catch(errorHandler);
        }
      function errorHandler(error) {
        addNonSelectedButton()
        var fileNameWithZip =  name + ".zip";
        hideSpinner(document)
        // document.querySelector('#fileLabel').innerHTML =
        // "<span >" + "No File Chosen" + "</span>";
        document.getElementById("upload-status").innerHTML =
        "<span style='color:red;'>" +
        "The file " + fileNameWithZip + " is not valid"  +
        "<br>Make sure the zip file contains only the required files for storing a shapefile" +
        "</span>";
        removeHoverClass()
      }
      function removeHoverClass()
      {
        filedrag.className = ""
      }
      function addShapefileToMap(featureCollection, name) {
        // if you want to persist the feature collection when you reload browser, you could store the
        // collection in local storage by serializing the layer using featureLayer.toJson()
        // see the 'Feature Collection in Local Storage' sample for an example of how to work with local storage
        if (featureCollection.layers[0].featureSet.geometryType == "esriGeometryPolygon")
        {
          let sourceGraphics = [];
          const layers = featureCollection.layers.map((layer) => {
            const graphics = layer.featureSet.features.map((feature) => {
              return Graphic.fromJSON(feature);
            });
            graphics.forEach(graphic => {
              graphic.symbol = polygonSymbol
            });
            sourceGraphics = sourceGraphics.concat(graphics);
            //wkid 6579 is NAD83(2011) / Texas Centric Albers Equal
            const query = {
              returnGeometry: true,
              outFields: ["*"],
             outSR: 6579
            };
            // Creating a feature layer I dont need to do a loop in python 
            // for the rings to create the geometry
           featureLayer.source = sourceGraphics;
           function removeSketchLayer()
           {
             setTimeout(() => {
               sketchViewModel.cancel();
               sketchLayer.removeAll();
             }, 2000);
           }
           var texasQuery = createTexasQuery(countiesLayer, sourceGraphics);
            featureLayer.queryFeatures(query)
            .then((results) => {
              if (results.features.length > 0) {
                        featureSet = new FeatureSet({
              features: results.features
            });
               //   console.log(results.features[0])
                  var texasQuery = createTexasQuery(countiesLayer, sourceGraphics);
           countiesLayer.findSublayerById(4).queryFeatures(texasQuery)
           .then(function(response) {
             if (response.features.length > 0) {

            CallStatsGP(featureLayer, isMobile, sketchViewModel, featureSet, document, "Uploaded Shapefile Area",  view, view.extent, sketchLayer)
             }
             else
           {
            resetToolsPanel(document, isMobile);
            removeHoverClass()
            hideSpinner(document)
            Swal.fire({
              allowOutsideClick: false,
              html: "<span style='padding-top: 12px'>The boundary is not in Texas</span> <p>Please try again</p>"
            }).then((result) => {
              hideSpinner(document)
              // Check if the "OK" button was clicked
              if (result.isConfirmed) {
                // The "OK" button was clicked, do something here
                removeSketchLayer()
              } else {
                  removeSketchLayer();
              }
            });
            document.getElementById("upload-status").innerHTML =
            "<span style='color:red;'>" + "<span>Error: This boundary is not in Texas</span><br><span></span>" + "</span>";
            hideSpinner(document)
           }
           hideSpinner(document)
            })
              } 
            })
            .catch(function(error) {   
              // console.error(error.message);
              hideSpinner(document)
            });
          });
          sketchLayer.addMany(sourceGraphics);
          view.map.add(sketchLayer);
          resetToolsPanel(document, isMobile);
          // field class is for the Choose File button
        document.querySelector('.field').classList.remove("buttonnotselected")
        document.querySelector('.field').classList.add("buttonselected")
        view.goTo(sourceGraphics).catch((error) => {
          if (error.name != "AbortError") {
            addNonSelectedButton();
            document.getElementById("upload-status").innerHTML =
          "<span style='color:red;'>" + "Error " + error.message + "</span>";
          removeHoverClass()
            // console.error(error);
            hideSpinner(document)
          }
        });
        // document.getElementById("upload-status").innerHTML = "";
      }
      else
      {
        addNonSelectedButton()
        hideSpinner(document);
        removeHoverClass()
        if (featureCollection.layers[0].featureSet.geometryType == "esriGeometryPolyline")
        {

          document.getElementById("upload-status").innerHTML =
          "<span style='color:red;'>" + "<span>Error: This shapefile contains a line</span><br><span>Please try again with a polygon boundary</span>" + "</span>";
      }
        
        else
        {

          document.getElementById("upload-status").innerHTML =
          "<span style='color:red;'>" + "Error: This shapefile does not contain a polygon boundary." + "</span>";
      }
        }
        
}
}