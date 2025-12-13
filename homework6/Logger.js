class  Logger{
    log(){
        if(new.target ===  Logger){
            throw new Error("this is an intreface class");
        }
    }

    warn(){
        if(new.target === Logger){
            throw new Error("this is an interface");
        }
    }

    error(){
        if(new.target === Logger){
            throw new Error("this is an interface");
        }
    }
}


class ConsoleLogger extends Logger {
  log(message) {
    console.log("LOG:", message);
  }

  warn(message) {
    console.warn("WARN:", message);
  }

  error(message) {
    console.error("ERROR:", message);
  }
}



class MemoryLogger extends Logger {
  constructor() {
    super();
    this.logs = [];
  }

  log(message) {
    this.logs.push({ type: "log", message });
  }

  warn(message) {
    this.logs.push({ type: "warn", message });
  }

  error(message) {
    this.logs.push({ type: "error", message });
  }

  getLogs() {
    return this.logs;
  }
}


const cconsole= new ConsoleLogger();
cconsole.log("Hello");
cconsole.warn("Warning");
cconsole.error("Error");

const mconsole = new MemoryLogger();
mconsole.log("Saved log");
mconsole.warn("Saved warn");
mconsole.error("Saved error");

