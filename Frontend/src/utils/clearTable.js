import { tableClassesToRemoveValues } from './statsVariables';
export function clearTable(document)
{
      tableClassesToRemoveValues.forEach((key, index) => {
        var tableColumClass = "." + `${key}`
        const eachtableColumn = document.querySelector(tableColumClass);
        if(eachtableColumn != null && (key != "AOIUrban" || key != "AOIU"))
        {
          eachtableColumn.innerText = "";
        }
        if(eachtableColumn != null && (key == "AOIUrban" || key == "AOI" || key == "AOITotal"))
        {
          eachtableColumn.innerText = "Area Name";
        }
      })
      // if i use this then when i try to open the table it wont open, because
        // there is nothing there
    //   const modal = document.querySelector('.tableDiv');
    //   modal.classList.add('hiddenTable');
    //   modal.classList.remove('unhiddenTable');
}