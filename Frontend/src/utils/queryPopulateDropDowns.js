
function removeOptions(selectElement) {
  if (selectElement[0].options.length > 0)
  {
    var i, L = selectElement[0].options.length - 1;
    for(i = L; i >= 0; i--) {
      selectElement[0].remove(i);
    }
  }
}
//everything is populated from code now, I can put them in just one function
export function queryPopulateFromCodeDropdown(event, selectDropDown,  dropDownText, areaValuesArray) {
  removeOptions(selectDropDown);
    if(selectDropDown[0].options.length == 0)
    {
      removeOptions(selectDropDown);
      if(selectDropDown[0].options.length == 0)
      {
          selectDropDown[0].options[selectDropDown[0].options.length] = new Option(dropDownText, "");
          selectDropDown[0].options[0].setAttribute("disabled", "disabled");
          areaValuesArray.forEach(area  => {
            selectDropDown[0].options[selectDropDown[0].options.length] = new Option(area, area);
          });
      }}
}
