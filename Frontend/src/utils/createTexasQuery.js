export function createTexasQuery(countiesLayer, graphicArray)
{
  var texasQuery = countiesLayer.findSublayerById(4).createQuery();
  texasQuery.outFields = [ "*" ];
  texasQuery.returnGeometry = true;      
  texasQuery.spatialRelationship = 'intersects';
  texasQuery.geometry = graphicArray[0].geometry
  return texasQuery

}