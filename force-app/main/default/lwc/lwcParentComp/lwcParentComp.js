import { LightningElement } from 'lwc';

export default class LwcParentComp extends LightningElement {
    
    childCompStatus=false;
    
    show(){
        this.childCompStatus=true;
    }
    remove(){
        this.childCompStatus=false;
    }   
    
}