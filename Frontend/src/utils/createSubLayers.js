export default class getSubLayers {
  
    static createBoundariesSubLayers() {

      var sublayers =
        [
            { id: 5, visible: false, opacity: 1, title: "City", visibilityMode: "exclusive" },
            { id: 4, visible: false, opacity: 1, title: "County", visibilityMode: "exclusive",
            labelingInfo: [
              {
                labelExpression: "[AOI]",
                labelPlacement: "always-horizontal",
                symbol: {
                  type: "text", 
                  color: [255, 255, 255, 0.7],
                  haloColor: [0, 0, 0, 0.7],
                  haloSize: 1,
                  font: {
                    size: 10
                  }
                }
                , minScale: 2400000,
                maxScale: 73000
              }
            ]
          
          },
            { id: 3, visible: false, opacity: 1, title: "Metropolitan Statistical Area" , visibilityMode: "exclusive" },
            { id: 2, visible: false, opacity: 1, title: "Region", visibilityMode: "exclusive" },
            { id: 1, visible: false, opacity: 1, title: "State", visibilityMode: "independent" }
        ];
      return sublayers;
    }
    static createForestsSubLayers() {
        var sublayers =
          [
            { id: 16, visible: false, opacity: 1, title: "Urban Tree Canopy %", visibilityMode: "exclusive" },
              { id: 10, visible: false, opacity: 1, title: "Forestland", visibilityMode: "exclusive" },
          ];
        return sublayers;
      }
        static createForestRuralEcosystemSubLayers(){
        var sublayers =
        [
            { id: 18, visible: false, opacity: 1, title: "Total", visibilityMode: "exclusive" },
            { id: 17, visible: false, opacity: 1, title: "Watershed", visibilityMode: "exclusive" },
            { id: 30, visible: false, opacity: 1, title: "Cultural" , visibilityMode: "exclusive" },
            { id: 14, visible: false, opacity: 1, title: "Climate", visibilityMode: "exclusive" },
            { id: 13, visible: false, opacity: 1, title: "Biodiversity", visibilityMode: "exclusive" },
        ];
      return sublayers;
      }
      static createForestUrbanEcosystemSubLayers(){
        var sublayers =
        [
            { id: 33, visible: false, opacity: 1, title: "Total" , visibilityMode: "exclusive" },
            { id: 25, visible: false, opacity: 1, title: "Watershed", visibilityMode: "exclusive" },
            { id: 24, visible: false, opacity: 1, title: "Human Health", visibilityMode: "exclusive" },
            { id: 23, visible: false, opacity: 1, title: "Economic", visibilityMode: "exclusive" },
            { id: 22, visible: false, opacity: 1, title: "Cultural", visibilityMode: "exclusive" },
            { id: 32, visible: false, opacity: 1, title: "Climate", visibilityMode: "exclusive" },
            { id: 20, visible: false, opacity: 1, title: "Biodiversity", visibilityMode: "exclusive" }
        ];
      return sublayers;
      
      }
      static createTotalSubLayers(){
        var sublayers =
        [
            { id: 35, visible: false, opacity: 1, title: "Total" , visibilityMode: "exclusive" },

        ];
      return sublayers;
      
      }
  }
  