
import { queryForStasTableAfterDropdwonChange } from './queryForStasTableAfterDropdwonChange'
//query when user changes the dropdowns
export function callTableStasQueriesAfter_DropdownSelection(sketchViewModel, isMobile, event, selectDropDown, actionbutton, BoundariesWithValuesLayer, sketchLayer, countiesLayer, view, map, layerList, polygonSymbol, document,   featureLayer)
 {
  
  switch(actionbutton.id) {

    case "regionbtn":
      queryForStasTableAfterDropdwonChange(sketchViewModel, isMobile, event,  "region", "Texas", "aoi", BoundariesWithValuesLayer, sketchLayer, countiesLayer, view, map, layerList, polygonSymbol, document,   featureLayer)
      break;
      case "metrosabtn":
        queryForStasTableAfterDropdwonChange(sketchViewModel, isMobile, event,  "metro", "Metropolitan Statistical Area", "aoi", BoundariesWithValuesLayer, sketchLayer, countiesLayer, view, map, layerList, polygonSymbol, document,   featureLayer)
        break;
      case "countybtn":
        queryForStasTableAfterDropdwonChange(sketchViewModel, isMobile, event, "county", "County", "aoi", BoundariesWithValuesLayer, sketchLayer, countiesLayer, view, map, layerList, polygonSymbol, document,   featureLayer)
          break;
        case "citybtn":
          queryForStasTableAfterDropdwonChange(sketchViewModel, isMobile, event, "place", "city", "aoi",  BoundariesWithValuesLayer, sketchLayer, countiesLayer, view, map, layerList, polygonSymbol, document,   featureLayer)
           break;
  }
}

