
export function showSpinner(document, imageName) {
  $('#loadingMainDiv').show();
  $('#loading-text').show();
  document.getElementById('loading-image').src = "assets/images/" + imageName + ".gif";
  $('#loading-image').show();
  document.getElementById('loading-image').src = "assets/images/" + imageName + ".gif";
  document.getElementById('loading-text').innerText = "Processing..."
}
export function hideSpinner(document) {
 $('#loadingMainDiv').hide();
 $('#loading-text').hide();
  document.getElementById('loading-image').removeAttribute('src', '');
}
