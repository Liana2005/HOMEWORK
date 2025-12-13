
class Transport {
    constructor(name) {
        if (new.target === Transport) {
            throw new Error("Transport is an abstract class and cannot be instantiated directly.");
        }
        this.name = name;
    }

    move() {
        throw new Error("move() must be implemented.");
    }

    maxSpeed() {
        throw new Error("maxSpeed() must be implemented.");
    }

    info() {
        console.log(`${this.constructor.name} "${this.name}" → max speed: ${this.maxSpeed()} km/h`);
    }
}
const FuelMixin = Base => class extends Base {
    constructor(name) {
        super(name);
        this.fuel = 0; 
    }

    refuel(amount) {
        this.fuel += amount;
        console.log(`${this.name} refueled: +${amount}L (total ${this.fuel}L)`);
    }

    consume(amount) {
        if (this.fuel < amount) {
            console.log(`${this.name} has insufficient fuel! Need ${amount}, but only ${this.fuel}.`);
            return false;
        }
        this.fuel -= amount;
        console.log(`${this.name} consumed ${amount}L (remaining ${this.fuel}L)`);
        return true;
    }
};


class Car extends FuelMixin(Transport) {
    move() {
        if (!this.consume(5)) return;
        console.log(`${this.name} is driving on the road...`);
    }

    maxSpeed() {
        return 220;
    }
}

class Plane extends FuelMixin(Transport) {
    move() {
        if (!this.consume(30)) return;
        console.log(`${this.name} is flying in the sky...`);
    }

    maxSpeed() {
        return 900;
    }
}

class Ship extends FuelMixin(Transport) {
    move() {
        if (!this.consume(10)) return;
        console.log(`${this.name} is sailing across the sea...`);
    }

    maxSpeed() {
        return 70;
    }
}

const car = new Car("BMW");
const plane = new Plane("Boeing-747");
const ship = new Ship("Titanic II");

car.info();
plane.info();
ship.info();

console.log("REFUELING");
car.refuel(20);
plane.refuel(100);
ship.refuel(50);

console.log(" MOVING ");
car.move();
plane.move();
ship.move();