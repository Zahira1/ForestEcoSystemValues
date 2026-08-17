import Shepherd from 'shepherd.js'
import "/public/assets/css/sheperd-theme-custom.css";
import 'shepherd.js/dist/css/shepherd.css';
import { getTourSteps } from './tourSteps';

export default function createTour(isMobile, document, toolsExpand, layerListSlider, basemapGalleryExpand) {
	let tourSteps;
	if (isMobile) {
		var cancelDrawingText = " click on the Clear Boundary button located in the Summary Statistics and Report panel";
		document.getElementById("mobiletogglebutton").click()
		tourSteps = getTourSteps("bottom", "bottom", "bottom", "top", "bottom", "bottom", "bottom", cancelDrawingText);
	}
	else {
		var cancelDrawingText = " press the escape key (ESC) on your keyboard";
		tourSteps = getTourSteps("left", "left", "left", "right", "left", "left", "left", cancelDrawingText);
	}
	var targetid = "";
	let nextWidget;
	closeTool("Layers");
	closeTool("Stats")
	closeTool("print");
	basemapGalleryExpand.collapse()
	let tour = new Shepherd.Tour({
		useModalOverlay: true,
		defaultStepOptions: {
			cancelIcon: {
				enabled: true
			},
			highlightClass: 'highlight',
			scrollTo: { behavior: 'smooth', block: 'center' },
			when: {
			
				show() {

					targetid = this.id
					if (this.id == "step0") {
						toolsExpand.expand();

					}
					if (this.id == "step1") {

						openTool("Layers")
						// only click if not clicked before so it doesnt close
						const ulElement = document.querySelector('.esri-layer-list__list.esri-layer-list__list--independent');

						if (ulElement.firstChild.clientHeight < 50) {
							document.querySelector('.esri-layer-list__child-toggle-icon--closed').click();
							// document.querySelector('.esri-icon-sliders-horizontal').click();
							document.getElementsByClassName('esri-layer-list__item-title')[1].click();
						}
					}
				
					if (this.id == "step2") {
						toolsExpand.expand();
						  document.querySelector('#regionbtn').click();
						closeTool("Layers")
						openTool("Stats")
					}
					if (this.id == "step3") {
						// document.querySelector('#regionbtn').click();
						// document.querySelector('.output_table').innerHTML = getTable()
						closeTool("Stats")
						openTool("print")
					}
					if (this.id == "step4") {

						basemapGalleryExpand.expand()
						closeTool("print")
					}
					//basemapgallery
					if (this.id == "step5") {
					
						basemapGalleryExpand.collapse()
					}
					//search
					if (this.id == "step6") {
					
					}
					if (isMobile) {
						this.el.classList.add("shepherd-custom-left");

					}
					const currentStepElement = this.tour.currentStep.el;
					const footer = currentStepElement.querySelector('.shepherd-footer');
					const progresstext = document.createElement('span')
					progresstext.className = 'shepherd-progress-text';
					progresstext.innerText = `${this.tour.steps.indexOf(this.tour.currentStep) + 1} of ${this.tour.steps.length}`;
					footer.insertBefore(progresstext, currentStepElement.querySelector('.shepherd-button:last-child'));
					const progress = document.createElement('div');
					//create the progress bar
					const innerBar = document.createElement('span');
					//calculate the progress in percentages
					const progressPercentage = ((tour.steps.indexOf(this.tour.currentStep) + 1) / this.tour.steps.length) * 100 + '%';
					//add class to the progress holder
					progress.className = 'shepherd-progress-bar';
					//add the width dynamically
					innerBar.style.width = progressPercentage;
					//if it is only one button, expand progress holder
					if (document.getElementsByClassName('shepherd-button').length == 1) {
						progress.style.minWidth = '260px';
					}
					progress.appendChild(innerBar);
					const buttons = currentStepElement.querySelectorAll('.shepherd-button');
					const button1 = buttons[0];
					const button2 = buttons[1];
					//or:
					// const button1 = document.querySelector('.shepherd-button:nth-child(1)');
					// const button2 = document.querySelector('.shepherd-button:nth-child(2)')
					footer.insertBefore(progress, button2); // Insert "progress" element before button2
					footer.insertBefore(progress, button1.nextSibling); // Insert "progress" element after button1
					// footer.insertBefore(progress, currentStepElement.querySelector('.shepherd-button'))
				}, hide: () => {

					if (targetid == "step1") {
						document.querySelector('.esri-layer-list__child-toggle-icon--closed').click();
						document.getElementsByClassName('esri-layer-list__item-title')[1].click();
						closeTool("Layers")
					}
					if (targetid == "step4") {
						closeTool("print")
						basemapGalleryExpand.collapse()
					}
					if (targetid == "step3") {
						closeTool("print")
					}
					if (targetid == "step2") {
						closeTool("Stats")
					}
				}, cancel: () => {

					switch (targetid) {
						case "step1":
							nextWidget = "Layers";
							document.getElementsByClassName('esri-layer-list__item-title')[1].click();
							break;
						case "step2":
							nextWidget = "Stats";
							break;
						case "step3":
							break;
						case "step4":
							nextWidget = "print";
							break;
						case "step5":
							basemapGalleryExpand.collapse();
							break;
					}
					
					// this.el.classList.remove("shepherd-custom-left");
					if (nextWidget != undefined) {
						closeTool(nextWidget)
					}
				}
			}
		}
	});
	tour.on("cancel", onTourEnd);
	function onTourEnd() {
		// this is in case the user is using the help and goes back and then skip the tour
		// it will close the tools widget
		document.querySelector(`[data-action-id="Layers"]`).active = false;
		document.querySelector(`[data-panel-id="Layers"]`).hidden = true;
		basemapGalleryExpand.collapse()

	}
	for (let i = 0; i < tourSteps.length; i++) {
		tour.addStep({
			title: tourSteps[i][0],
			id: 'step' + i.toString(),
			text: tourSteps[i][3],
			arrow: false,
			attachTo: {
				element: tourSteps[i][1],
				on: tourSteps[i][2],
			},
			buttons: getButtons(tour, tourSteps, i)
		});
	}
	return tour;
}
function returnButton(Text, Action, buttons) {
	buttons.push({
		text: Text,
		classes: 'shepherd-button-secondary',
		action: Action
	})
}
function openTool(nextWidget) {
	document.querySelector(`[data-action-id=${nextWidget}]`).active = true
	document.querySelector(`[data-panel-id=${nextWidget}]`).hidden = false;
}
function closeTool(nextWidget) {
	document.querySelector(`[data-action-id=${nextWidget}]`).active = false;
	document.querySelector(`[data-panel-id=${nextWidget}]`).hidden = true;
}
function getButtons(tour, steps, i) {
	const buttons = [];
	// first tour item
	if (i == 0) {
		returnButton("Skip Tour", tour.cancel, buttons)
	}
	// for not the first or the last tour item
	if (i != (steps.length - 1) || i == (steps.length - 1)) {
		if (i > 0) {
			returnButton("Back", tour.back, buttons)
		}
	}
	// if not last one
	if (i != (steps.length - 1)) {
		{
			returnButton("Next", tour.next, buttons)
		}
	}
	// if last one
	if (i == (steps.length - 1)) {
		returnButton("Done", tour.cancel, buttons)
	}
	return buttons;
}
