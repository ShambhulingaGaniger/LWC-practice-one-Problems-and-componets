import { LightningElement,api } from 'lwc';

export default class CalculationChild extends LightningElement {

    @api number1;
    @api number2;
    result;
    handleAdd(event)
    {
         this.result = parseInt(this.number1) + parseInt(this.number2);
         console.log('result',this.result);
    }
    handleSubtract(event)
    {
        this.result = parseInt(this.number1) - parseInt(this.number2);
        console.log('result',this.result);
    }
    handleMultiply(event)
    {
        this.result = parseInt(this.number1) * parseInt(this.number2);
        console.log('result',this.result);
    }
    handleDivide(event)
    {
        this.result = parseInt(this.number1) / parseInt(this.number2);
        console.log('result',this.result);
    }

    
   
}