import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'my-todo-list';
  public newTask: string = '';
  public items: string[] = [];

  constructor() { }

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  /* When input is empty, it will
     not create a new division */
  public addToList() {
    if (this.newTask == '') {
    }
    else {
      this.items.push(this.newTask);
      this.newTask = '';
    }
  }

  /* This function takes to input the
       task, that has to be deleted*/
  public deleteTask(index: number) {
    this.items.splice(index, 1);
  }
}
