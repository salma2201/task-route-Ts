
class User {
  public id: number;
  public name: string;
  public email: string;

  private password: string;
  protected phone: string;

  private _age !: number;
  
  public notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.age = age; 
  }
  


  public get age(): number {
    return this._age;
  }

  
  public set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error("Age must be between 18 and 60");
    }
    this._age = value;
  }
  public addNotebook(notebook: NoteBook): void {
  this.notebooks.push(notebook);
}

public removeNotebook(index: number): void {
  this.notebooks.splice(index, 1);
}

public displayNotebooks(): void {
  console.log(`User ${this.name} owns ${this.notebooks.length} notebook(s).`);
}

  public displayInfo(): void {
    console.log(`
      ID: ${this.id}
      Name: ${this.name}
      Email: ${this.email}
      Phone: ${this.phone}
      Age: ${this.age}
    `);
  }
}
const user1 = new User(
  1,
  "Salma",
  "salma@gmail.com",
  "123456",
  "01012345678",
  22
);

user1.displayInfo();




class Admin extends User {
  private notes: string[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }


  addNote(note: string): void {
    this.notes.push(note);
  }

  viewNotes(): void {
    console.log(this.notes);
  }

  deleteNote(index: number): void {
    this.notes.splice(index, 1);
  }
}

class Note{
   public Id:number;
    public title:string;
    public content: string ;
     public userId: User;
     constructor(
        Id:number,
        title:string,
        content:string,
        userId:User
         )
         {
            this.Id = Id;
            this.content=content
            this.title=title
            this.userId=userId
         }
         public preview(): string {
    return this.content.length > 30
      ? this.content.substring(0, 30) + "..."
      : this.content;
  }

}

class NoteBook {
  private notes: Note[] = [];

  public addNote(note: Note): void {
    this.notes.push(note);
    console.log(`Note "${note.title}" added.`);
  }

  public removeNote(noteId: number): void {
    this.notes = this.notes.filter(note => note.Id !== noteId);
    console.log(`Note with ID ${noteId} removed.`);
  }

  public displayNotes(): void {
    this.notes.forEach(note => {
      console.log(`
        ID: ${note.Id}
        Title: ${note.title}
        Preview: ${note.preview()}
      `);
    });
  }
}


class storage <T> {

 private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(index: number): void {
    this.items.splice(index, 1);
  }

  public getAllItems(): T[] {
    return this.items;
  }
}