import { LightningElement, api } from 'lwc';

export default class EmployeeComp extends LightningElement {
    @api empNumber="1001";
    @api empName='Kala';
    @api empSalary=9000;
    @api empDesignation='Developer';
    @api empJoinDate=new Date(2021,8,12);

    get lowerCharge(){
        return this.empSalary<5000;
    }
    get mediumCharge(){
        return this.empSalary>=5000 && this.empSalary<10000;
    }
}