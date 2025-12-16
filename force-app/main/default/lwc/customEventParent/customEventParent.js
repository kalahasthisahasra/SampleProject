import { LightningElement } from 'lwc';

export default class CustomEventParent extends LightningElement {
    message = 'No message received yet...';

    handleMessage(event) {
        this.message = event.detail.text;
    }
}
