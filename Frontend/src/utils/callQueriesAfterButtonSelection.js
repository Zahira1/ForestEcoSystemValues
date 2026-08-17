
import { queryPopulateFromCodeDropdown } from './queryPopulateDropDowns'
import { texasCounties, texasRegions, texasCities, texasMetroSAS } from "./dropdownDataUtils";
import { setToolsPanel, resetToolsPanel } from './setResetToolsPanel';
import { queryForStasTableAfterDropdwonChange } from './queryForStasTableAfterDropdwonChange'
// this is to call queries to either calculate the dropdowns for region, metro sa, county, city
//or to go ahead and do the spatial queries for State, Draw and Shapefile
export function callQueriesAfterButtonSelection(isMobile, document, sketchViewModel, event, selectDropDown,  uniqueElementsDiv, boundariesLayer, BoundariesWithValuesLayer, drawbuttondiv, shapefileUploadButtondiv, drawinfomaindiv, sketchLayer, countiesLayer, view, map, LayerListWidget,  polygonSymbol, featureLayer)
 {
 $('#generateReportMainDiv')[0].style.display = "flex";
 document.getElementById('generateReportSubdiv').style.paddingTop = "5px"
  function toggleVisibility(element, show) {
    element.style.display = show ? "block" : "none";
  }
  function showElements(element, styleType)
  {
    element[0].style.display = styleType
  }
  function resetUI(document,  statebuttonDiv, sketchViewModel, uniqueElementsDiv, selectDropDown, drawbuttondiv, shapefileUploadButtondiv, drawinfomaindiv) {
    resetToolsPanel(document, isMobile);
    sketchViewModel.cancel();
    document.querySelector(".geometry-button").classList.remove("greenbutton");
    drawbuttondiv[0].classList.remove("greenbutton");
    toggleVisibility(uniqueElementsDiv[0], false);
    // toggleVisibility(uniqueMessage[0], false);
    toggleVisibility(selectDropDown[0], false);
    toggleVisibility(drawbuttondiv[0], false);
    toggleVisibility(statebuttonDiv[0], false);
    toggleVisibility(shapefileUploadButtondiv[0], false);
    toggleVisibility(drawinfomaindiv[0], false)
  }
  resetUI(document, $('#statebuttonDiv'), sketchViewModel, uniqueElementsDiv, selectDropDown, drawbuttondiv, shapefileUploadButtondiv, drawinfomaindiv);
  const fileInput = document.getElementById('uploadForm');
  const fileSelected = fileInput[0].files.length !== 0;
  const buttonClassList = document.querySelector('.field').classList;
  buttonClassList.add(fileSelected ? 'buttonselected' : 'buttonnotselected');
  buttonClassList.remove(fileSelected ? 'buttonnotselected' : 'buttonselected');
  var polygonbuttondiv = document.getElementById('drawbuttondiv')
  polygonbuttondiv.classList.remove("greenbutton");
  // polygonbuttondiv.classList.add('drawbuttondivbackground');
  // if(isMobile)
  // {
  //   document.getElementById('generateReportSubdiv').style.display =  "grid"
  // }
  document.getElementById('polygon-geometry-button').classList.remove("greenbutton");
  switch (event.target.id) {
    case "statebtn":
 
      showElements(uniqueElementsDiv, "flex")
       showElements($('#statebuttonDiv'), "block")
   queryForStasTableAfterDropdwonChange(sketchViewModel, isMobile, event, "state", "Texas", "Texas", BoundariesWithValuesLayer, sketchLayer, countiesLayer, view, map, LayerListWidget, polygonSymbol, document,  featureLayer)
  //  if (isMobile) {
  //    setToolsPanel(document)
  //      }
      break;
    case "regionbtn":
      toggleVisibility(selectDropDown[0], true);
      queryPopulateFromCodeDropdown(event, selectDropDown,  "Select a Region",  texasRegions)
      break;
    case "metrosabtn":
      toggleVisibility(selectDropDown[0], true);
      queryPopulateFromCodeDropdown(event, selectDropDown,   "Select a Metro Statistical Area",  texasMetroSAS)
      break;
    case "countybtn":
      toggleVisibility(selectDropDown[0], true);
      queryPopulateFromCodeDropdown(event, selectDropDown,  "Select a County",  texasCounties)
      break;
    case "citybtn":
      toggleVisibility(selectDropDown[0], true);
      queryPopulateFromCodeDropdown(event, selectDropDown,  "Select a City", texasCities)
      break;
    case "drawbtn":
      showElements(uniqueElementsDiv, "grid")
      showElements(drawinfomaindiv, "grid")
      showElements(drawbuttondiv, "flex") 
      if(isMobile == false)
      {
        document.getElementById('generateReportSubdiv').style.paddingTop = "5px"
        document.getElementById('generateReportSubdiv').style.display =  "block"
      }
      else
      {
        document.getElementById('generateReportSubdiv').style.paddingTop = "1px"
      }
         break;
  // for shapefile:
  default:
    showElements(uniqueElementsDiv, "flex")
    showElements(shapefileUploadButtondiv, "block")


  }
}

