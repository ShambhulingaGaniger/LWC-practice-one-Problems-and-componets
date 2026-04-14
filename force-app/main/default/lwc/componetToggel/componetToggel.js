import { LightningElement } from 'lwc';

export default class ComponetToggel extends LightningElement {
    isComp = false;

    handleToggle(event) {
        this.isComp =!this.isComp;
    }
}