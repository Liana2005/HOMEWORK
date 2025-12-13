
class Controller {
  constructor() {
    if (new.target === Controller) {
      throw new Error("Controller is abstract and cannot be instantiated");
    }
  }

  handleRequest(request) {
    throw new Error("handleRequest() must be implemented");
  }

  validate(request) {
    throw new Error("validate() must be implemented");
  }

  respond(data) {
    console.log(JSON.stringify({
      status: "success",
      data
    }, null, 2));
  }
}

class ServiceInterface {
  execute(params) {
    throw new Error("execute() must be implemented");
  }

  getName() {
    throw new Error("getName() must be implemented");
  }
}


const Loggable = Base => class extends Base {
  log(message) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [${this.constructor.name}] ${message}`);
  }
};

const Configurable = Base => class extends Base {
  constructor(...args) {
    super(...args);
    this.config = {};
  }

  setConfig(key, value) {
    this.config[key] = value;
  }

  getConfig(key) {
    return this.config[key];
  }
};

class UserService extends ServiceInterface {
  execute() {
    return [
      { id: 1, name: "Anna" },
      { id: 2, name: "David" }
    ];
  }

  getName() {
    return "UserService";
  }
}


class UserController extends Loggable(Controller) {
  constructor(service) {
    super();
    if (typeof service.execute !== "function" || typeof service.getName !== "function") {
      throw new Error("Invalid service implementation");
    }
    this.service = service;
  }

  validate(request) {
    return request && request.action === "getUsers";
  }

  handleRequest(request) {
    this.log("Received request");
    if (!this.validate(request)) {
      throw new Error("Invalid request");
    }

    const users = this.service.execute();
    this.log(`Fetched users using ${this.service.getName()}`);

    this.respond(users);
  }
}


class ProductController extends Configurable(Loggable(Controller)) {
  validate(request) {
    return request && request.action === "getProducts";
  }

  handleRequest(request) {
    this.log("Handling product request");

    if (!this.validate(request)) {
      throw new Error("Invalid product request");
    }

    const limit = this.getConfig("limit") ?? 10;
    const products = [
      { id: 1, name: "Phone" },
      { id: 2, name: "Laptop" },
      { id: 3, name: "Tablet" }
    ].slice(0, limit);

    this.respond(products);
  }
}

const userService = new UserService();
const userController = new UserController(userService);

userController.handleRequest({ action: "getUsers" });

const productController = new ProductController();
productController.setConfig("limit", 2);
console.log("Product limit:", productController.getConfig("limit"));
productController.handleRequest({ action: "getProducts" });
