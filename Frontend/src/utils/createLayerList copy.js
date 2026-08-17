import LayerList from "@arcgis/core/widgets/LayerList";
import Slider from "@arcgis/core/widgets/Slider"
export function createLayerList(view, layerParamForPrint, layerListSlider) {
  function highlightLayer(itemTitle) {
    var ariaLabel = `[aria-label="${item.title}"]`; // Assuming item.layer.title contains the value "State"
    let element = document.querySelector(ariaLabel);
    element.classList.add('highlightListLayerElement')
  }
  var itemTitle = ''
  var elementType = "";
  var arrayLayerTitles = []
  var layerList = new LayerList({
    id: 'layerlist',
    listItemCreatedFunction: (event) => {
      var item = event.item;
      // item.watch("visible", (isVisible) => {
      // });

      item.watch("visible", (event) => {

        if (event == true) {

          const removeHighlightPromise = new Promise((resolve) => {
            const layersContainer = document.getElementById('Layers-container');
            const elementsWithAriaLabel = layersContainer.querySelectorAll('[aria-label]');
            if (itemTitle != item.title && item.title != "Boundaries" && item.title != "Forest" && item.tile != 'Forest Ecosystem Values  ($/ac/yr)' && item.title != 'Urban' && item.title != 'Rural') {
              elementsWithAriaLabel.forEach((element) => {
                // const label = element.getAttribute('aria-label');
                // let element = document.querySelector(ariaLabel);
                if (element.getAttribute('aria-label') != itemTitle && element.classList.contains('highlightListLayerElement')) {
                  element.classList.remove('highlightListLayerElement')
                }
              });

            }
            if (itemTitle != item.title && item.title != "Boundaries" && item.title != "Forest" && item.tile != 'Forest Ecosystem Values  ($/ac/yr)' && item.title != 'Urban' && item.title != 'Rural') {
              elementsWithAriaLabel.forEach((element) => {
                // const label = element.getAttribute('aria-label');
                // let element = document.querySelector(ariaLabel);
                if (element.getAttribute('aria-label') != itemTitle && element.classList.contains('highlightListLayerElement')) {
                  element.classList.remove('highlightListLayerElement')
                }
              });
            }
            resolve(); // Resolve the 
          });
          removeHighlightPromise.then(() => {

            var titleIncludesBoundaries = ['State', 'Region', 'Metropolitan Statistical Area', 'County', 'City', 'Forestland', 'Urban Tree Canopy %'].includes(item.title)
            if (titleIncludesBoundaries) {
              const ariaLabel = `[aria-label="${item.layer.title}"]`;
              const visibleElement = document.querySelector(ariaLabel);
              visibleElement.classList.add('highlightListLayerElement');
           //   console.log('event item title ' + item.title)
              itemTitle = item.title

            }

            var titleIncludesBoundaries2 = ['Biodiversity', 'Climate', 'Cultural', 'Watershed', 'Economic', 'Human Health'].includes(item.title)
            if (titleIncludesBoundaries2) {
              if (item.parent != undefined) {
                // const ariaLabel = `[aria-label="${item.layer.title}"]`;
                // itemTitle = item.title;
                // const visibleElement = document.querySelector(ariaLabel);
                // visibleElement.classList.add('highlightListLayerElement');
               var searchString = item.title
                if (item.parent.isOpen) {
                  const nextElement = document.querySelector(`.esri-layer-list__item-container[aria-label*="${searchString}"]`);

                  if (nextElement) {
                    nextElement.classList.add('highlightListLayerElement');
                  }
                }
              }


            }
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
            if (item.layer.parent.allSublayers != undefined) {
              //for the internal sublayers of the parent layer of item clicked
              item.layer.parent.allSublayers.items.forEach((subLayer) => {
                if (subLayer.title != item.layer.title) {

                  if (subLayer.visible == true) {
                    subLayer.visible = false
                  }
                  if (item.layer.visible == true) {
                    if (item.layer.parent.parent.layers.items[1].title == "Forest") {
                      item.layer.parent.parent.layers.items[0].layers.items.forEach((subLayer) => {
                        subLayer.allSublayers.items.forEach((subLayer) => {
                          if (subLayer.title != "Boundaries" && item.layer.parent.title != "Boundaries") {
                            subLayer.visible = false
                          }
                        })
                      })
                    }
                    if (item.layer.parent.parent.layers.items[0].title == "Urban" || item.layer.parent.parent.layers.items[0].title == "Rural") {
                      item.layer.parent.parent.parent.layers.items[1].allSublayers.forEach((subLayer) => {
                        if (subLayer.title != "Boundaries" && item.layer.parent.title != "Boundaries") {
                          subLayer.visible = false
                        }
                      })
                    }
                  }
                }
                // this is for the Forest Ecosystem Values layer because some sublayers have the same name for Urban and Rural
                else {

                  if (item.layer.parent.title == "Urban" || item.layer.parent.title == "Rural") {
                    // if (item.layer.parent.title == "Urban") {
                    //   layerParamForPrint = "u" + item.layer.title
                    // }
                    // else if (item.layer.parent.title == "Rural") {
                    //   layerParamForPrint = "r" + item.layer.title
                    // }
                    // console.log("item.layer.parent.parent.title " + item.layer.parent.parent.title)

                    item.layer.parent.parent.visible = true
                    item.layer.parent.parent.parent.layers.items[1].allSublayers.items.forEach((subLayer) => {
                      subLayer.visible = false
                    })
                  }
                  // else {
                  //   layerParamForPrint = item.layer.title
                  // }

             //     console.log("item.layer.parent.title " + item.layer.parent.title)
                  item.layer.parent.visible = true
                }
                // if (subLayer.visible == true && item.layer.parent.visible == true) {
                //   sessionStorage.setItem("visibleSublayer", "Yes")
                //   sessionStorage.setItem("visibleSublayerTitle", layerParamForPrint)
                // }
              })
            }
          })
        }

      });
      if (item.children.length > 1) {
        if (item.parent != undefined) {
          if (item.title == "Rural") {
            item.children.items.forEach((Layer) => {
              elementType = "Rural " + Layer.layer.title
              // Layer.classList.add(elementType )
              arrayLayerTitles.push(elementType)
            })


          }
          if (item.title == "Urban") {
            item.children.items.forEach((Layer) => {
              elementType = "Urban " + Layer.layer.title
              // Layer.classList.add(elementType )
              arrayLayerTitles.push(elementType)
            })

          }
        }
        if (item.title != "Forest Ecosystem Values  ($/ac/yr)") {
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




