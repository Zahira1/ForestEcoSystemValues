import LayerList from "@arcgis/core/widgets/LayerList";
import Slider from "@arcgis/core/widgets/Slider"
export function createLayerList(view,  layerListSlider) {
    var layerList =   new LayerList({
      id: 'layerlist',
    listItemCreatedFunction: (newVisibility) => {
      var item = newVisibility.item; 
      let previousVisibility = item.visible;  // Store the initial visibility state
      // item.watch("visible", (isVisible) => {
      // });
      item.watch("visible", (newVisibility) => {
 // Check for the specific layer and if the visibility is being set to false
 if (newVisibility == false && item.title === "Forest Ecosystem Values  ($/ac/yr)") {
  // Revert to the previous visibility state (don't allow hiding)
  item.visible = previousVisibility;
} else {
  // Update the previous visibility state
  previousVisibility = newVisibility;
}    
              if (newVisibility == true)
              {       
                // layerParamForPrint = "";
                if (item.layer.allSublayers == undefined) {
             
                  item.panel = {
                    content: "legend",
                    open: true
                  };
                }
                     // this is for the top 3 layers: boundaries, forest and forest eco values 
  //               if(item.layer.parent.allLayers != undefined)
  //               {
  //               item.layer.parent.allLayers.items.forEach((maintopLayer) =>
  //               {
  //                    if((maintopLayer.allSublayers != undefined || item.layer.parent.allLayers.items != undefined) && maintopLayer.title != "World Imagery")
  //                    {
  //                           if(item.layer.title != maintopLayer.title)
  //                           {
  //                             if(item.layer.visible == true)
  //                             {
  //                               if(maintopLayer.type != "graphics" && item.layer.title == "Boundaries" && maintopLayer.title != "Boundaries")
  //                               {
  //                                 maintopLayer.visible = false
  //                               }
  //                             }
  //                           }
  //                    }
  //     })
  // }
    if(item.layer.parent.allSublayers != undefined)
    {
      //for the internal sublayers of the parent layer of item clicked
    item.layer.parent.allSublayers.items.forEach((subLayer) =>
    {
      if(subLayer.title != item.layer.title)
      {
           //the boundaries layers
        if(subLayer.visible == true)
        {
      //    console.log("here " + subLayer.title)
          // subLayer.visible = false
        }
        if(item.layer.visible == true)
        {
          if(item.layer.parent.parent.layers.items[1].title == "Forest")
          {
            setTimeout(() => {
              if (item.layer.title == "Forestland")
              {
                if(document.querySelector('.esri-legend__layer-cell--info').textContent == ""  || document.querySelector('.esri-legend__layer-cell--info').textContent == "No Forest")
                {
                  document.querySelector('.esri-legend__layer-cell--info').innerHTML = "Non Forest"
                  
                  document.querySelector('.esri-legend__layer-cell--info').innerText = "Non Forest"
                }
              }
            }, 100);
            item.layer.parent.parent.layers.items[0].layers.items.forEach((subLayer) =>
    {
      subLayer.allSublayers.items.forEach((subLayer) =>
      {
        if(subLayer.title != "Boundaries" && item.layer.parent.title != "Boundaries")
      {
       // console.log("here2 " + subLayer.title)
       //The two forest layers
      //  subLayer.visible = false
      }
      })
    })
          }
    //       if(item.layer.parent.title == "Urban" || item.layer.parent.title == "Rural")
    //       {
    //         item.layer.parent.parent.parent.layers.items[1].allSublayers.forEach((subLayer) =>
    // {
    //   if(subLayer.title != "Boundaries" && item.layer.parent.title != "Boundaries")
    //   {
    //     subLayer.visible = false
    //   }
    // })
    //       }
        }
      }
      // this is for the Forest Ecosystem Values layer because some sublayers have the same name for Urban and Rural
      else
      {
        if(item.layer.parent.title == "Urban" || item.layer.parent.title == "Rural" || item.layer.parent.title == "Total")
        {
          
    // For Urban
    if (item.layer.parent.title == "Urban") {
      // layerParamForPrint = "u" + item.layer.title;
      item.layer.parent.parent.visible = true;

      // Hide "Rural" and "Total" layers
      subLayer.parent.parent.allLayers.items.forEach((layer) => {
          if (layer.title == "Rural" || layer.title == "Total") {
              layer.visible = false;
              layer.allSublayers.items.forEach((subLayer) => {
                  subLayer.visible = false;
              });
          }
      });
  }
  // For Rural
  else if (item.layer.parent.title == "Rural") {
      // layerParamForPrint = "r" + item.layer.title;
      item.layer.parent.parent.visible = true;
      // Hide "Urban" and "Total" layers
      subLayer.parent.parent.allLayers.items.forEach((layer) => {
          if (layer.title == "Urban" || layer.title == "Total") {
              layer.visible = false;
              layer.allSublayers.items.forEach((subLayer) => {
                  subLayer.visible = false;
              });
          }
      });
  }
  // For Total
  else if (item.layer.parent.title == "Total") {
      // layerParamForPrint = "t" + item.layer.title;
      item.layer.parent.parent.visible = true;
      // Hide "Urban" and "Rural" layers
      subLayer.parent.parent.allLayers.items.forEach((layer) => {
          if (layer.title == "Urban" || layer.title == "Rural") {
              layer.visible = false;
              layer.allSublayers.items.forEach((subLayer) => {
                  subLayer.visible = false;
              });
          }
      });
  }
      }
        // else 
        // {
        //   layerParamForPrint = item.layer.title
        // }

        item.layer.parent.visible = true
        // this is to hide the other sublayer in Forest Ecosystem Values ($/ac/yr) Layer
        // to make it mutual exclusive
        if (item.layer.parent.title !== "Boundaries" && item.layer.parent.title !== "Forest")
          {
        item.layer.parent.allSublayers.forEach((subLayer) => {
               if (subLayer.title != item.layer.title)
               {
                 subLayer.visible = false
               //  console.log("here9 " + subLayer.title)
               }
               else
               {
                //IMPORTANT - TO MAKE FORESTLAND INVISIBLE WHEN FOREST ECOSYSTEM VALUES SUBLAYERS ARE CLICKED
                item.view.map.allLayers.items.forEach((mapSubLayer) => {
                  //    console.log(mapSubLayer.title)
                      //to make forestland invisible when forest ecosystem values sublayers are clicked
                      if (mapSubLayer.title == "Forest")
                      {
                        // mapSubLayer.visible = false;
                     //   console.log("to be made invisible: " +   mapSubLayer.allSublayers.items[1].title)
                  //      mapSubLayer.allSublayers.items[1].visible = false;
                      }
                })
            //    console.log("here10 " + subLayer.title)
                  subLayer.visible = true
               }
        })
      }
      //  console.log("here9 " + item.layer.parent.title)
      }
      // if(subLayer.visible == true && item.layer.parent.visible == true)
      // {
      // sessionStorage.setItem("visibleSublayer", "Yes")
      // sessionStorage.setItem("visibleSublayerTitle", layerParamForPrint)
      // }
  })
  }
      }
      });
        if (item.children.length > 1  || item.title == "Total") {
      if (item.title != "Forest Ecosystem Values  ($/ac/yr)")
      {
        const sliderId = `slider-${item.title.replace(/\W+/g, '-').toLowerCase()}`;
        layerListSlider = new Slider({
        id: sliderId,
         min: 0,
         max: 1,
         declaredClass: "sliderClass",
         precision: 2,
         values: [1],
         visibleElements: {
           labels: true,
           rangeLabels: true
         }
       });
       item.panel = {
         content: layerListSlider,
         className: "esri-icon-sliders-horizontal",
         title: "Change layer opacity"
       };
       layerListSlider.on("thumb-drag", (event) => {
         const { value } = event;
         item.layer.opacity = value;
       });
     }
      }
    },
    view: view,
    container: "Layers-container"
  })
return layerList;
}



