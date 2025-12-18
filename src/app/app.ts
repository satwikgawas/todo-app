import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  public items: string[] = [];

  public newTask = '';

  public addToList(): void {
    if (this.newTask.trim() !== '') {
      this.items.push(this.newTask);
      this.newTask = '';
    }
  }

  public deleteTask(index: number): void {
    this.items.splice(index, 1);
  }
}
