import { LightningElement } from 'lwc';

export default class CustomEventChild extends LightningElement {

    sendMessage() {
        this.dispatchEvent(
            new CustomEvent('messageevent', {
                detail: { text: 'Hello Parent, this is Child!' }
            })
        );
    }
}
