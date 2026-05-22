import { Component, Input, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NewComponent} from "./new-component/new-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NewComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'Fundamentals of Angular';
  protected readonly name = 'Veli Luoto';
  @Input() data: string = 'Yesterday was more sunny than today,and temperature was about 23C';
}
