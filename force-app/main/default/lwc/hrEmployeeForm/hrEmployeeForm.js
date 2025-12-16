import { LightningElement } from 'lwc';
import ename from '@salesforce/schema/CompanyEmployee__c.Name';
import ecomp from '@salesforce/schema/CompanyEmployee__c.Compensation__c';
import erating from '@salesforce/schema/CompanyEmployee__c.CompanyRating__c';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

//if formFields collection are changing then we can use tracking(@track) here

export default class HrEmployeeForm extends LightningElement {
    
    formFields=[ename,ecomp,erating];

    handleSuccess(event){

        let recid=event.detail.id;
        let ev=new ShowToastEvent({title:"Employess Rating successfully Entered with ID"+recid,variant:"success"});

        this.dispatchEvent(ev); //send it to the parent component
    }
}