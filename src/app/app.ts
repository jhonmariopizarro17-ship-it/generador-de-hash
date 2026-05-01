import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HashFormComponent } from './components/hash-form/hash-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HashFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}

