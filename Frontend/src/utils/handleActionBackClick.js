import * as reactiveUtils from '@arcgis/core/core/reactiveUtils';
import Swal from 'sweetalert2';
import { showPopups } from "./showPopups";
export function handleActionBackClickfunction(topHelpLinks, NameofTarget, isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand)  {
  let activeWidget;

  function activeHiddenWidget(widgetType, activeStatus, hiddenStatus)
  {
    document.querySelector(`[data-action-id=${widgetType}]`).active = activeStatus;
    document.querySelector(`[data-panel-id=${widgetType}]`).hidden = hiddenStatus;
  }
  window.takeTour = function() {
   Swal.close();
    showPopups(topHelpLinks, "TourFromLayersPopup", isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand)
  }
  window.goToPage = function() {
    const url = "https://tfsweb.tamu.edu/EcosystemServices/";
    window.open(url, "_blank");
   }
  reactiveUtils.watch(
    () => [toolsExpand, toolsExpand.expanded], ([expand, expanded]) => {
        if (expand) {
          if (activeWidget) {
            activeHiddenWidget(activeWidget, false, true)
            activeWidget = null;
          }
        }
    });
    //  we need a bigger tool box because if it is 
    // too small in mobile, the text wont fit
    // this will work if on dev tools it starts with the small device
    // because this is applied after the page loads, so we need a reload with the dev tools
    // showing mobile
    var isMobile = Math.min(window.screen.width, window.screen.height) < 768 || navigator.userAgent.indexOf("Mobi") > -1;
    if (isMobile) {
      document.querySelector("calcite-shell-panel").widthScale = "l";
document.querySelector("calcite-shell-panel").setAttribute("width-scale", "l");
  }
    else
    {

      document.querySelector("calcite-shell-panel").widthScale = "medium-l";
      document.querySelector("calcite-shell-panel").setAttribute("width-scale", "medium-l");
    }
 
    const handleActionBarClick = ({ target }) => {
 
      const widgetSelectors = {
        "Boundaries": '[title="Boundaries"]',
        "Forest": '[title="Forest"]',
        "Forest Ecosystem Values  ($/ac/yr)": '[title="Forest Ecosystem Values  ($/ac/yr)"]'
      };

      for (const widgetName in widgetSelectors) {
        const element = document.querySelector(widgetSelectors[widgetName]);
        if (element) {
          if (target.tagName === "CALCITE-ACTION") {
  
            // if tool is active it will be not active and hidden
            if (activeWidget) {
              activeHiddenWidget(activeWidget, false, true);
            }

            //if the one clicked is not the active or is not null
            // make it the active widget and not hidden
            if (target.dataset.actionId !== (activeWidget || null)) {

              if (target.dataset.actionId == "Layers")
              {
                document.querySelectorAll(".calcitepanel").forEach((heading) => {
                  if (heading.dataset.panelId =="Layers")
                  {
                  heading.shadowRoot.querySelectorAll(".header").forEach((header) => {
                    if (header.textContent.includes("Layers"))
                    {

                    const layersQuestionMarkSymbolDiv = document.createElement("div");
                    layersQuestionMarkSymbolDiv.style.width = "20px"
                    layersQuestionMarkSymbolDiv.innerHTML = "&#x1F6C8" 
                    layersQuestionMarkSymbolDiv.style.marginLeft = "auto";
                    layersQuestionMarkSymbolDiv.style.paddingRight = "23px";
                    layersQuestionMarkSymbolDiv.style.paddingTop = "5px";
                    layersQuestionMarkSymbolDiv.style.fontSize = "22px"; 
                    layersQuestionMarkSymbolDiv.style.color = "gray"; 
                    layersQuestionMarkSymbolDiv.style.cursor = "pointer";
                    if (header.childNodes.length <= 5) {
                      header.appendChild(layersQuestionMarkSymbolDiv);
                    }
                    layersQuestionMarkSymbolDiv.addEventListener("click", () => {  


                      Swal.fire({
                        allowOutsideClick: false,
                        customClass: {
                          popup:"swal2-layers-popup"
                        },
                        didOpen: () => {
                          const swalPopup = document.querySelector('.swal2-popup'); // Get the modal
                          if (swalPopup) {
                            swalPopup.scrollTop = 0; // Scroll the popup itself to the top
                          }
                        },
                        showCloseButton: true,
    
                        title: '<strong>Map Layers</strong>',
                        html:
                        '<div style="text-align: justify; font-size: 1rem;"><span style="font-weight: bold; text-align: justify;">Forestland:</span>' +
                        ' Layer produced by Texas A&M Forest Service using USDA Forest Service Forest Inventory and Analysis (FIA) data in conjunction' +
                        ' with numerous spatial data layers. Pixel values are 0 (nonforest) and 1 (forest). This layer is a raster geospatial dataset and each pixel is 30 m by 30 m.</div>' +
                        '<div style="text-align: justify; padding-top: 11px; font-size: 1rem;"><span style="font-weight: bold; text-align: justify;font-size: 1rem;">Urban Tree Canopy %:</span>' +
                        '<span > 2016 National Land Cover Dataset tree canopy layer that contains percent ' +
                        'tree canopy estimates for each pixel across all land covers and types. This layer is a raster geospatial dataset and each pixel is 30 m by 30 m.</span></div>' +
                        '<div style="text-align: center">' +
                        '<div style="text-align: justify; padding-top: 11px; font-size: 1rem;"><span style="font-weight: bold; text-align: justify; font-size: 1rem;">Forest Ecosystem Values ($/ac/yr):</span>' +
                        '<span > Six urban, four rural layers, and one total layer combining all the values were developed by Texas A&M Forest Service.  Numerous spatial and nonspatial data sources were used to develop these layers. ' +
                        'Values represent the estimate of economic value for several non-market ecosystem services and are reported in 2020 US dollars. These layers are raster geospatial datasets and have a pixel resolution of 30 m by 30 m.</span></div>' +
                        '<div style="text-align: center;  padding-top: 15px; font-size: 1rem">' +
                        '<p></p>' + 
                        '<div style="text-align: justify; font-size: 17px; margin-top:7px;"><span ><span style="font-weight: bold;">Note:</span> If a layer is not displayed, please check if other layers are visible and may be covering the layer you want to see. You can adjust the visibility or transparency of the layers accordingly.</span></div>' +
                                               '<div style="height: 12px"></div>' +
                                               '<div style="padding-top: 5px; font-size: 16px"><span style="text-align: center; ">For more information on this and other tools ' +
                        
                                               'take a <a href="javascript:void(0);" onclick="takeTour();">tour</a>.</span></div>' + 
                                               '<div style="font-size: 16px; padding-top: 7px"><span >For more information on how the values were calculated, go to our ' +
                        
                        '<a href="javascript:void(0);" onclick="goToPage();">Ecosystem Services Data Analysis</a> page.</span></div>' +
                        '<div style="font-size: 16px; padding-top: 7px">You can also download these reports: </div>' + 
                        '<div style="color: #0066CC; font-size: 16px"><span><a style="color: #0066CC" target="_blank"  href="https://tfsweb.tamu.edu/uploadedFiles/TFSMain/Data_and_Analysis/Contact_Us(3)/TexasStatewideAssessmentofUrbanForestEcosystemServices.pdf" target="_blank" style="color: #0066CC !important">Texas Statewide Assessment of Urban Forest Ecosystem Services (April 2022)</a>.</span></div>' +
                        '<div style="color: #0066CC; font-size: 16px; padding-top: 7px"><span><a style="color: #0066CC" target="_blank"  href="https://tfsweb.tamu.edu/uploadedFiles/TFSMain/Data_and_Analysis/Contact_Us(3)/Ecosystem%20Services%20-%20TX%20Statewide%20Assessment.pdf">Texas Statewide Assessment of Forest Ecosystem Services (October 2013)</a>.</span></div>' +
               '</div>' 
                        

                    });

                    })
                  }
                    })
                  }
                  })
                
              }

              activeHiddenWidget(target.dataset.actionId, true, false);
              activeWidget = target.dataset.actionId;
            } else {
              activeWidget = null;
            }
          }
          element.style.fontWeight = "bold";
        }
      }
    };
document.querySelector("calcite-action-bar").addEventListener("click", handleActionBarClick);
let actionBarExpanded = false;
  document.addEventListener("calciteActionBarToggle", event => {
    actionBarExpanded = !actionBarExpanded;
  });
  document.querySelector("calcite-shell").hidden = false;
}