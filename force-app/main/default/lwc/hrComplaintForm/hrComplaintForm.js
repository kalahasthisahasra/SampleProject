import { LightningElement } from 'lwc';

export default class HrComplaintForm extends LightningElement {
    validateForm(){
        if(this.refs.T1.validity.valid && this.refs.T2.validity.valid){ //if those controls dont have any errors
            this.refs.B1.disabled = false;
        }
        else{
            this.refs.B1.disabled = true;
        }
    }
    submitForm(){

        let empName=this.refs.T1.value;
        let empComplaint=this.refs.T2.value; 
        
        const cmpMsg={"emp":empName,"comp":empComplaint};

        let ev=new CustomEvent("complaint",{detail:cmpMsg});
        this.dispatchEvent(ev);
        
    }

    close(){
        let ev=new CustomEvent("closebox",{detail:"close"});
        this.dispatchEvent(ev);
    }
   
}