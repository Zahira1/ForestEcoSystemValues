import "../modules/tableStyle.css";
// to add the icon to the button
{/* <div aria-hidden="true" class="icon-container">
<calcite-icon class="calciteiconcolor" aria-hidden="true" icon="file-report" scale="m">
</calcite-icon><div class="slot-container">
</div> */}

export  function tableHTML() {
    const el = `
    <calcite-tabs>

    <calcite-tab-nav style="hidden;" slot="tab-nav" class="calcitetabnav">
    <calcite-tab-title  id="urbanTab"  class="tabtitle urban selected">Urban</calcite-tab-title>
    <calcite-tab-title id="ruralTab"  class="tabtitle rural">Rural</calcite-tab-title>
    <calcite-tab-title id="totalTab"  class="tabtitle total">Total</calcite-tab-title>
    </calcite-tab-nav>
    <calcite-tab class="calcitetab calcitetaburban" style="overflow: hidden;">
<table class="table urbantable ">
</tr>
<td colspan="2" class="AOIUrban centeredBoldBigTableText">Selected Area</td>
</tr>
</tr>

<tr>
<td class="onlyGray bolded">Area</td>
<td class="onlyGray bolded valuesColumn">Acres</td>
</tr>
<tr>
<td>Total</td>
<td class="uAcres valuesColumn"></td>
</tr>
<tr>
<td>Urban Tree Canopy</td>
<td class="uCanopyAcres valuesColumn"></td>
</tr>
<tr>
<td class="onlyGray bolded">Ecosystem Service</td>
<td class="onlyGray bolded valuesColumn"> Dollars/year</td>
</tr>
<tr>
<td>Biodiversity</td>
<td class="uBiodiversity valuesColumn"></td>
</tr>
<tr>
<td>Climate</td>
<td class="uClimate valuesColumn"></td>
</tr>
<tr>
<td>Cultural</td>
<td class="uCultural valuesColumn"></td>
</tr>
<tr>
<td>Economic</td>
<td class="uEconomic valuesColumn"></td>
</tr>
<tr>
<td>Human Health</td>
<td class="uHumanHealth valuesColumn"></td>
</tr>
<tr>
<td>Watershed</td>
<td class="uWatershed valuesColumn"></td>
</tr>
<tfoot class="tablefooter">
<tr>
<td class="totalColumn">TOTAL</td>
  <td class="totalColumn uTotal valuesColumn"></td>
</tr>
</tfoot>
</table>
    </calcite-tab >
    <calcite-tab  class="calcitetab calcitetabrural" style="overflow: hidden;">
    
    <table class="table ruraltable">
    </tr>
<td colspan="2" class="AOI centeredBoldBigTableText">Selected Area</td>
</tr>
<tr>
<td class="onlyGray bolded">Area</td>
<td class="onlyGray bolded valuesColumn">Acres</td>
</tr>
<tr>
<td>Total</td>
<td class="rAcres valuesColumn"></td>
</tr>
<tr>
<td>Forestland</td>
<td class="rForestAcres valuesColumn"></td>
</tr>
<tr>
<td class="onlyGray bolded">Ecosystem Service</td>
<td class="onlyGray bolded valuesColumn"> Dollars/year</td>
</tr>
<tr>
<td>Biodiversity</td>
<td class="rBiodiversity valuesColumn"></td>
</tr>
<tr>
<td>Climate</td>
<td class="rClimate valuesColumn"></td>
</tr>
<tr>
<td>Cultural</td>
<td class="rCultural valuesColumn"></td>
</tr>
<tr>
<td>Watershed</td>
<td class="rWatershed valuesColumn"></td>
</tr>
<tfoot class="tablefooter">
<tr>
<td class="totalColumn">TOTAL</td>
  <td class="totalColumn rTotal valuesColumn"></td>
</tr>
</tfoot>
</table>

    </calcite-tab>


  <calcite-tab  class="calcitetab calcitetabtotal" style="overflow: hidden;">
    
    <table class="table totaltable">
    </tr>
<td colspan="2" class="AOITotal centeredBoldBigTableText">Selected Area</td>
</tr>
<tr>
<td class="onlyGray bolded">Area</td>
<td class="onlyGray bolded valuesColumn">Acres</td>
</tr>
<tr>
<td>Total</td>
<td class="totalAcres valuesColumn"></td>
</tr>
<tr>
<td>Forestland</td>
<td class="rTotalForestAcres valuesColumn"></td>
</tr>
<tr>
<td>Urban Tree Canopy</td>
<td class="uTotalCanopyAcres valuesColumn"></td>
</tr>
<tr>
<td class="onlyGray bolded">Ecosystem Service</td>
<td class="onlyGray bolded valuesColumn"> Dollars/year</td>
</tr>

<tr>
<td>Biodiversity</td>
<td class="Biod_totalDollars valuesColumn"></td>
</tr>
<tr>
<td>Climate</td>
<td class="Clim_totalDollars valuesColumn"></td>
</tr>
<tr>
<td>Cultural</td>
<td class="Cult_totalDollars valuesColumn"></td>
</tr>
<tr>
<td>Economic</td>
<td class="Econ_totalDollars valuesColumn"></td>
</tr>
<tr>
<td>Human Health</td>
<td class="Huma_totalDollars valuesColumn"></td>
</tr>

<tr>
<td>Watershed</td>
<td class="Wate_totalDollars valuesColumn"></td>
</tr>
<tfoot class="tablefooter">
<tr>
<td class="totalColumn">TOTAL</td>
  <td class="SumDollars totalColumn valuesColumn"></td>
</tr>
</tfoot>
</table>
    </calcite-tab>
   </calcite-tabs>
`
    return el
}