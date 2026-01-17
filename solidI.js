/*class Machine {
  print() {}
  scan() {}
  fax() {}
}

class SimplePrinter extends Machine {
  fax() {
    throw new Error("Not supported");
  }
} bad example for interface*/

class Printer {
  print() {}
}

class Scanner {
  scan() {}
}

class SimplePrinter extends Printer {
  print() {
    console.log("Printing");
  }
}
//good example for interface