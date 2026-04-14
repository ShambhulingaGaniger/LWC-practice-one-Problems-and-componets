import { LightningElement } from 'lwc';

export default class RederingExample extends LightningElement {
    arr=[]
    ob=[
        {
            id:1,
            name:"shambhu",
            col:"BEC"

        },
        {
            id:2,
            name:"king",
            col:"JNU"
        }
    ]
    constructor()
    {
    super()
    this.arr.push("shambhu")
    this.arr.push("shiva")
    this.arr.push("akshay")
    this.arr.push("this is ")
    }
}