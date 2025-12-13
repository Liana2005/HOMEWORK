class Payment{
    constructor(){
         if(new.target ===  Payment){
            throw new Error("this is an intreface class");
        }
    }

    pay(amount){
        if(new.target ===  Payment){
            throw new Error("this is an intreface class");
        }
    }

    refund(id){
        if(new.target ===  Payment){
            throw new Error("this is an intreface class");
        }
    }


    getStatus(id){
        if(new.target ===  Payment){
            throw new Error("this is an intreface class");
        }
    }
}



class StripePayment extends Payment {
  constructor() {
    super();
    this.transactions = [];
  }

  pay(amount) {
    const tx = {
      id: "stripe_" + Date.now(),
      amount: amount,
      status: "success"
    };

    this.transactions.push(tx);
    return tx.id;
  }

  refund(id) {
    const tx = this.transactions.find(t => t.id === id);
    if (!tx) return false;

    tx.status = "refunded";
    return true;
  }

  getStatus(id) {
    const tx = this.transactions.find(t => t.id === id);
    if (!tx) return "not_found";

    return tx.status;
  }
}


class PayPalPayment extends Payment {
  constructor() {
    super();
    this.transactions = [];
  }

  pay(amount) {
    const tx = {
      id: "paypal_" + Math.floor(Math.random() * 100000),
      amount: amount,
      status: "pending"
    };

    this.transactions.push(tx);
    return tx.id;
  }

  refund(id) {
    const tx = this.transactions.find(t => t.id === id);
    if (!tx) return false;

    tx.status = "refunded";
    return true;
  }

  getStatus(id) {
    const tx = this.transactions.find(t => t.id === id);
    if (!tx) return "not_found";

    return tx.status;
  }
}

const stripe = new StripePayment();

const id1 = stripe.pay(5000);
console.log("Stripe status:", stripe.getStatus(id1));
stripe.refund(id1);
console.log("Stripe after refund:", stripe.getStatus(id1));

const paypal = new PayPalPayment();

const id2 = paypal.pay(12000);
console.log("PayPal status:", paypal.getStatus(id2));
paypal.refund(id2);
console.log("PayPal after refund:", paypal.getStatus(id2));
     