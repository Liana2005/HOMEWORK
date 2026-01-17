

/*class Bird {
  fly() {
    console.log("Flying");
  }
}

class Penguin extends Bird {
  fly() {
    throw new Error("Penguins can't fly");
  }
}
// bad example for Liskov*/


class Bird {
    eat(){
        console.log("eating...")
    }
}

const Fly = (Base) => 
    class   extends Base {
        flying(){
            console.log("flying...")
        }
    }

class Penguin extends Bird {
    eat(){
        console.log("Penguin is eating...")

    }
}

class Parrot extends Fly(Bird){
    eat(){
        console.log("Parrot is earing...")
    }

    flying(){
        console.log("Parrot is flying...")
    }

}

const parrot = new Parrot();
const penguin = new Penguin();

parrot.eat();
parrot.flying();
penguin.eat();