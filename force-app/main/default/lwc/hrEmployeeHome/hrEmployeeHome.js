import { LightningElement } from 'lwc';

export default class HrEmployeeHome extends LightningElement {

    standardHome=true;
    newEmpRating=false;
    empDetails=false;

    chooseMenu(event){
        if(event.target.label=="Add Employee Rating"){
            this.standardHome=false;
            this.newEmpRating=true;
            this.empDetails=false;
        }
        else if(event.target.label=="Display Employee Rating"){
            this.standardHome=false;
            this.newEmpRating=false;
            this.empDetails=true;
        }
        else{
            this.standardHome=true;
            this.newEmpRating=false;
            this.empDetails=false;
        }
        
}
}