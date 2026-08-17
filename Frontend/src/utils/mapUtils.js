export default class mapUtils {
  static getExtent() {
    var extent = {
      xmin: -12270708,
      ymin: 2989066,
      xmax: -9913448,
      ymax: 4460220,
      spatialReference: 102100 
    };
    
    var extentSmallDevice = {
      xmin: -12197547.56,
      ymin: 1858565.81,
      xmax: -10363058.88,
      ymax:  4862235.28,
      spatialReference: 102100 
    }
    var extentiPad = {
      xmin: -12071697.85, ymin: 2420851.11, xmax: -10193181.45, ymax: 4793456.47,
      spatialReference: 102100 
    }
    var extentChromebook = {
      xmin: -12146544.032180935,
      ymin: 1270205.0467892187,
      xmax: -10268027.625044942,
      ymax: 4611420.427189955,
      spatialReference: 102100 
    }
    if( /Android|webOS|iPhone|iPod|Opera Mini/i.test(navigator.userAgent) ) { 

   return extentSmallDevice;
    }
    // portrait ipad
    if( /iPad/i.test(navigator.userAgent) && window.innerHeight > window.innerWidth) {  
      
   return extentiPad;
    }
    if( /Chrome/i.test(navigator.userAgent) && window.innerHeight > window.innerWidth) {  
 return extentChromebook;
    }
    else
    {
    return extent;
    }
  }
  static getHighlightOptions() {
    var options = {
      fillOpacity: 0,
      color: "white"
    };
    return options;
  }
  static getpopUp() {
    var popup = {
      dockEnabled: true,
      autoOpenEnabled: false,
      autoCloseEnabled: false,
      highlightEnabled: true,
      dockOptions: {
        position: "top-right",
        breakpoint: false
      }
    };
    return popup;
  }
}
