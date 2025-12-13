class Shape {
    constructor(color){
        if(this.constructor === Shape){
            throw new Error("this is an abstract class");
        }
        this.color = color;
    }
    area(){
        if(new.target === Shape){
            throw new Error ("this is an abstract method");
        } }
        perimetr(){
            if(new.target === Shape){
                throw new Error ("yhis is an abstarct method");
            
            }
        }
        describe(){
            console.log("Shape.type",this.constructor.name);
            console.log("color",this.color);
            console.log("area",this.area());
            console.log("perimetr",this.perimetr());
        }
    }


    class Circle extends Shape{
        constructor(color,radius){
            super(color);
            this.radius=radius;
        }
        area(){
            return Math.PI * this.radius * this.radius;
        }
        perimetr(){
            return  2 * Math.PI * this.radius;
        }
    }

    class Rectangle extends Shape {

        constructor(color,width,height){
            super(color);
            this.width=width;
            this.height=height;
        }
               area(){
                   return this.width * this.height;
        }
               perimetr(){
                    return  2 * (this.width * this.height);
        }
    }
    

    class Triangle extends Shape {

        constructor(color,a,b,c){
            super(color);
            this.a = a;
            this.b = b;
            this.c = c;
        }

           perimetr(){
                    return  this.a + this.b + this.c; }
               area(){
                const s = this.perimetr()/2;
                   return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c));
        }
            
        }
  


        const c = new Circle("REd",5);
        const r = new Rectangle("white",4,6);
        const t = new Triangle("Blue",3,4,5);

        c.describe();
        r.describe();
        t.describe();