/*class MySQLDatabase {
  connect() {
    console.log("MySQL connected");
  }
}

class App {
  constructor() {
    this.db = new MySQLDatabase();
  }
}
bad example for dependancy*/


class Database {
  connect() {}
}

class MySQLDatabase extends Database {
  connect() {
    console.log("MySQL connected");
  }
}

class App {
  constructor(database) {
    this.db = database;
  }
}
// good example for dependancy