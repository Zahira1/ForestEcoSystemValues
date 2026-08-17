import { callQueriesAfterButtonSelection } from "./callQueriesAfterButtonSelection";
import { callTableStasQueriesAfter_DropdownSelection } from "./callTableStasQueriesAfter_DropdownSelection";
export  function handleClickButtonsAndSelects(target, isMobile, document, sketchViewModel, event, selectDropDown, uniqueElementsDiv, boundariesLayer, BoundariesWithValuesLayer, drawbuttondiv, shapefileUploadButtonDiv, drawinfomaindiv, sketchLayer, countiesLayer, view, map, LayerListWidget,  polygonSymbol, featureLayer)
{
    document.querySelectorAll(".btn-group > .btn").forEach((actionbutton) => {
       if(target == "reportToolButtons")
        {
            actionbutton.classList.remove("greenbutton");
        }
         else if (actionbutton.classList.contains('greenbutton'))
            {
              sketchLayer.removeAll();

              callTableStasQueriesAfter_DropdownSelection(sketchViewModel, isMobile, event, selectDropDown, actionbutton, BoundariesWithValuesLayer, sketchLayer, countiesLayer, view, map, LayerListWidget, polygonSymbol, document,   featureLayer)
            }
    });
    if(target == "reportToolButtons")
    {
        if (event.currentTarget.id != "polygon-geometry-button")
        {

         event.currentTarget.classList.add("greenbutton");
        }
        if(event.currentTarget.id != "PDF" && event.currentTarget.id != "JPEG")
        {
          callQueriesAfterButtonSelection(
            isMobile, document, sketchViewModel, event, selectDropDown, uniqueElementsDiv, boundariesLayer, BoundariesWithValuesLayer, drawbuttondiv, shapefileUploadButtonDiv, drawinfomaindiv, sketchLayer, countiesLayer, view, map, LayerListWidget,  polygonSymbol, featureLayer
          );
        }
        
}
}