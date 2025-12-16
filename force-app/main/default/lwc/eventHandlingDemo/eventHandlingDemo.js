import { LightningElement } from 'lwc';
import { createEmpApi, subscribe, onError } from 'lightning/empApi';

export default class EventHandlingDemo extends LightningElement {

    // STANDARD EVENT STATE
    standardMessage = 'Waiting for standard events...';

    // CUSTOM EVENT STATE
    customMessage = 'Waiting for custom event...';

    // PLATFORM EVENT STATE
    platformMessage = 'Not subscribed yet...';

    channelName = '/event/My_Platform_Event__e';

    /* ===========================
       1. STANDARD EVENT HANDLERS
       =========================== */

    handleClick() {
        this.standardMessage = 'Standard Click Event Triggered!';
    }

    handleDoubleClick() {
        this.standardMessage = 'Standard Double-Click Event Triggered!';
    }


    /* ===========================
       2. CUSTOM EVENT HANDLER
       =========================== */

    sendCustomEvent() {
        const evt = new CustomEvent('myevent', {
            detail: { info: 'Hello from a Custom Event!' }
        });

        // Listen to your own event
        this.dispatchEvent(evt);

        this.customMessage = 'Custom Event Fired!';
    }

    subscribePlatformEvent() {

        const empApi = createEmpApi();

        subscribe(this.channelName, -1, eventReceived => {
            this.platformMessage = 
                'Platform Event Received: ' + JSON.stringify(eventReceived.data.payload);
        });

        onError(error => {
            this.platformMessage = 'Error: ' + JSON.stringify(error);
        });

        this.platformMessage = 'Subscribed to Platform Events...';
    }
}
