
import BasemapGallery from "@arcgis/core/widgets/BasemapGallery.js";
import Basemap from "@arcgis/core/Basemap";
import SketchViewModel from "@arcgis/core/widgets/Sketch/SketchViewModel";
import Portal from "@arcgis/core/portal/Portal.js";
import BingMapsLayer from "@arcgis/core/layers/BingMapsLayer.js";
import MapImageLayer from "@arcgis/core/layers/MapImageLayer";
import ImageryTileLayer from "@arcgis/core/layers/ImageryTileLayer.js";
import WMSLayer from "@arcgis/core/layers/WMSLayer.js";
import TileLayer from "@arcgis/core/layers/TileLayer.js";
export default class allWidgets {
  static basemapGalleryInstance = null; // Static instance to store the created BasemapGallery
  static createAllWidgets(view, containerDiv, sketchLayer, polygonSymbol, basemapGalleryExpand) {
 //   checks if the basemapGalleryInstance is already created. If it exists, it 
 //returns the existing instance. If it doesn't exist, it creates a new 
 //instance and assigns it to basemapGalleryInstance. 
    if (!allWidgets.basemapGalleryInstance) {
     

const imageryLayer = new TileLayer({
  url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer"
});

const googleWMS = new WMSLayer({
  url: "https://txgi.tnris.org/login/path/normal-citizen-medical-trick/wms",
  id: 'TX 6-inch',
  customParameters: { version: '1.1.1', visibleLayers: ['texas'], layers: ['texas'] }});
const basemapGoogle = new Basemap({
  baseLayers: [imageryLayer, googleWMS],
  thumbnailUrl: "assets/basemapThumbnails/google.jpg",
  title: "TX 6-inch",});



// Reference Layer (World Boundaries and Places)
const referenceLayer = new TileLayer({
  url: "https://server.arcgisonline.com/arcgis/rest/services/Reference/World_Boundaries_and_Places/MapServer"
});
   const imageryBasemap = new Basemap({
       baseLayers: [imageryLayer],
  referenceLayers: [referenceLayer],
        title: "Imagery with Labels",
        thumbnailUrl: "assets/basemapThumbnails/imagery_labels.png"
    });
      allWidgets.basemapGalleryInstance = new BasemapGallery({
        view: view,
        id: "basemapGallery",
        activeBasemap:    imageryBasemap,
        source: [
          // bingBasemap,
          imageryBasemap,
          basemapGoogle,
          // basemap,
          // basemap_naip,

          // basemapUSDAConusPrime,
         // Basemap.fromId("TX 6-inch"),
          Basemap.fromId("satellite"),
          Basemap.fromId("streets-vector"),
          Basemap.fromId("topo-vector"),
          Basemap.fromId("gray-vector")

        ],

        container: containerDiv
      });
      // close the expand whenever a basemap is selected
      allWidgets.basemapGalleryInstance.watch("activeBasemap", () => {
        const mobileSize =
          view.heightBreakpoint === "xsmall" ||
          view.widthBreakpoint === "xsmall";
        if (mobileSize) {
          basemapGalleryExpand.collapse();
        }
      });
    }
    const sketchViewModel = new SketchViewModel({
      layer: sketchLayer,
      view: view,
      polygonSymbol: polygonSymbol,
      defaultCreateOptions: { hasZ: false },
      snappingOptions: {
        enabled: true
      },
      defaultUpdateOptions: {
        tool: "reshape"
      }
    });
    sketchViewModel.labelOptions.enabled = true;
  sketchViewModel.tooltipOptions.enabled = true
  sketchViewModel.tooltipOptions.visibleElements.helpMessage = true
    return {
      basemapGallery: allWidgets.basemapGalleryInstance,
      sketchViewModel
    };
  }
}
