
const Flyable = Base => class extends Base {
    fly() {
        console.log(`${this.species} is flying!`);
    }
};

const Swimmable = Base => class extends Base {
    swim() {
        console.log(`${this.species} is swimming!`);
    }
};


class Animal {
    constructor(species) {
        this.species = species;
    }
}


class Duck extends Swimmable(Flyable(Animal)) {
    constructor() {
        super("Duck");
    }
}


class Penguin extends Swimmable(Animal) {
    constructor() {
        super("Penguin");
    }
}


class Eagle extends Flyable(Animal) {
    constructor() {
        super("Eagle");
    }
}
const duck = new Duck();
const penguin = new Penguin();
const eagle = new Eagle();

console.log("\n--- DUCK ---");
duck.fly();   
duck.swim();  

console.log("\n--- PENGUIN ---");
penguin.swim();  
console.log("penguin.fly exists?", typeof penguin.fly);  

console.log("\n--- EAGLE ---");
eagle.fly();  
console.log("eagle.swim exists?", typeof eagle.swim);    