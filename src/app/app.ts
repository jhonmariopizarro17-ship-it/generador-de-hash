import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HashFormComponent } from './components/hash-form/hash-form';
import { LoginForm } from './components/login-form/login-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, CommonModule, HashFormComponent, LoginForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}

