export default function getVisibleLayersforPrintMap(map)
{
                 //  The reduce method takes a callback function and an initial value 
                 //(in this case, an empty array [])
                                    // The reduce function is used on the map.layers array, which
                   // iterates over each layer and accumulates the results into a single value.
                   return map.layers.reduce((visibleLayersArray, layer) => {
                    if (layer.visible && (layer.type === "map-image" || layer.type === "group")) {
                     // adds the layer if true
                      return visibleLayersArray.concat(getVisibleSubLayers(layer));
                    }
                    // and it returns after every single iteration until it is over
                    return visibleLayersArray;
                  }, []);
                  function getVisibleSubLayers(layer) {
                    const visibleSubLayers = [];
                    if (layer.sublayers) {
                      if (layer.sublayers.items.some(subLayer => subLayer.visible)) {
                        layer.sublayers.forEach(sublayer => {
                          if (sublayer.visible) {
                            visibleSubLayers.push(sublayer);
                          }
                        });
                      }
                    } 
                    if (layer.layers) {
                      layer.allLayers.items.forEach(sublayer => {
                        if (sublayer.visible) {
                          sublayer.allSublayers.items.forEach(subLayerOfSubLayer => {
                                              if(sublayer.allSublayers.items.some(subLayer => subLayer.visible))
                                              {
                                                if (subLayerOfSubLayer.visible) {
                                                  visibleSubLayers.push(subLayerOfSubLayer);
                                                }
                                              }
                          });
                        }
                      });
                    }
                    return visibleSubLayers;
                  }
}