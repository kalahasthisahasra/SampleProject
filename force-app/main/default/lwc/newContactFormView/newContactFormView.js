import { LightningElement } from 'lwc';
import loadContact from '@salesforce/apex/ContactController.loadContact';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class NewContactFormView extends LightningElement {

    conObj=null;

    handleLoad(){
        let cfname=this.refs.FN.value;
        let clname=this.refs.LN.value;
        let cemail=this.refs.EM.value;
        loadContact({"ifname":cfname,"ilname":clname,"iemail":cemail})
        .then(result=>{
            this.conObj=result;

            let ev=new ShowToastEvent({title:"Contact Added Successfully",variant:'success'});
            this.dispatchEvent(ev);
            this.clearFields()
            
        }).catch(error=>{
            let ev=new ShowToastEvent({title:error.body.message,variant:'error'});
            this.dispatchEvent(ev);
            this.conObj=null;
        });
    }

    clearFields(){
        let frmFields=this.template.querySelectorAll('lightning-input');
            for(let i=0;i<frmFields.length;i++){
                frmFields[i].value="";
            }
    }

    get contactFound(){
        return this.conObj!=null;
    }
}