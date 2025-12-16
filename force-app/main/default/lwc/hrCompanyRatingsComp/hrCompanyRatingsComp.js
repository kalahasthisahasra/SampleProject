import { LightningElement, wire } from 'lwc';
import showRatings from '@salesforce/apex/CompanyController.showRatings';
export default class HrCompanyRatingsComp extends LightningElement {

    ratingsList=[];

    @wire(showRatings) wireFn({data,error}){ //wireFn is just name of a function

        if(data){
            this.ratingsList=data;
        }else if(error){
            console.log(error.body.message);
        }
    }
}