import MapView from "@arcgis/core/views/MapView";
export function createMapViewWidget(map, maxExent, isMobile) {
  function returnMinScale(isMobile)
  {
    if (isMobile)
    {
      var scale = 18489297.737236
      return scale
    }
    else
    {
      var scale = 9244648.868618
      return scale
    }
  }
  
  const mapView = new MapView({
    container:  "viewDiv",
    map: map,
    constraints: {
    minScale: returnMinScale(isMobile), // User cannot zoom out beyond a scale of 1:9244648.868618
    maxScale: 0, // User can overzoom tiles
    },
    popupEnabled: false,
    extent: maxExent,
    // padding: {
    //   // left: 49
    // }
  });
  return mapView;
 
}