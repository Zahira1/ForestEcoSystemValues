 import { drawButtonClickHandler } from './drawButtonClickHandler';
  import { clearTable } from "./clearTable";
  import {generateReport} from './generateReport';
  import printMap from './printMap';
  import Swal from 'sweetalert2'
import { remove } from 'jszip';
export default function addClickEventListeners(basemapGallery, searchWidget, target, isMobile,  countiesLayer, BoundariesWithValuesLayer, sketchLayer, view, map, document, LayerListWidget, featureLayer, polygonSymbol, sketchViewModel)
{
    target.addEventListener("click", function(event)
    {
        if (event.currentTarget.id == "polygon-geometry-button")
     {
      if (document.getElementById('polygon-geometry-button').classList.contains('greenbutton'))
      {
        event.currentTarget.classList.remove("greenbutton");
        sketchViewModel.cancel()
      }
      else
      {
        event.currentTarget.classList.add("greenbutton");
        drawButtonClickHandler(isMobile, event, countiesLayer, BoundariesWithValuesLayer, sketchLayer, view, map, document, LayerListWidget, featureLayer, polygonSymbol, sketchViewModel);
      }
     }
     if(event.currentTarget.id == "clearboundarybtn")
     {
      document.getElementById("upload-status").innerHTML =
      '<span class="uploadStatusMessage"></span>';
       searchWidget.clear();
      document.querySelector(".geometry-button").classList.remove("greenbutton");
      sketchViewModel.cancel();
        clearTable(document)
          sketchLayer.removeAll();
          const selectDropDown = $('.selectDropDown');
          selectDropDown.prop('selectedIndex', 0);  // Select the first option
     }
     if(event.currentTarget.id == "generatereportbtn" )
     {
      if(sketchLayer.graphics.length != 0)
      {
       var buttonId = "";
        document.querySelectorAll(".statsButtons > .btn").forEach((actionbutton) => {
          if (actionbutton.classList.contains('greenbutton'))
               {
                buttonId = actionbutton.id
               }
              });
        const NameofArea = document.querySelector(".AOIUrban").innerHTML.replace(/ /g, '_');;
        const TypeOfArea = "_Metropolitan_Statistical_Area.pdf"
          if(buttonId == "statebtn" || buttonId == "regionbtn" || buttonId == "metrosabtn")
          {
            // generateReport(event,  countiesLayer, BoundariesWithValuesLayer, sketchLayer, view, map, document);
            if (buttonId == "statebtn")
            {
              var pdfUrl = "assets/ReportPDFs/State/FEV_" + NameofArea + ".pdf";
            }
             if (buttonId == "regionbtn")
            {
              var pdfUrl = "assets/ReportPDFs/Regions/FEV_" + NameofArea + "Texas.pdf";
            }
          if (buttonId == "metrosabtn")
           {
            var pdfUrl = "assets/ReportPDFs/Metros/FEV_" + NameofArea + TypeOfArea;
           }
           Swal.fire({
            cancelButtonText: "Close",
            showCancelButton: true,
            confirmButtonText: 'Open',
            allowOutsideClick: false,
            html: "<p style='padding-top: 12px'> A PDF report for the selected area has been generated</p>"
            // html: "<p style='padding-top: 12px'> Click <a href='" + pdfUrl + "' target='_blank' style='color: blue !important'>here</a> to open report for the selected area</p>"
            }).then((result) => {
         
              if (result.isConfirmed) {
                window.open(pdfUrl, "_blank");
              } 
            });
          }
          else
          {
          generateReport(isMobile, basemapGallery, event,  countiesLayer, BoundariesWithValuesLayer, sketchLayer, view, map, document);
          }
        }
      else
      {
        Swal.fire({
          allowOutsideClick: false,
          html: "<span style='padding-top: 12px'>Make sure an area is selected before generating a report</p>"
          });
        }
     }
     if(event.currentTarget.id == "buttonsGroupPrint")
     {

        printMap(event, view, sketchLayer, LayerListWidget, document)
     }
    //  if(event.currentTarget.id == "uploadForm")
    //  {
    //     // event.target.value = '';
    //     // document.getElementById("uploadForm").addEventListener("change", (event) => {
    //     //     uploadShapefile(sketchViewModel, event, sketchLayer, view, map, document, featureLayer, LayerListWidget, polygonSymbol)
    //     //   });
    //  }
     });
}