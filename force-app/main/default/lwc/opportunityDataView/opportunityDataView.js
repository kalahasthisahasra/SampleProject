import { LightningElement } from 'lwc';
import showOpps from '@salesforce/apex/OpportunityController.showOpps';

export default class OpportunityDataView extends LightningElement {
    oppList = [];
    spinnerStatus = false;

    show() {
        this.spinnerStatus = true; // show spinner

        showOpps()
            .then(result => {
                this.oppList = result;
            })
            .catch(error => {
                console.error(error);
            })
            .finally(() => {
                this.spinnerStatus = false; // hide spinner
            });
    }
}
