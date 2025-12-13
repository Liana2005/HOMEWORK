class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
  }
}

class Classroom {
  constructor(room_num) {
    this.room_num = room_num;
    this.list_of_students = [];
  }

  addStudent(name) {
    this.list_of_students.push(name);
  }

  listStudents() {
    for (let i = 0; i < this.list_of_students.length; i++) {
      console.log(`${i + 1}. ${this.list_of_students[i]}`);
    }
  }
}

class Library {
  constructor() {   
    this.books = [];
  }

  addBook(title, author) {
    this.books.push(new Book(title, author));
  }

  listBooks() {
    for (let i = 0; i < this.books.length; i++) {
      console.log(`${i + 1}. "${this.books[i].title}" by ${this.books[i].author}`);
    }
  }
}

class Kitchen {
  constructor() {
    this.staff = [];
  }

  addWorker(name) {
    this.staff.push(name);
  }

  listWorkers() {
    for (let i = 0; i < this.staff.length; i++) {
      console.log(`${i + 1}. ${this.staff[i]}`);
    }
  }
}

class PicsartAcademy {
  constructor() {
    this.classroom = new Classroom(101);
    this.library = new Library();  
    this.kitchen = new Kitchen();
  }

  showInfo() {
    console.log("The Academy has: Classroom, Library, Kitchen");
  }
}

const academy = new PicsartAcademy();
academy.classroom.addStudent("Alice");
academy.library.addBook("Clean Code", "Robert C. Martin");
academy.kitchen.addWorker("Chef Bob");
academy.showInfo();
academy.library.listBooks();


