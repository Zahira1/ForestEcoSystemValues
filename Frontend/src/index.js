import WebMap from "@arcgis/core/WebMap";
import GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
import MapImageLayer from "@arcgis/core/layers/MapImageLayer";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer";
import Swal from 'sweetalert2'
import Search from "@arcgis/core/widgets/Search.js";
import getTable from './utils/getTable';
import { createLayerList } from './utils/createLayerList';
import { showPopups } from "./utils/showPopups";
import { createMapViewWidget } from "./utils/createMapView";
import {handleActionBackClickfunction}  from  "./utils/handleActionBackClick";
import {handleClickButtonsAndSelects} from "./utils/handleClickButtonsAndSelects";
import allLayers from "./utils/createLayers";
import handleShapeFileUpload from "./utils/handleShapeFileUpload";
import allExpands from "./utils/createExpands";
import allWidgets from "./utils/createWidgets";
import mapUtils from "./utils/mapUtils";
import Extent from "@arcgis/core/geometry/Extent";
import addClickEventListeners from "./utils/addClickEventListeners";
import { drawButtonClickHandler } from "./utils/drawButtonClickHandler";
import showTable from "./utils/showTable";
import * as reactiveUtils from '@arcgis/core/core/reactiveUtils';
import { queryImageryDate } from "./utils/queryImageryDate";
import { addRemoveSelectedTableClass } from "./utils/addRemoveSelectedTableClass";


// step 1 - call the function to get table
// document.querySelector('.output_table').innerHTML = "The table will appear here once statistics are generated";
var isMobile = Math.min(window.screen.width, window.screen.height) < 768 || navigator.userAgent.indexOf("Mobi") > -1;
// document.addEventListener("DOMContentLoaded", function() {
//   sessionStorage.clear();
// });  
const elementIds = [
  "state-stats-button",
  "polygon-geometry-button",
  "clearboundarybtn",
  "generatereportbtn",
  "buttonsGroupPrint",
  // "customTableTabButton"
];
// var customTableTabButton = document.getElementById("customTableTabButton");


// to have a table when it starts and the user might click on the expand icon

// 
const selectDropDown = $('.selectDropDown');
const uniqueElementsDiv = $('#uniqueElementsDiv');
const drawinfomaindiv = $('#drawinfomaindiv')
const drawbuttondiv = $('#drawbuttondiv');
const shapefileUploadButtonDiv  = $('#shapefileUploadButtonDiv');
const panels = [
  'calcite-panel[data-panel-id="Layers"]' ,
'calcite-panel[data-panel-id="Stats"]',
 'calcite-panel[data-panel-id="print"]' 
];
var	filedrag = document.getElementById("filedrag");
var	uploadForm = document.getElementById("uploadForm")
var basemapGallery;
var basemapGalleryExpand;
var sketchViewModel;
let toolsExpand;
// let layerParamForPrint = "";
let layerListSlider;
// let tableExpand;
let basemapDiv = document.getElementById("basemapMainDiv");
//let mainLayersURL = "https://tfsgis-dfe02.tfs.tamu.edu/arcgis/rest/services/ForestEcosystemValues/ForestEcoValuesDisplayMapLayers/MapServer"
let mainLayersURL = "https://gis2dev.tfs.tamu.edu/arcgis/rest/services/ForestEcosytemValue/ForestEcosystemValuesMapLayers/MapServer"
const countiesLayer = new MapImageLayer({
  title: "Counties",
  url:mainLayersURL,
  sublayers: [{id: 4, visible: false}]
});
const sketchLayer = new GraphicsLayer(
  {
    listMode: "hide"
  }
);
const boundariesLayer  = allLayers.getmapImageLayers().boundariesLayer;
const forestsLayer  = allLayers.getmapImageLayers().forestsLayer;
const forestsEcosystemGroupLayer = allLayers.getmapImageLayers().forestsEcosystemGroupLayer;
const BoundariesWithValuesLayer = allLayers.getmapImageLayers().BoundariesWithValuesLayer;
const map = new WebMap({
  // basemap: "hybrid",
  // portalItem: { // autocasts as new PortalItem()
  //   id: "0bf35af8a17844d3b70150cd4f500172", 
  //   listMode: "hide"
  // },
  layers: [forestsEcosystemGroupLayer, forestsLayer, boundariesLayer]
});
// const map = new Map({
//   basemap: "hybrid",
//   layers: [forestsEcosystemGroupLayer, forestsLayer, boundariesLayer]
// });
const maxExtent = new Extent(mapUtils.getExtent());
const view = createMapViewWidget(map,  maxExtent, isMobile);
view.popupEnabled = false;
view.popup.autoOpenEnabled = false;

