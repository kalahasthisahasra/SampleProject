import { LightningElement } from 'lwc';

export default class LwcChildComp extends LightningElement {

    constructor(){
        super(); //used to link the child component to the parent component
        alert("Constructor of Child Component Called");
    }

    //lifecycle hook methods connected, rendered, disconnected
    connectedCallback(){
        alert("Connected Callback of Child Component Called");
    }
    renderedCallback(){
        alert("Rendered Callback of Child Component Called");
    }
     
    disconnectedCallback(){
        alert("Disconnected Callback of Child Component Called");  
    }
}