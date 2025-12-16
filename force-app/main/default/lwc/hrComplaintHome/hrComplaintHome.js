import { LightningElement } from 'lwc';

export default class HrComplaintHome extends LightningElement {
    cmpForm=false;
    compMsg="";
    
    show(){
        this.cmpForm=true;
    }

    handleComplaint(event){
        let employeeName=event.detail.emp;
        let employeeComplaint=event.detail.comp;
        this.compMsg="Complaint - "+employeeComplaint+" - is registered successfully for Employee : "+employeeName;
        this.cmpForm=false;

    }

    get compRegistered(){

        return this.compMsg!="";
    }
    //rendered callback will run multiple times where connected callback can run only time so we use rendered one
    renderedCallback(){ 
        setTimeout(()=>{
            this.compMsg="";
        },5000);
    }

    handleCloseBox(event){
        if(event.detail=="close"){
            this.cmpForm=false;
        }
    }
}


