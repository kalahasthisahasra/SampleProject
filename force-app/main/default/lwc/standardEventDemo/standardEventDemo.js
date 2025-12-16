import { LightningElement } from 'lwc';

export default class StandardLightningEventDemo extends LightningElement {

    clickMessage = 'Waiting for button click...';
    inputMessage = 'Waiting for input change...';

    // Click event handler
    handleClick() {
        this.clickMessage = 'Button clicked!';
    }

    // Change event handler
    handleChange(event) {
        this.inputMessage = 'You entered: ' + event.target.value;
    }
}
