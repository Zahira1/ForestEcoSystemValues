
import Graphic from "@arcgis/core/Graphic";
import Swal from 'sweetalert2';
import { hideSpinner, showSpinner } from './showHideSpinner';
import  calculateValuesFromFeatureObject from './calculateValuesFromFeatureObject';
export function queryForStasTableAfterDropdwonChange(sketchViewModel, isMobile, event, aoiType, aoiName, aoi, BoundariesWithValuesLayer, sketchLayer, countiesLayer, view, map, layerList, polygonSymbol, document,   featureLayer) {
  var statsQuery = BoundariesWithValuesLayer.findSublayerById(27).createQuery();
    var graphicArray = []
    let sourceGraphics = [];
    let aoiNameVar = "";
    showSpinner(document, "TreeCycle")
     if (aoiType == "state")
    {
      aoiNameVar = aoi;
      statsQuery.where =  "AOI = '" + aoi + "'" + " AND AOIType = '" + aoiType + "'";
    }
    else
    {
        statsQuery.where =  "AOI = '" + event.target.value + "'" + " AND AOIType = '" + aoiType + "'";
        aoiNameVar  = event.target.value + " " + aoiName
       // I was not able to query values that have an apostrophe, after trying many
      // ways, so I decided to split the values and query them separately
      if (aoiType == "place")
      {
        aoiNameVar = "City of " + event.target.value 
      if(event.target.value.includes("'"))
      {
        const trimmedValue = event.target.value.trim();
       let firstLetter = '';
       let lastWord = '';
       // for  "O'Brien" or "O'Donnell"
  if (trimmedValue === "O'Brien" || trimmedValue === "O'Donnell") {
  //  It splits the trimmed value using a regular expression pattern /['\s]/,
   //  which matches either an apostrophe or any whitespace character (space, tab, etc.).
  // /['\s]/: It's enclosed between forward slashes /.../ to denote a regular expression pattern.
 //  ['\s]: It defines a character class [...] that matches either an apostrophe ' or \s,
 // which is a shorthand for any whitespace character.
   const nameParts = trimmedValue.split(/['\s]/);
    firstLetter = nameParts[0];
    // it will extract all elements starting from the second element of the array (nameParts).
   // The join method is used to concatenate the elements of an array
   // into a single string. In this case, an empty string '' is passed,
   // which means there will be no separator between the joined element
   // slice returns an array so we have to use joint to convert the value to a string
    lastWord = nameParts.slice(1).join('');
  } else {
    // for different than "O'Brien" or "O'Donnell"
    // split into an array of words
    const valueParts = trimmedValue.split(" ");
    // The first letter of the first word
    firstLetter = valueParts[0][0];
    // the last element from the valueParts array 
   // slice(-1): The slice method is used to extract a portion of an array. 
   //In this case, -1  means it will extract the last element from the array (valueParts).
  // [0]: After applying slice(-1), it returns a new array with the last element. 
  //[0] is used to access that element.
    lastWord = valueParts.slice(-1)[0].trim();
  }
  statsQuery.where = "AOI LIKE '%" + firstLetter + "%' AND AOI LIKE '%" + lastWord + "%' AND AOIType = 'place'";
      }
    }
    }
    statsQuery.outFields = [ "*" ];
   // statsQuery.orderByFields = ["AOI ASC"];
   BoundariesWithValuesLayer.findSublayerById(27).queryFeatures(statsQuery)
    .then(function(response){
      if (response.features.length > 0)
      {
      var featureObject = response.features[0].attributes;
  //    console.log(featureObject)

      calculateValuesFromFeatureObject("StateorDropDown", featureObject, response, aoiNameVar)
      const graphic = new Graphic({
        geometry: response.features[0].geometry,
        symbol: polygonSymbol
      });
      sourceGraphics = sourceGraphics.concat(graphic);
      graphicArray.push(graphic)
      featureLayer.source = graphicArray;
      sketchLayer.removeAll();
      view.map.remove(sketchLayer)
      sketchLayer.addMany(sourceGraphics);
      view.map.add(sketchLayer);
     view.extent = sketchLayer.graphics.items[0].geometry.extent.expand(1.3); 
      // var zoomLevel = view.zoom;
      // // Output the zoom level to the console
      // console.log("Zoom level: " + zoomLevel);
    //  if(isMobile)
    //  {
    //   document.querySelector(`[data-action-id="Stats"]`).active = false;
		// 	document.querySelector(`[data-panel-id="Stats"]`).hidden = true;
    //  }
    // selectFeatureBeforeCallStatsGP(isMobile, sketchViewModel, graphicArray, view, sketchLayer, countiesLayer, layerList, "dropdownOrState", featureLayer,  view.extent);
      }
      else
      {
        hideSpinner(document);
        Swal.fire({
          allowOutsideClick: false,
          html: "<span style='padding-top: 12px'>No features found. Please try again.</span><p style='padding-top: 12px'> </p>"
          });
      }
    });

}
