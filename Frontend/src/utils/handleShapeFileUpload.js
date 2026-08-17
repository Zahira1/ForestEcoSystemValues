import {uploadShapefile} from './uploadShapefile'
import * as JSZip from 'jszip';
export default function handleShapeFileUpload(countiesLayer, isMobile, uploadForm, filedrag, sketchViewModel, event, sketchLayer, view, map, document, featureLayer, LayerListWidget, polygonSymbol)
{
  function handleFileUpload(event) {
    if (event.type == "change") {
      if (event.srcElement.files.length == 1)
      {
        
        if (event.srcElement.files[0].type.includes("zip")) {
        const maxSize = 2*1024*1024*1024; // 2GB in bytes
        const file = event.target.files[0];
        if (file.size < maxSize) {
        const blob = new Blob([file], { type: file.type });
        blob.arrayBuffer()
        .then(buffer => {
          JSZip.loadAsync(buffer).then(function (zip) {
            const requiredExtensions = ['shp', 'shx', 'dbf', 'prj'];
          //  iterate over the required extensions to check if at least one file with each
          // extension exists in the zip using the some method.
            const containsRequiredFiles = requiredExtensions.every(extension =>
              Object.keys(zip.files).some(filename => filename.toLowerCase().endsWith(`.${extension}`))
            );
            if (containsRequiredFiles) {
             uploadShapefile(countiesLayer, isMobile, sketchViewModel, event, sketchLayer, view, map, document, featureLayer, LayerListWidget, polygonSymbol);
            } else {
             noValidFile()
            }
          });
                    })
                  }
                  else
                  {
                 
         document.getElementById("upload-status").innerHTML = '<span class="uploadStatusMessage" style="color:red">File size exceeds 2GB limit</span>';  
                  }
        }
        else
            {
              noValidFile()
            }
       
      }
     else {
        noValidFile()
      }
      setTimeout(() => {
        event.target.value = '';
      }, 500);
      
    }
  }

function FileDropHandler(event) {
event.dataTransfer.dropEffect = 'move';
      if (event.dataTransfer.items.length == 1)
      {
        if (event.dataTransfer.items[0].type.includes("zip")) {
        }
        else
        {
          noValidFile()
        }
      }
        if (event.dataTransfer.items.length != 1)
      { 
        noValidFile()
      }
}
    function dragOver(e) {
      e.dataTransfer.dropEffect = "move";
      if (!e.dataTransfer.items[0].type.includes("zip")) {
        noValidFile()
      }
     
    }

  function noValidFile()
  {

    document.getElementById("upload-status").innerHTML =
    '<span class="uploadStatusMessage" style="color:red">This is not a valid file. Add shapefile required files in one single .zip file</span>';   
  }
  function handleDragOver(event) {

    filedrag.classList.add("drop-target"); 
  }
  
  function handleDragLeave(event) {
    filedrag.classList.remove("drop-target"); 
  }
  
  function handleDrop(event) {

    filedrag.classList.remove("drop-target"); 
    // Process the dropped files
  }
  var uniqueElementsDiv = document.getElementById("uniqueElementsDiv");
  if (window.File && window.FileList && window.FileReader) {
    document.getElementById("uploadForm").addEventListener("drop", FileDropHandler, false);
    uploadForm.addEventListener("change", handleFileUpload);
    uploadForm.addEventListener("dragover", dragOver);
   filedrag.addEventListener("dragover", handleDragOver);
filedrag.addEventListener("dragleave", handleDragLeave);
filedrag.addEventListener("drop", handleDrop);
  }

}
