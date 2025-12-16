import { LightningElement, wire } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import ochannel from '@salesforce/messageChannel/OptionChannel__c';
import formFactor from '@salesforce/client/formFactor';

export default class HrOptionsComp extends LightningElement {
    @wire(MessageContext)
    messageContext;

    
    get SmallOrMedium() {
        return formFactor === 'Small' || formFactor === 'Medium';
    }

    get Large() {
        return formFactor === 'Large';
    }

    sendOptName(event) {
        const optName = event.target.name;
        const msgData = { opt: optName };

        publish(this.messageContext, ochannel, msgData);
    }
}
