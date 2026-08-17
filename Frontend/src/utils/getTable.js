import { tableHTML }  from '../modules/tableComponent';

export default function getTable(isMobile)
{
 // step 2 - create variable and call the function exported in tableComponent.js that return the calcite tabs and tables
 const table = tableHTML()
 // step 3 - add the tabs and tables returned from the function to a variable, within a div
 // add it using a template literal
   const tableComponent = `<div>
       ${table}
   </div>`
 //step 4 - return this variable to the the step 1 and it will populate 
 // the inner html of main table component (output_table) in index.html

 setTimeout(function()
{    
 
  if (document.querySelector(".calcitetabnav").shadowRoot != null)
  {


    if ( document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav-active-indicator") != undefined)
     {
      document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav-active-indicator-container").style.background = "transparent";

    document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav-active-indicator").style.background = "transparent";
    document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav").style.display = "block";
    if(!isMobile)
    {
      // document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav").style.height = "55px";
    }
   
    document.querySelector("calcite-tab-nav").shadowRoot.querySelector(".tab-nav").style.overflow = "hidden";

  }
     if (document.querySelector("#urbanTab").shadowRoot.querySelector(".container--has-text") != undefined)
     {
     // to remove the blue border and increase the font size
      document.querySelector("#urbanTab").shadowRoot.querySelector(".container--has-text").style.outline = "none"
      document.querySelector("#ruralTab").shadowRoot.querySelector(".container--has-text").style.outline = "none"
    document.querySelector("#totalTab").shadowRoot.querySelector(".container--has-text").style.outline = "none"
      document.querySelector("#urbanTab").shadowRoot.querySelector(".container--has-text").style.fontSize = "19px";
      document.querySelector("#ruralTab").shadowRoot.querySelector(".container--has-text").style.fontSize = "19px";
      document.querySelector("#totalTab").shadowRoot.querySelector(".container--has-text").style.fontSize = "19px";
     }
  }
},1000);
   return tableComponent
}