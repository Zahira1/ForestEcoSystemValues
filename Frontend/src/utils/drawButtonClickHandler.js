
import Swal from 'sweetalert2';
import Graphic from "@arcgis/core/Graphic";
// import { selectFeatureBeforeCallStatsGP } from  "../Files_NotUsed/selectFeatureBeforeCallStatsGP";
import { resetToolsPanel, setToolsPanel } from './setResetToolsPanel';
import { createTexasQuery } from './createTexasQuery';
import { CallStatsGP } from "./callStatsGP";
import { showSpinner, hideSpinner } from './showHideSpinner';
import FeatureSet from "@arcgis/core/rest/support/FeatureSet";
import { clearTable } from "./clearTable";
export function drawButtonClickHandler(isMobile, event, countiesLayer, BoundariesWithValuesLayer, sketchLayer, view, map, document, LayerListWidget, featureLayer, polygonSymbol, sketchViewModel)  {
  setToolsPanel(document, isMobile);
  sessionStorage.removeItem('StatsObject');
  var texasQuery;
  var featureSet;
  let isFirstTime = true; // Flag variable
  const geometryType = "polygon";
   if(event.tool != "reshape" && event.type != "update")
   {
    clearTable(document)
    sketchLayer.removeAll();
    sketchViewModel.create(geometryType);
   }
    var sourceGraphics = [];
     document.getElementById('generateReportSubdiv').style.display = "flex";
     document.getElementById('generateReportSubdiv').style.paddingTop = "5px";
    sketchViewModel.on(["create", "update"], (event) => {
        if (event.state == "complete") {
          showSpinner(document, "TreeCycle");
          sketchViewModel.cancel();
          if(event.tool == "reshape" && event.type == "update")
          {
            var graphicGeometry = event.graphics[0].geometry
          }
          else
          {
            var graphicGeometry = event.graphic.geometry
          }
            view.map.add(sketchLayer);
            const graphic = new Graphic({
              geometry: graphicGeometry,
              symbol: polygonSymbol
            });
      sourceGraphics = sourceGraphics.concat(graphic);
      featureLayer.source = sourceGraphics;
         //wkid 6579 is NAD83(2011) / Texas Centric Albers Equal
      const query = {
        returnGeometry: true,
        outFields: ["*"],
        outSR: 6579
      };
   //   console.log(featureLayer.source.items[0].geometry.rings)
      function removeSketchLayer()
      {
        setTimeout(() => {
          sketchViewModel.cancel();
          sketchLayer.removeAll();
        }, 500);
      }
      featureLayer.queryFeatures(query)
      .then((results) => {
        if (results.features.length > 0) {
       //   console.log(results.features);
       //   console.log(results.features[0].geometry.rings);
          featureSet = new FeatureSet({
            features: results.features
          });
          texasQuery = createTexasQuery(countiesLayer, sourceGraphics);
          countiesLayer.findSublayerById(4).queryFeatures(texasQuery)
            .then(function(response) {
              if (isFirstTime && response.features.length > 0) {
                isFirstTime = false; // Update the flag
                showSpinner(document, "TreeCycle");
                CallStatsGP(featureLayer, isMobile, sketchViewModel, featureSet, document, "Drawn Boundary",  view, view.extent, sketchLayer);
              } else if (response.features.length == 0) {
                resetToolsPanel(document, isMobile);
                document.getElementById('polygon-geometry-button').classList.remove("greenbutton");
                hideSpinner(document)
                Swal.fire({
                  allowOutsideClick: false,
                  html: "<span style='padding-top: 12px'>The boundary is not in Texas</span> <p>Please try again</p>"
                }).then((result) => {
                  removeSketchLayer()
                 hideSpinner(document);
                  // Check if the "OK" button was clicked
                  // if (result.isConfirmed) {
                  //   removeSketchLayer()
                  // } else {
                  //   removeSketchLayer()
                  // }
                });;
              }
              // hideSpinner(document)
              sourceGraphics = [];
            });
        }
      });
        }
      });
    }