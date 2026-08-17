import MapImageLayer from "@arcgis/core/layers/MapImageLayer";
import GroupLayer from "@arcgis/core/layers/GroupLayer";
import getSubLayers from './createSubLayers.js';
//var mainLayerURL = "https://tfsgis-dfe02.tfs.tamu.edu/arcgis/rest/services/ForestEcosystemValues/ForestEcoValuesDisplayMapLayers/MapServer";
var mainLayerURL = "https://gis2dev.tfs.tamu.edu/arcgis/rest/services/ForestEcosytemValue/ForestEcosystemValuesMapLayers/MapServer";
export default class allLayers {
 
  static getmapImageLayers() {
  const boundariesLayer = new MapImageLayer({
        title: "Boundaries",
        url: mainLayerURL,
      sublayers: getSubLayers.createBoundariesSubLayers(), visible: false
    });
 const forestsRuralEcosystemLayer = new MapImageLayer({
    title: "Rural",
    url: mainLayerURL,
  sublayers: getSubLayers.createForestRuralEcosystemSubLayers(), visible: false
});
const forestsUrbanEcosystemLayer = new MapImageLayer({
  title: "Urban",
  url:mainLayerURL,
sublayers: getSubLayers.createForestUrbanEcosystemSubLayers(), visible: false
});
const totalEcosystemLayer = new MapImageLayer({
  title: "Total",
  url: mainLayerURL,
sublayers: getSubLayers.createTotalSubLayers(), visible: false

});

const forestsEcosystemGroupLayer = new GroupLayer({
  title: "Forest Ecosystem Values  ($/ac/yr)",
  visible: false,
  // visibilityMode: "exclusive",
  layers: [totalEcosystemLayer, forestsRuralEcosystemLayer, forestsUrbanEcosystemLayer],
  opacity: 1
});
const forestsLayer = new MapImageLayer({
  title: "Forest",
  url: mainLayerURL,
sublayers: getSubLayers.createForestsSubLayers(), visible: false
});

const BoundariesWithValuesLayer = new MapImageLayer({
  title: "BoundariesWithValues",
  url: mainLayerURL,
  sublayers: [
    { id: 27, visible: false, opacity: 1, title: "Total", visibilityMode: "exclusive" }], visible: false
});

    return {
      boundariesLayer,  forestsEcosystemGroupLayer, BoundariesWithValuesLayer, forestsLayer
    };
  }
}





