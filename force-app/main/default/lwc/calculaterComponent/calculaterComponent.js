import { LightningElement } from 'lwc';

export default class CalculaterComponent extends LightningElement {
    number1;
    number2;
    
    handleFirstNumberChange(event)
    {
      this.number1 = event.target.value;
    }
    handleSecondNumberChange(event)
    {
       this.number2 = event.target.value;
       console.log('number2',this.number2);
    }
    
}