import MapImageLayer from "@arcgis/core/layers/MapImageLayer";
import esriRequest from '@arcgis/core/request';
import Point from "@arcgis/core/geometry/Point.js";
import Polygon from "@arcgis/core/geometry/Polygon.js";
import * as projection from "@arcgis/core/geometry/projection.js";
import SpatialReference from "@arcgis/core/geometry/SpatialReference.js";
import * as geometryEngine from "@arcgis/core/geometry/geometryEngine.js";
export function queryImageryDate(map, mapPoint, basemap, view)
{

    if(basemap.title.includes('Bing') || basemap.title.includes('6-inch'))
    {
      var url = "";
      const bingKey = process.env.BING_MAPS_KEY;
        const center = mapPoint.center;
       const x = center.longitude;
        const y = center.latitude;
        if (basemap.title.includes('Bing')) {
      url = `https://dev.virtualearth.net/REST/v1/Imagery/Metadata/Aerial/${y},${x}?zl=19&key=${bingKey}`;
        }
        if (basemap.title.includes('6-inch')) {
          url = process.env.googleDatesUrl
        }
        fetch(url)
        .then(response => {
            if (!response.ok) {
              if (response.status === 404) {
                throw new Error('source link is broken');
              } else {
                // This block will handle cases like 500, 503, 401, 403, 400, 408, etc.
                return response.text().then(text => {
           //       throw new Error(`Request rejected with status ${response.status} and message ${text}`);
                });
              }
            }
            else {
                return response.json();
            }
        })
        .then(data => {
          if (data) {
            // Process the JSON response here
           // console.log(data);
          //  console.log(`OK: ${data}`);
          if(basemap.title.includes('Bing'))
          {
            document.getElementById("imageryyeartext").style.display = "block";
            document.getElementById("imageryyeartext").innerHTML = "Imagery Date: " + data.resourceSets[0].resources[0].vintageEnd.replace(/\bGMT\b/g, '');
          }
          else
          {
            var polygonId = 0;
            let foundDate = false; 
            data.features.map((feature, i) => {
              if (feature.geometry.type === "MultiPolygon" && i !== 10) {
                feature.geometry.coordinates.forEach((polygonCoords) => {
                  polygonId++;
                  const rings = polygonCoords;
                  const polygon = new Polygon({
                    rings: rings,
                    spatialReference: { wkid: 4326 }
                  });
                  const projectedPolygon = projection.project(polygon, new SpatialReference({ wkid: 102100 }));
                  if (projectedPolygon.type === "polygon") {
                           // we dont need to create a featurelayer to query
            //iterate through each graphic (polygon) and check if the center point is contained inside the google date polygon
            //within the polygon using the geometryEngine.contains() method 
                  if (geometryEngine.contains(projectedPolygon, view.extent.center)) {
                    const date = feature.properties.area;
                    document.getElementById("imageryyeartext").style.display = "block";
                    document.getElementById("imageryyeartext").innerHTML = "Imagery Date: " + date;
                    foundDate = true;
                    return;
                  }
                  } else {
                    console.log("The projected geometry is not a polygon.");
                  }
           
                });
              }
            });
          }
        }
        }).catch(function(error) {
            console.log(error);
          //  console.log(`Catch 3: ${error}`)
        });
    }
    else {
     if (!basemap.title.includes("6-inch") && (basemap.title.includes("Imagery") || basemap.title.includes("CONUS")))
     {
      

        var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var layerId;
    var datequery;
    var queryTaskUrl = "";
    var queryLayer;
        function addImageryDate(featuresDate)
   {
    var dateforyear = new Date(featuresDate).getFullYear()
    var dateformonth = new Date(featuresDate*1000);
    document.getElementById("imageryyeartext").style.display = "block"
    document.getElementById("imageryyeartext").innerHTML =  "Imagery Date: " + months[dateformonth.getMonth()+1] + " " + dateforyear
    if (months[dateformonth.getMonth()+1] == undefined)
    {
    document.getElementById("imageryyeartext").innerHTML =  "Imagery Date: " + dateforyear
    }
   }
     if (basemap.title.includes("Imagery"))
     {
        
        queryTaskUrl = 'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer';
        if (map.zoom > 17)
            {
                layerId = 3
            }
            else if (map.zoom == 17 )
            {
                layerId = 2
            }
            else
            {
                layerId = 0
            }
            queryLayer = new MapImageLayer({
                url: queryTaskUrl,
                sublayers: [{id: layerId, visible: false}]
             })
        datequery = queryLayer.findSublayerById(layerId).createQuery();
        datequery.outFields = ["*"];
        datequery.returnGeometry = false;
        datequery.geometry = mapPoint.center;
        queryLayer.findSublayerById(layerId).queryFeatures(datequery)
          .then(function(results){
            // console.log(results.features)
            if ( ! results.hasOwnProperty("features") ||
            results.features.length === 0 ) {
           document.getElementById("imageryyeartext").style.display = "none"
            return; // no features, something went wrong
        }
        else
        {
            addImageryDate(results.features[0].attributes.SRC_DATE2)
        }
           }) .catch(error => {
            console.error('Query failed:', error);
            document.getElementById("imageryyeartext").style.display = "none"
          });;
     }
     else
     {
       document.getElementById("imageryyeartext").style.display = "none"
        // query a image service without a sublayer
      //   const imageServerUrl = 'https://gis.apfo.usda.gov/arcgis/rest/services/NAIP/USDA_CONUS_PRIME/ImageServer';
      //   // Function to check if the server is available

      //   const center = mapPoint.center;
      //  const x = center.x;
      //   const y = center.y;
      //   const point = new Point({
      //       x: x,
      //       y: y,
      //       spatialReference: view.spatialReference
      //     });
      //     const buffer = geometryEngine.buffer(point, 10, "meters");  // Buffer by 10 meters
      //   // Create a query object
      //   const query = {
      //     f: 'json', // Specify the response format as JSON
      //     returnGeometry: true, // Specify whether to return the geometry with the results
      //     outFields: ['*'], // Retrieve all fields
      //   //   where: "ST = 'TX'", // Specify the combined where clause
      //     // geometry: JSON.stringify(point.toJSON()), // Convert the map point to JSON string
      //     // geometryType: 'esriGeometryPoint',
      //     geometry: JSON.stringify(buffer.toJSON()),  // Use buffer instead of point
      //     geometryType: 'esriGeometryPolygon',  // Change to polygon
      //     spatialRel: 'esriSpatialRelIntersects', // Set the spatial relationship to "Intersects"
      //   };
      //   // Execute the query
      //   esriRequest(imageServerUrl + '/query', {
      //     query,
      //     responseType: 'json'
      //   }).then(response => {
      //     const features = response.data.features;
      //     // Process the query result
      //     // console.log(features);
      //     if (features.length === 1) {
      //       if (features[0].attributes.QQDATE != null)
      //       {
      //      addImageryDate(features[0].attributes.QQDATE)
      //       }
      //     }
      //     else
      //     {
      //            document.getElementById("imageryyeartext").style.display = "none"
      //     }
      //   }).catch(error => {
      //     // Handle any errors that occur during the query
      //     console.log('Query failed:', error);
      //     document.getElementById("imageryyeartext").style.display = "none"
      //   });
     
    }
     }
     else
     {
        // there is a none string in the attribution and this removes it
        setTimeout(() => {
            const attributionDiv = document.querySelector('.esri-attribution__sources');
            if (attributionDiv) {
              attributionDiv.textContent = attributionDiv.textContent.replace(/\bnone\b/g, '').trim();
            }
          }, "500")
        document.getElementById("imageryyeartext").style.display = "none"
     }
    }
}