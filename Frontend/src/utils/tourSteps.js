

export function getTourSteps(actionposition, layersposition, statsposition, tableposition, printposition, basemapposition, searchposition, cancelDrawingText) {
    const cssClassShapefile = 'shapefile';
    const cssClassShapefileFootNote ='shapefilefootnote'
    const cssClassDraw = 'draw';
    const cssClassSubTitle = 'subtitle';
    const toolbarMessage = "<p>Click on the icons to access tools for viewing map layers, generating statistical tables, creating reports, and printing maps.</p>"
    const layersMessage = "<p>Explore map layers grouped by themes. Click on the right triangle arrow icon to expand the layer group and display the names of the layers. Toggle the visibility of each individual layer by clicking on their title. When the layer is visible a legend is displayed.</p>" +
    "<p>Click on the filter icon positioned to the right of layer group title, to reveal a slider to help control the level transparency of the visible layer in the layer group.</p> </p>";
    // The statsMessage string is now enclosed within backticks (``) to enable the use of template literals. 
    const statsMessage = `<p><ul>
    <li>Select, draw, or upload an area of interest.</li>
    <li>Calculate summary statistics.</li>
    <li>Create a PDF report.</li>
    <li>Clear the boundary if needed.</li>
  </ul></p>
  <p class="${cssClassSubTitle}">To draw or upload a custom area:</p>
  <p class="${cssClassDraw}">Draw</p>
  <ol>
    <li>Click on the Draw button.</li>
    <li>Click on the Draw Boundary icon button.</li>
    <li>Move the cursor to the map and use the cursor to add points along the boundary, following the changes in direction.</li>
    <li>Repeat this process until the entire boundary is drawn.</li>
    <li>Double-click to add the final point and complete the drawing. To cancel the drawing before completion,  ${cancelDrawingText}</li>
  </ol>
  <p class="${cssClassShapefile}">Shapefile</p>
  <ol>
    <li>Click on the Shapefile button.</li>
    <li>Either click on the upload button and select a zip file from your computer or drag a zip file directly into the dropping area.</li>
  </ol>
  <p>Once statistics are calculated for an interest area, the table will display the economic values of various ecosystem services. You can explore the detailed breakdown of urban and rural values by clicking on each respective tab.</p>
  <p class="${cssClassShapefileFootNote}">* When loading a shapefile, please ensure that it is in the form of a single zip file.</p>`;
const printMessage = "<p>Export your map to PDF or JPEG file, including the selected basemap, and optionally, a map layer with its legend and a boundary, if visible.</p>";
// const tableMessage = "<p>Once statistics are calculated for an interest area, a table will display the economic values of various ecosystem services. You can explore the detailed breakdown of urban and rural values by clicking on each respective tab.</p>"
const basemapMessage = "<p>The Basemap Gallery offers a variety of basemaps that appear when selected.</p>"
const searchMessage = "<p>Use the Search tool to locate addresses, place names, and coordinates in decimal degrees.</p><p>For coordinates, enter them in the format Lat, Lon. If any coordinate exceeds 90 degrees, enter it as Lon, Lat. In case the coordinate is less than 90 degrees, use the format Lon, Lat. Omit the comma if desired.</p>"
const  tourSteps = [
    ["Action Toolbar" ,document.getElementById("calciteactionbar"), actionposition, toolbarMessage],
   ["Map Layers", document.querySelector(".esri-layer-list"), layersposition, layersMessage],
    ["Sumary Statistics and Reports", document.querySelector('calcite-panel[data-panel-id="Stats"]'), statsposition, statsMessage],
    // ["Summary Table",document.getElementById("mainTableDiv"), tableposition, tableMessage],
    ["Export", document.querySelector('calcite-panel[data-panel-id="print"]'), printposition, printMessage],
    ["Basemap Gallery", document.querySelector("#basemapExpand_controls_content"), basemapposition, basemapMessage],
    ["Search", document.querySelector(".esri-search__container"), searchposition, searchMessage]
]
return tourSteps;
}
