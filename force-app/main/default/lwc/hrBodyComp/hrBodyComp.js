import { LightningElement, wire } from 'lwc';
import ochannel from '@salesforce/messageChannel/OptionChannel__c';
import { subscribe, MessageContext } from 'lightning/messageService';

export default class HrBodyComp extends LightningElement {

    @wire(MessageContext) pageCache;

    hrOption="home"; //making default option to home so that when we can home page default
    connectedCallback(){
        if(this.pageCache!=null){
            subscribe(this.pageCache,ochannel,(msgData=>{this.processData(msgData)} ));
        }
    }

    processData(msgData){
        this.hrOption=msgData.opt;
    }

    get SHOW_HOME(){
        return this.hrOption=="home";
    }

    get SHOW_RATINGS(){
        return this.hrOption=="ratings";
    }

    get SHOW_EMPLOYEES(){
        return this.hrOption=="employees";
    }
}