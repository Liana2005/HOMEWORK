/*class PaymentService {
  pay(type, amount) {
    if (type === "cash") {
      console.log("Paying cash:", amount);
    } else if (type === "card") {
      console.log("Paying by card:", amount);
    }
  }
}
 bad example for Open / Closed */


class PaymentService{
pay(amount){
    throw new Error("this is an abstract class");
    

}

}


class CashPayment extends PaymentService {
    pay(amount){
        console.log("paying cash",amount);
    }
}

class CardPayment extends PaymentService {
    pay(amount){
        console.log("paying card",amount);
    }
}


class Cryptoayment extends PaymentService {
    pay(amount){
        console.log("paying crypto",amount);
    }
}


// good example for  Open / Closed 