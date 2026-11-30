import { Component } from '@angular/core';
import { Header } from './header/header';
import { StudentCard } from './student-card/student-card';

@Component({
  selector: 'app-root',
  imports: [Header, StudentCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}