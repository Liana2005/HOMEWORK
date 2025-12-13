const Timestampable = (Base) =>{
   return  class  extends Base {

        constructor(...args){
            super(...args) 
                this.createdAt = new Date();
                this.updateAt = new Date();
            }
        

            Touch(){
                this.updateAt = new Date();
            }
        }
    }

    



class BaseUser {
  constructor(name) {
    this.name = name;
  }
}

class BasePost {
  constructor(title, content) {
    this.title = title;
    this.content = content;
  }
}

class BaseComment {
  constructor(text) {
    this.text = text;
  }
}


class User extends Timestampable(BaseUser) {}
class Post extends Timestampable(BasePost) {}
class Comment extends Timestampable(BaseComment) {}

const u = new User("Hrach");
console.log("User created:", u.createdAt);
console.log("User updated:", u.updatedAt);









