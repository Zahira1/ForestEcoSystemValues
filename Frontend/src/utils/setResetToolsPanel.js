

export function setToolsPanel(document, isMobile) {
  const expandSymbolDiv = document.createElement("div");
  var isMobile = Math.min(window.screen.width, window.screen.height) < 768 || navigator.userAgent.indexOf("Mobi") > -1;
  if (isMobile)
  {
    document.querySelector(`[data-action-id="Stats"]`).active = false;
    document.querySelector(`[data-panel-id="Stats"]`).hidden = true;
    document.querySelector(".esri-collapse__icon").click()
    // document.querySelector("calcite-shell-panel").widthScale = "s";
    // document.querySelector("calcite-shell-panel").detachedHeightScale = "s";
  }
  else
  {
 
   if (document.getElementById('polygon-geometry-button').classList.contains('greenbutton'))
   {
  //   if (isMobile)
  //   {
  //   document.querySelectorAll(".calcitepanel").forEach((heading) => {
  //     heading.shadowRoot.querySelectorAll(".header").forEach((header) => {
  //       if (header.textContent.includes("Summary Statistics and Report"))
  //       {
        
  //       expandSymbolDiv.style.width = "20px"
  //       expandSymbolDiv.textContent = "⤢";  
  //       expandSymbolDiv.style.marginLeft = "auto";
  //       expandSymbolDiv.style.paddingRight = "23px";
  //       expandSymbolDiv.style.fontSize = "27px"; 
  //       expandSymbolDiv.style.color = "gray"; 
  //       expandSymbolDiv.style.cursor = "pointer";
  //       if(header.childNodes.length <= 5 )
  //       {
  //         header.appendChild(expandSymbolDiv);
  //       }
        
  //       header.addEventListener("click", () => {  
  //         resetToolsPanel(document, isMobile);
  //         if(header.childNodes.length > 5 )
  //         {
  //           header.removeChild(header.childNodes[5])
  //         }
  //         document.getElementById('generateReportSubdiv').style.paddingTop = "12px";
  //         document.getElementById('generateReportSubdiv').style.display =  "block"
  //       })
  //     }
  //       })
  //     })
  //  }
    // document.getElementById("esriinfo").style.display = "none"
    // document.querySelector("calcite-shell-panel").widthScale = "m";
    // document.querySelector("calcite-shell-panel").detachedHeightScale = "m";
  }
}
}
  export function resetToolsPanel(document, isMobile) {
    document.querySelectorAll(".calcitepanel").forEach((heading) => {
      heading.shadowRoot.querySelectorAll(".header").forEach((header) => {
        if (header.textContent.includes("Summary Statistics and Report"))
        {
          if(header.childNodes.length > 5 )
          {
            header.removeChild(header.childNodes[5])
          }
        }
       })}) 
       if(isMobile  == false)
       {
        document.getElementById("esriinfo").style.display = "block"
       }
      
  document.querySelector("calcite-shell-panel").widthScale = "medium-l";
  document.querySelector("calcite-shell-panel").detachedHeightScale = "l";
}
