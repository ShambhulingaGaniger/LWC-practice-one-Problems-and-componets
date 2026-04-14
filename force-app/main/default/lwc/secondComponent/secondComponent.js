import { LightningElement,api } from 'lwc';

export default class SecondComponent extends LightningElement {

    @api displayData;
    @api user;
}