const polygonSymbol = {
  type: "simple-fill", // autocasts as new SimpleFillSymbol()
  color: "rgba(133, 159, 148, 0.3)",
  style: "solid",
  outline: {
    // autocasts as new SimpleLineSymbol()
    color: "#FF0000",
    width: 4,
  }
};
// this is to change the extent of any of the device sizes in mapUtils.js
reactiveUtils.watch(
  () => view?.extent,
  (extent) => {
    if(extent)
    {
      var basemap = basemapGallery.activeBasemap
      if(extent)
      {
        setTimeout(() => {
          const attribution = document.querySelector('.esri-attribution__sources');
          let attributionText = attribution.innerText;
          var cleanedText = attributionText.replace(/\bnone\b/gi, '').trim();
          cleanedText = cleanedText.replace(/\|\s*$/, '').trim();
          attribution.innerText = cleanedText;
        }, 1000);

      $('.esri-attribution__sources').removeClass("esriAttributionForGoogleBasemap");
        $('.esri-attribution__sources').removeClass("esriAttributionForNAIPBasemap");
        if (!basemap.title.includes("6-Inch") && (basemap.title.includes("Imagery") || basemap.title.includes("CONUS")))
        {
          $('.esri-attribution__sources').addClass("esriAttributionForNAIPBasemap");
        }

        if (basemap.title.includes("6-Inch"))
        {
       
          $('.esri-attribution__sources').addClass("esriAttributionForGoogleBasemap");
        }
        queryImageryDateFunction(extent);
      }
      
    }
    //  console.log(view.scale)
    // console.log('-------------------------------------');
    // console.log(`Extent change xmin = ${extent.xmin.toFixed(2)}`);
    // console.log(`Extent change ymin = ${extent.ymin.toFixed(2)}`)
    // console.log(`Extent change xmax = ${extent.xmax.toFixed(2)}`)
    // console.log(`Extent change ymax = ${extent.ymax.toFixed(2)}`)
    // console.log('-------------------------------------');

    var changedExtentObject  = {
      xmin: extent.xmin.toFixed(2),
      ymin: extent.ymin.toFixed(2),
      xmax: extent.xmax.toFixed(2),
      ymax: extent.ymax.toFixed(2),
      spatialReference: 102100
    };
    // console.log("----------------------");
    // console.log(changedExtentObject);
    // console.log("----------------------");

  
  });
  localStorage.clear();

showTable();
shapefileUploadButtonDiv[0].style.display = "none"
sessionStorage.setItem("visibleSublayer", "No")
  // to make Texas fit on the map, we need expand the extent
  if (/Android|webOS|iPhone|iPod|iPad|Opera Mini/i.test(navigator.userAgent)) {
  } else {
  //  console.log('fitmap')
    view.extent = view.extent.clone().expand(1.1);
  }
     //wkid 6579 is NAD83(2011) / Texas Centric Albers Equal
  var featureLayer = new FeatureLayer({
      title: "Uploaded Boundary",
      fields: [
        {
          name: "ObjectID",
          alias: "ObjectID",
          type: "oid"
        }
      ],
      objectIdField: "ObjectID",
      geometryType: "polygon",
      spatialReference: { wkid: 6579 }
    });
  if (document.getElementById("calciteactionbar") != null)
  {

  toolsExpand = allExpands.createAllExpands(view, isMobile).toolsExpand;

  }
basemapGalleryExpand = allExpands.createAllExpands(view, isMobile).basemapGalleryExpand
 basemapGallery = allWidgets.createAllWidgets(view, basemapDiv, sketchLayer, polygonSymbol, basemapGalleryExpand).basemapGallery



function queryImageryDateFunction(extent)
    {
        var basemapSelected = basemapGallery.activeBasemap
        queryImageryDate(view, extent, basemapSelected, view)
    }
 //    if (document.getElementById("mainTableDiv") !== null)
//   {
//  tableExpand = allExpands.createAllExpands(view, isMobile).tableExpand
//  tableExpand.watch("expanded", (expanded) => {
//   console.log(expanded);
//   const tabs = document.querySelectorAll('.tabtitle')

//    tabs.forEach(function(tab) {
//       if (tab.id == "urbanTab" || tab.id == "ruralTab")
//       {
//        if (!tab.className.includes('selected'))
//        {
//         tab.classList.add('notselected') 
//        }
//       }
      
// }); }); 
// }
  const searchWidget = new Search({
    view: view});
view.ui.add(searchWidget, "top-right");
// if (isMobile)
// {
//   view.ui.add( "top-right");
// }
// else
// {
//   view.ui.add( "bottom-left");
// }

