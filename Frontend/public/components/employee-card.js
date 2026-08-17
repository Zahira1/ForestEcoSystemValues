const template = document.createElement('template');

template.innerHTML = `
<style>
  .employee-card {
    font-family: sans-serif;
    background: #f4f6f7;
    width: 250px;
    display: grid;
    grid-template-columns: 1fr;
    margin-bottom: 10px;
  }
  .avatar{
    width: 100px;
    height: 20px;
  }
</style>
<div class="employee-card">
  <img class="avatar"/>
  <div>
    <h3 class="employeeh3text"></h3>
    <div class="details">
      <p><slot name="id"/></p>
      <p><slot name="job title"/></p>
      <p><slot name="email"/></p>
      <p><slot name="phone"/></p>
    </div>
  </div>
</div>`;

class EmployeeCard extends HTMLElement{
    // we create a constructor and call the base class super() 
    //method to inherit the features of the HTMLElement class.
 constructor(){
     super();
    //  A shadow DOM is created, i.e, this.attachShadow({ mode: 'open'})
    //   and becomes the encapsulated part of our web component. 
    //   It keeps our component’s behaviour independent and from the rest of the Html.
//   shadow DOM mode open means whether you can access shadow DOM via JavaScript in your components.
     this.attachShadow({ mode: 'open'});
    //  Web Components enable us to use shadow DOM, a feature built into the browser.
    //   So if child elements are added to a shadow DOM of a component, 
    //   they are wrapped inside a shadow root.
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    //  this.shadowRoot.querySelector('h3').innerText = this.getAttribute('name');
    this.shadowRoot.querySelector('h3').innerText = "TEST FOR ADDING TEMPLATE";
     this.shadowRoot.querySelector('img').src = this.getAttribute('avatar');   
 } 

//  The web component API then gets attributes name and avatar to be displayed on the page.
// Lifecycle methods
// connectedCallback: is called when the component is inserted into an HTML document’s DOM.
 connectedCallback(){
   this.h3 = this.getAttribute("name")
   this.render();
 }

 render(){
   this.h3;
 }
}
window.customElements.define('employee-card', EmployeeCard);