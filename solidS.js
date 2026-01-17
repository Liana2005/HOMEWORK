 /*class Order {
  constructor(items) {
    this.items = items;
  }

  calculateTotal() {
    return this.items.reduce((sum, i) => sum + i.price, 0);
  }

  saveToDatabase() {
    console.log("Saving order to DB");
  }

  sendConfirmationEmail() {
    console.log("Sending email");
  }
}
 bad example Single Responsibility*/

class Order{
    constructor(items){
        this.items = items;
    }
    calculateTotal(){
        return this.items.reduce((sum,i)=> sum + i.price,0);
    }
}

class OrderRepository{
    
      saveToDatabase() {
    console.log("Saving order to DB");
  }


}


class EmailService {
    sendConfirmationEmail() {
    console.log("Sending email");
    }
}

// good example Single Responsibility