view.ui.add(toolsExpand, "top-left");
view.ui.add(basemapGalleryExpand, "bottom-left");
view.ui.move("zoom", "bottom-right");
const LayerListWidget = createLayerList(view,  layerListSlider);
var tableElement = getTable(isMobile);
document.querySelector('.output_table').innerHTML = tableElement
if (tableElement != "")
{
  addRemoveSelectedTableClass(tableElement, LayerListWidget);
}
function changeToolsHeader(panels)
{
  
 
  panels.forEach(panel => {
    if(document.querySelector(panel).shadowRoot.querySelector(".header") != null)
    {
      document.querySelector(panel).shadowRoot.querySelector(".header").style.height = "40px";
      document.querySelector(panel).shadowRoot.querySelector(".heading").style.lineHeight = ".4rem";
    }

  })
}

handleShapeFileUpload(countiesLayer, isMobile, uploadForm, filedrag, sketchViewModel, event, sketchLayer, view, map, document, featureLayer, LayerListWidget, polygonSymbol)
view.when(function() {
//console.log(view.scale)
  const topDisclaimerLinks = document.querySelectorAll('.disclaimerlink'); 
const topAboutLinks = document.querySelectorAll('.aboutlink'); 
const topHelpLinks = document.querySelectorAll('.helplink'); 
   setTimeout(function() {
    changeToolsHeader(panels)

  }, 1000);
 sketchViewModel =  allWidgets.createAllWidgets(view, basemapDiv, sketchLayer, polygonSymbol, basemapGalleryExpand).sketchViewModel
sketchViewModel.on("update", onGraphicUpdate);
function onGraphicUpdate(event) {
if (event.state == "complete")
{
  if (event.graphics.length >0 && event.type == "update")
  {
  drawButtonClickHandler(isMobile, event,  countiesLayer, BoundariesWithValuesLayer, sketchLayer, view, map, document, LayerListWidget, featureLayer, polygonSymbol, sketchViewModel);
}
}
}
showPopups(topDisclaimerLinks, "Disclaimer", isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand)
showPopups(topAboutLinks, "About", isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand)
showPopups(topHelpLinks, "Tour", isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand)
elementIds.forEach((id) => {
  const element = document.getElementById(id);
  if (element !== null) {
    addClickEventListeners(
      basemapGallery,
      searchWidget,
      element,
      isMobile,
      countiesLayer,
      BoundariesWithValuesLayer,
      sketchLayer,
      view,
      map,
      document,
      LayerListWidget,
      featureLayer,
      polygonSymbol,
      sketchViewModel
      // tableExpand
    );
  }
});
$(document).on(
  "click",
  "#drawinfo", 
  function (event) {
    var html = "<span style='text-align: justify !important; font-size: 1rem;'>Click the draw button and move the cursor to the map and begin adding points at each location where the boundary changes direction. Move the cursor in the direction of the next point and click to add a new point. Continue this until you draw the entire boundary. Double-clicking to add the last point will complete the drawing.</span>";
    
    Swal.fire({
      allowOutsideClick: false,
      showCloseButton: true,
      height: '200px',
      customClass: {
        container: "layershelpcontainer",
        // popup: "layershelppopup",
        htmlContainer: "layershelphtmlcontainer"
      },
      title: '<strong>Draw Boundary</strong>',
      html:
      '<div style="text-align: justify; font-size: 1rem;"><span style=" text-align: justify;">Click the Draw Boundary button and move the cursor to the map and begin adding points at each location where the boundary changes direction. Move the cursor in the direction of the next point and click to add a new point. Continue this until you draw the entire boundary. Double-clicking to add the last point will complete the drawing.' +
     '<br>' + 
 '<div style="text-align: justify; font-size: 1rem; margin-top: 10px;"><span ><span style="font-weight: bold;">Note:</span> Clicking the Draw Boundary button will clear any existing table data and map boundary.</span></div>'
   });
    }
);
handleActionBackClickfunction(topHelpLinks, "Tour", isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand);
$(document).on(
  "click",
  ".reportToolButtons", 
  function (event) {
    handleClickButtonsAndSelects("reportToolButtons", isMobile, document, sketchViewModel, event, selectDropDown, uniqueElementsDiv, boundariesLayer, BoundariesWithValuesLayer, drawbuttondiv, shapefileUploadButtonDiv, drawinfomaindiv, sketchLayer, countiesLayer, view, map, LayerListWidget, polygonSymbol, featureLayer)
  }
);
$(document).on(
  "change",
  ".selectDropDown",
  function (event) {
    handleClickButtonsAndSelects("selectDropDown", isMobile, document, sketchViewModel, event, selectDropDown, uniqueElementsDiv, boundariesLayer, BoundariesWithValuesLayer, drawbuttondiv, shapefileUploadButtonDiv, drawinfomaindiv, sketchLayer, countiesLayer, view, map, LayerListWidget, polygonSymbol, featureLayer)
  })
});