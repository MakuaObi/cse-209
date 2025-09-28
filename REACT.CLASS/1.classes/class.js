// Class: A patform for making objects that have the same properties or methods.
//keyword:class
//Example:
class Bus{
    constructor(model,make,year){
        this.model = model;
        this.make = make;
        this.year = year;
    }
    displayDetails(){
        console.log('This bus is a ${this.year} ${this.make} ${this.model}.');
    }
    calculateAge(){
        const currentYear = new Date().getFullYear();
        return currentYear = this.year;
    }
    
}