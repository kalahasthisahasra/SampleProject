import { LightningElement } from 'lwc';
import imglogo from '@salesforce/resourceUrl/logo';
import snd from '@salesforce/resourceUrl/hrsoundfile';


export default class HrHomeComp extends LightningElement {

    appLogo=imglogo;
    appSnd=snd;

    playSound(){
        let audioTag=this.refs.AT;
        audioTag.src=this.appSnd;//binding
        audioTag.play(); // play() - in-built function
    }
}