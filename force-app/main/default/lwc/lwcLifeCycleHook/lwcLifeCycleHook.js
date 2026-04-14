import { LightningElement } from 'lwc';

export default class LwcLifeCycleHook extends LightningElement {

    constrcuter()
    {
        super()
        console.log('This is constructor')
    }
}