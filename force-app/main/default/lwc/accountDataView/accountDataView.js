import { LightningElement,wire } from 'lwc';
import showAccounts from '@salesforce/apex/AccountController.showAccounts';

export default class AccountDataView extends LightningElement {
    accountsList=[];
    @wire(showAccounts) accService;
    handleClick(){
        this.accountsList=this.accService.data;
    }
}