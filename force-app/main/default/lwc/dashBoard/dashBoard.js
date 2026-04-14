import { LightningElement, api, wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';

// Fields to fetch
const FIELDS = [
    'Opportunity.Name',
    'Opportunity.CloseDate',
    'Opportunity.Remainid_Days__c'
];

export default class DashBoard extends LightningElement {

    @api recordId;   // auto provided

    opportunity;
    error;

    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    wiredOpp({ data, error }) {
        if (data) {
            this.opportunity = data;
            this.error = undefined;
            console.log('LDS Data:', data);
        } else if (error) {
            this.error = error;
            this.opportunity = undefined;
            console.error('Error:', error);
        }
    }

    // getters (clean access)
    get name() {
        return this.opportunity?.fields?.Name?.value;
    }

    get closeDate() {
        return this.opportunity?.fields?.CloseDate?.value;
    }

    get daysLeft() {
        return this.opportunity?.fields?.Remainid_Days__c?.value;
    }
}