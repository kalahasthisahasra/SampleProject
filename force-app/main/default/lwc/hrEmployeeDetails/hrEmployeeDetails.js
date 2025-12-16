import { LightningElement,track } from 'lwc';
import showEmployees from '@salesforce/apex/EmployeeController.showEmployees';
import {NavigationMixin} from 'lightning/navigation';
import deleteEmpRating from '@salesforce/apex/EmployeeController.deleteEmpRating';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
//here we need inheritate he navigation mixin to this cls we use multi-level inheritance
//lightning element is the base class for all the lwc so here we using A->B and B->C
export default class HrEmployeeDetails extends NavigationMixin(LightningElement) {

    @track employeeList=[]; //employee list keep changing so we use track
    
    renderedCallback(){
        showEmployees()
        .then(result=>{
            for(let i=0;i<result.length;i++){
                result[i].ratingname=result[i].CompanyRating__r.Name;
                result[i].bonusval=(result[i].Compensation__c*result[i].CompanyRating__r.Bonus__c)/100;
                result[i].finalpay=result[i].Compensation__c+result[i].bonusval;
            }
            this.employeeList=result;
        })
        .catch(error=>{
            console.log(error.body.message);
        });
    }

    handleRowAction(event){
        let tabrowid=event.detail.row.Id;
        
        if(event.detail.action.name=="Edit"){
            let pageRef={
                type:"standard__recordPage",
                attributes:{
                    recordId:tabrowid,
                    "actionName":"edit"
                }}
                this[NavigationMixin.Navigate] (pageRef);
                //we are navigating Navigate method in navigationmixin using this
        }
        if(event.detail.action.name=="Delete"){
            deleteEmpRating({"emprecid":tabrowid})
            .then(result=>{
                let ev=new ShowToastEvent({title:result,variant:"success"});
                this.dispatchEvent(ev);
                
            })
            .catch(error=>{
                console.log(error.body.message);
            });
        }
    }
    //representing required columns in the table
    tabcols=[
        {label:"Employee Name",fieldName:"Name",type:"text"},
        {label:"Compensation",fieldName:"Compensation__c",type:"currency"},
        {label:"Rating",fieldName:"ratingname",type:"text"},
        {label:"Bonus",fieldName:"bonusval",type:"currency"},
        {label:"Final Pay",fieldName:"finalpay",type:"currency"},
        {
            type:"action",
            typeAttributes:{rowActions:[{"label":"Edit","name":"Edit"},{"label":"Delete","name":"Delete"}]}
        }


    ];
}