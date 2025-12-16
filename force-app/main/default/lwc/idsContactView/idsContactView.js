import { LightningElement } from 'lwc';

export default class IdsContactView extends LightningElement {

    sfid="";
    show(){
        this.sfid=this.refs.CI.value;
    }
}