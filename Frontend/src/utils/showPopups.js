import Swal from 'sweetalert2'
import createTour from './createTour.js';
export function showPopups(topLinks, TargetName, isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand)
{
    if (TargetName == "Disclaimer" || TargetName == "About")
    {
    if (TargetName == "Disclaimer")
{
    var html =  "<span style='padding-top: 1px; font-size: 13px'>TEXAS A&amp;M FOREST SERVICE MAKES NO WARRANTIES OR GUARANTEES, EITHER EXPRESSED OR IMPLIED, AS TO THE COMPLETENESS, ACCURACY, OR CORRECTNESS OF THE DATA PORTRAYED IN THIS PRODUCT NOR ACCEPTS ANY LIABILITY \
    ARISING FROM ANY INCORRECT, INCOMPLETE, OR MISLEADING INFORMATION CONTAINED THEREIN. ALL INFORMATION, DATA, AND DATABASES ARE PROVIDED “AS IS” WITH NO WARRANTY, EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO FITNESS FOR A PARTICULAR PURPOSE.</span> \
    <br> \
    <span style='padding-top: 1px; font-size: 13px'>Users should also note that property boundaries included in any product do not represent an on-the-ground survey suitable for legal, engineering, or surveying purposes. They represent only approximate relative locations.</span> \
    <br> \
    <span style='padding-top: 1px; font-size: 13px'>By accessing this website and/or data contained within the databases, you hereby release Texas A&M Forest Service and its employees, agents, contractors, and suppliers from any and all responsibility and liability associated with its use. In no event shall Texas A&M Forest Service or its officers or employees be liable for any damages arising in any way out of the use of the website or use of the information contained in the databases herein, including, but not limited to the Texas Forest Information products.</span>"
}
else
{
  var ecoUrl = "https://tfsweb.tamu.edu/EcosystemServices/"
    var html =  "<span style='padding-top: 1px; font-size: 15px'>The Forest Ecosystem Values application \
    in the Texas Forest Information Portal (<a href='https://texasforestinfo.tamu.edu/' target='_blank' style='color: blue !important'>TexasForestInfo.com</a>) \
    provides an estimate of the economic values of several non-market ecosystem services provided by the forests \
     in Texas. Urban values are available for biodiversity, climate, cultural, economic, human health, \
     and watershed services. Rural values cover biodiversity, climate, cultural, and watershed services. \
     The estimates are based on resource analysis, existing literature, and non-market valuation techniques,\
      considering forests defined by Forest Inventory and Analysis (FIA) in rural areas and tree cover in urban areas. \
      Please note that these estimates are conservative and represent only a portion of the forest's overall \
       ecosystem services within the area of interest. All urban and rural values are reported in 2020 US dollars.<br>\
       </span><span  style='padding-top: 1px; font-size: 15px'>\
        For more information go to our <a  href='" + ecoUrl + "' target='_blank' style='color: blue !important'>Ecosystem Services Data & Analysis</a>\
         page. You can also download these two reports:<br>\
         <div style='margin-top: 10px;'>\
<a href='https://tfsweb.tamu.edu/uploadedFiles/TFSMain/Data_and_Analysis/Contact_Us(3)/TexasStatewideAssessmentofUrbanForestEcosystemServices.pdf' target='_blank' style='color: blue !important'>Texas Statewide Assessment of Urban Forest Ecosystem Services (April 2022)</a></div>\
           <div style='margin-top: 8px;'>\
        <a href='https://tfsweb.tamu.edu/uploadedFiles/TFSMain/Data_and_Analysis/Contact_Us(3)/Ecosystem%20Services%20-%20TX%20Statewide%20Assessment.pdf' target='_blank' style='color: blue !important'>Texas Statewide Assessment of Forest Ecosystem Services (October 2013)</a></div>\
         </span>"
}
    topLinks.forEach((link) => { // Loop through each button
        link.addEventListener('click', () => {
           Swal.fire({
           
            didOpen: () => {
              const swalPopup = document.querySelector('.swal2-popup'); // Get the modal
              if (swalPopup) {
                swalPopup.scrollTop = 0; // Scroll the popup itself to the top
              }
            },
            showCloseButton: true,
             title: TargetName,
             allowOutsideClick: false,
             customClass: {
               htmlContainer: 'swalhtmlcontainerAboutAndDisclaimer',
                popup:"swal2-about-popup"
             },
             html: html
             });
         })
       });
    }
    function startTour()
    {
      let tour =  createTour(isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand)
      tour.start()
    }
    if (TargetName == "Tour")
{
topLinks.forEach((link) => { // Loop through each button
 if (link.innerHTML == "Help")
 {
  link.addEventListener('click', () => {
 startTour();
    });
  }
   });
  
}
if (TargetName == "TourFromLayersPopup")
{
  startTour();

}

}

