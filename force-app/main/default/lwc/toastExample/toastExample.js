import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class ToastVariantsExample extends LightningElement {

    showSuccessToast() {
        this.showToast('Success!', 'This is a success message.', 'success');
    }

    showWarningToast() {
        this.showToast('Warning!', 'This is a warning message.', 'warning');
    }

    showErrorToast() {
        this.showToast('Error!', 'This is an error message.', 'error');
    }

    showToast(title, message, variant) {
        const event = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant,
            mode: 'dismissable'
        });
        this.dispatchEvent(event);
    }
}
