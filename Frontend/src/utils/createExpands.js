
import Expand from "@arcgis/core/widgets/Expand";
import * as reactiveUtils from '@arcgis/core/core/reactiveUtils';
export default class allExpands {
  static toolsExpandInstance = null; // Static instance to store the created toolsExpand
  static basemapGalleryExpandInstance = null; // Static instance to store the created basemapGalleryExpand
  static tableExpandInstance = null; // Static instance to store the created tableExpand
  static createAllExpands(view, isMobile) {
    if (!allExpands.toolsExpandInstance) {
      allExpands.toolsExpandInstance = new Expand({
        view: view,
        id:"allToolsExpand",
        content: document.getElementById("calciteactionbar"),
        expanded: true
      });
    }
    if (!allExpands.basemapGalleryExpandInstance) {
      allExpands.basemapGalleryExpandInstance = new Expand({
        view,
        id: "basemapExpand",
        content: document.getElementById("basemapMainDiv"),
        group: "bottom-left",
        expanded: false,
        expandIconClass: "esri-icon-basemap",
        mode: "floating"
      });
    }
    // if (!allExpands.tableExpandInstance) {
    //   if (isMobile)
    //   {
    //     var group = "top-right"
    //   }
    //   else
    //   {
    //     var group = "bottom-left"
    //   }
    //   allExpands.tableExpandInstance = new Expand({
    //     view,
    //     // content: document.getElementById("mainTableDiv"),
    //     expanded: false,
    //     id: "tableExpand", 
    //     group: group,
    //     expandIconClass: "esri-icon-table",
    //     mode: "floating"
    //   });
    // }
    // reactiveUtils.when(
    //   () => allExpands.tableExpandInstance.expanded,
    //   () => {
    //     if (document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav-active-indicator") != undefined) {
    //       if (document.querySelector(".AOIUrban").innerHTML == "Area Name" && document.querySelector(".AOI").innerHTML == "Area Name") {
    //         document.getElementById("urbanTab").click();
    //       }
    //       document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav-active-indicator").style.background = "transparent";
    //       document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav").style.display = "block";
    //     }
    //   }
    // );
    return {
      toolsExpand: allExpands.toolsExpandInstance,
      basemapGalleryExpand: allExpands.basemapGalleryExpandInstance,
      // tableExpand: allExpands.tableExpandInstance
    };
  }
}




