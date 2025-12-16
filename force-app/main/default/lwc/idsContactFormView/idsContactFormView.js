import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import fn from '@salesforce/schema/Contact.FirstName';
import ln from '@salesforce/schema/Contact.LastName';
import em from '@salesforce/schema/Contact.Email';
export default class IdsContactFormView extends LightningElement {

    conFields=[fn,ln,em];
    
    handleSuccess(event){
        let sfid=event.detail.id;
        let ev=new ShowToastEvent({title:"Record created with ID"+sfid, variant:"success"});
        this.dispatchEvent(ev);
    }

}