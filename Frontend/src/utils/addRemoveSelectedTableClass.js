export function addRemoveSelectedTableClass(tableElement, LayerListWidget)
{
  // var customTableTabButton = document.getElementById("customTableTabButton");
  /// this is for the button on table tab3 not try to expand the empty panel
// customTableTabButton.addEventListener("click", function(event) {
//   event.stopPropagation();
//   event.preventDefault()
// });
  var layerList = LayerListWidget;
    const tabs = document.querySelectorAll('.tabtitle')
    let tab1, tab2, tab3;

     tabs.forEach((tab) => {
      if (tab.id === "urbanTab") {
        tab1 = tab;
      } else if (tab.id === "ruralTab") {
        tab2 = tab;
      } else if (tab.id === "totalTab") {
        tab3 = tab;
      }
  function addRemoveClasses(removeTab, addTab1, addTab2, event){
    event.target.classList.add('selected');
    removeTab.classList.remove('notselected');
[addTab1, addTab2].forEach(tab => tab.classList.add('notselected'));
    }
      tab.addEventListener("calciteTabsActivate", (event) => {
  
        if (event.target.id === "urbanTab") {
          makeLayerVisible("Urban", layerList);
          tab1.classList.remove('notselected');
              addRemoveClasses(tab1, tab2, tab3, event);

        } else if (event.target.id === "ruralTab") {
          makeLayerVisible("Rural", layerList);
          addRemoveClasses(tab2, tab1, tab3, event);
        } else if (event.target.id === "totalTab") {
          makeLayerVisible("Total", layerList);
          addRemoveClasses(tab3, tab2, tab1, event);
        }
        if (document.querySelector("#" + event.target.id).shadowRoot.querySelector(".container--has-text") != undefined)
          {

           document.querySelector("#" + event.target.id).shadowRoot.querySelector(".container--has-text").style.outline = "none"
          }
      });
    });
    // Make the layer visible programmatically
function makeLayerVisible(layerTitle, layerList) {

  const layer = layerList.view.map.allLayers.items.find(layer => layer.title === layerTitle);
  if (layer) {
    layer.visible = true;

     layer.allSublayers.items.forEach((sublayer) => {
      if (!sublayer.visible && sublayer.title == "Total") {
        sublayer.visible = true;
      }
      else
      {
        sublayer.visible = false;
      }
     const otherLayer = layer.parent.allLayers.items.find(layer => layer.title != layerTitle);
      otherLayer.allSublayers.items.forEach((sublayer) => {
  sublayer.visible = false;
      })
     });
   // console.log(`${layer.title} is now visible`);
  } else {
 //   console.log(`Layer with title ${layerTitle} not found`);
  }
}
  }