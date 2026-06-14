"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1-
class User {
    id;
    name;
    email;
    password;
    phone;
    _age;
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
    }
    get age() {
        return this._age;
    }
    set age(value) {
        if (value < 18 || value > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this._age = value;
    }
    displayInfo() {
        console.log(`
      ID: ${this.id}
      Name: ${this.name}
      Email: ${this.email}
      Phone: ${this.phone}
      Age: ${this.age}
    `);
    }
}
const user1 = new User(1, "Salma", "salma@gmail.com", "123456", "01012345678", 22);
user1.displayInfo();
//2-
class Admin extends User {
    notes = [];
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    addNote(note) {
        this.notes.push(note);
    }
    viewNotes() {
        console.log(this.notes);
    }
    deleteNote(index) {
        this.notes.splice(index, 1);
    }
}
const admin1 = new Admin(1, "Admin Salma", "admin@gmail.com", "admin123", "01000000000", 25);
admin1.displayInfo();
admin1.addNote("Check system logs");
admin1.addNote("Approve new users");
admin1.viewNotes();
admin1.deleteNote(0);
admin1.viewNotes();
//3-
class Note {
    Id;
    title;
    content;
    userId;
    constructor(Id, title, content, userId) {
        this.Id = Id;
        this.content = content;
        this.title = title;
        this.userId = userId;
    }
    preview() {
        return this.content.length > 30
            ? this.content.substring(0, 30) + "..."
            : this.content;
    }
}
class NoteBook {
    notes = [];
    // Add a note
    addNote(note) {
        this.notes.push(note);
        console.log(`Note "${note.title}" added.`);
    }
    // Remove a note by ID
    removeNote(noteId) {
        this.notes = this.notes.filter(note => note.Id !== noteId);
        console.log(`Note with ID ${noteId} removed.`);
    }
    // Display all notes
    displayNotes() {
        this.notes.forEach(note => {
            console.log(`
        ID: ${note.Id}
        Title: ${note.title}
        Preview: ${note.preview()}
      `);
        });
    }
}
const notebook = new NoteBook();
const note1 = new Note(1, "TypeScript", "TypeScript is a strongly typed programming language.", user1);
const note2 = new Note(2, "OOP", "Object-Oriented Programming uses classes and objects.", user1);
notebook.addNote(note1);
notebook.addNote(note2);
notebook.displayNotes();
notebook.removeNote(1);
notebook.displayNotes();
//# sourceMappingURL=index.js.map