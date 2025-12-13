class Charecter {
    constructor(name,hp){
        if(this.constructor === Charecter){
            throw new Error("this is an abstract class");
        }
        this.name = name;
        this.hp = hp;
    }

    attack(target){
        if(this.attack=== Charecter){
            throw new Error("this is an abstract class");
        }
    }
    defend(demage){
        if(this.defend === Charecter){
            throw new Error("this is an abstract class");
        }
    }
    isAlive(){
        if(hp > 0){
            return this.hp;
        }
    }
}

class Warrior extends Charecter{
     constructor(name, hp) {
        super(name, hp);
    }

    attack(target) {
        const damage = Math.floor(Math.random() * 10) + 5; // 5–14 damage
        console.log(`${this.name} swings a sword at ${target.name} for ${damage} damage!`);
        target.defend(damage);
    }

    defend(damage) {
        const blocked = Math.floor(Math.random() * 5); // 0–4 blocked
        const netDamage = Math.max(damage - blocked, 0);
        this.hp -= netDamage;
        console.log(`${this.name} blocks ${blocked} damage and takes ${netDamage} damage. HP left: ${this.hp}`);
    }

}


class Mage extends Charecter{

    constructor(name, hp, mana = 50) {
        super(name, hp);
        this.mana = mana;
    }

    attack(target) {
        if (this.mana >= 10) {
            const damage = Math.floor(Math.random() * 15) + 10; // 10–24 damage
            this.mana -= 10;
            console.log(`${this.name} casts a fireball at ${target.name} for ${damage} damage! Mana left: ${this.mana}`);
            target.defend(damage);
        } else {
            console.log(`${this.name} tries to cast a spell but is out of mana!`);
        }
    }

    defend(damage) {
        const shield = Math.floor(Math.random() * 8); // 0–7 blocked
        const netDamage = Math.max(damage - shield, 0);
        this.hp -= netDamage;
        console.log(`${this.name} uses magic shield to block ${shield}. Takes ${netDamage} damage. HP left: ${this.hp}`);
    }
}


class Archer extends Charecter{
    constructor(name, hp) {
        super(name, hp);
    }

    attack(target) {
        const hitChance = Math.random();
        if (hitChance > 0.3) { // 70% chance to hit
            const damage = Math.floor(Math.random() * 12) + 3; // 3–14 damage
            console.log(`${this.name} shoots an arrow at ${target.name} for ${damage} damage!`);
            target.defend(damage);
        } else {
            console.log(`${this.name} shoots an arrow at ${target.name} but misses!`);
        }
    }

    defend(damage) {
        const dodge = Math.random();
        if (dodge > 0.5) {
            console.log(`${this.name} dodges the attack!`);
        } else {
            this.hp -= damage;
            console.log(`${this.name} takes ${damage} damage. HP left: ${this.hp}`);
        }
    }

}

const warrior = new Warrior("Thor", 50);
const mage = new Mage("Gandalf", 40);
const archer = new Archer("Legolas", 45);

console.log(" Battle Start");

warrior.attack(mage);
mage.attack(warrior);
archer.attack(warrior);
mage.attack(archer);
warrior.attack(archer);
archer.attack(mage);

console.log("Battle Result");
console.log(`${warrior.name}: ${warrior.hp} HP`);
console.log(`${mage.name}: ${mage.hp} HP`);
console.log(`${archer.name}: ${archer.hp} HP`);