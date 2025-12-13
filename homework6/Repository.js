
class Repository {
    constructor() {
        if (new.target === Repository) {
            throw new Error("Repository is an abstract class and cannot be instantiated.");
        }

       
        this.items = [];

        if (this.add === Repository.prototype.add) {
            throw new Error(`${this.constructor.name} must implement add()`);
        }
        if (this.remove === Repository.prototype.remove) {
            throw new Error(`${this.constructor.name} must implement remove()`);
        }
        if (this.find === Repository.prototype.find) {
            throw new Error(`${this.constructor.name} must implement find()`);
        }
        if (this.findAll === Repository.prototype.findAll) {
            throw new Error(`${this.constructor.name} must implement findAll()`);
        }
    }

    add(item) {
        throw new Error("add() must be implemented.");
    }

    remove(id) {
        throw new Error("remove() must be implemented.");
    }

    find(id) {
        throw new Error("find() must be implemented.");
    }

    findAll() {
        throw new Error("findAll() must be implemented.");
    }
}


class UserRepository extends Repository {
    add(user) {
        this.items.push(user);
    }

    remove(id) {
        this.items = this.items.filter(u => u.id !== id);
    }

    find(id) {
        return this.items.find(u => u.id === id);
    }

    findAll() {
        return [...this.items];
    }
}


class ProductRepository extends Repository {
    add(product) {
        this.items.push(product);
    }

    remove(id) {
        this.items = this.items.filter(p => p.id !== id);
    }

    find(id) {
        return this.items.find(p => p.id === id);
    }

    findAll() {
        return [...this.items];
    }
}



const userRepo = new UserRepository();
const productRepo = new ProductRepository();

userRepo.add({ id: 1, name: "Alice" });
userRepo.add({ id: 2, name: "Bob" });

productRepo.add({ id: 101, title: "Laptop" });
productRepo.add({ id: 102, title: "Phone" });

console.log("Users:", userRepo.findAll());
console.log("Find user 1:", userRepo.find(1));
userRepo.remove(2);
console.log("Users after removal:", userRepo.findAll());

console.log("\nProducts:", productRepo.findAll());
console.log("Find product 101:", productRepo.find(101));
productRepo.remove(102);
console.log("Products after removal:", productRepo.findAll());