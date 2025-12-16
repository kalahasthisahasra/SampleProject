import { LightningElement, wire, track } from 'lwc';
import showAccountsByType from '@salesforce/apex/AccountController.showAccountsByType';

export default class AccountsDataView1 extends LightningElement {
    @track accountsList = [];
    accType = 'Customer - Channel';

    // Called on input change
    handleTypeChange(event) {
        this.accType = event.target.value; // Updates accType, wire will refresh
    }

    @wire(showAccountsByType, { iType: '$accType' }) accWireFn({ data, error }) {
        if (data) {
            this.accountsList = data;
        } else if (error) {
            console.error(error.body.message);
        }
    }
}