import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  studentName = "aHmad ali";
  university = "AL AL-BAYT UNIVERSITY";
  course = "angular web development";
  email = "AHMAD@GMAIL.COM";

  fees = 1250.5;
  salary = 850;
  bookPrice = 25.75;

  average = 87.56789;
  grade = 95.5;
  studentId = 25;

  attendance = 0.95;
  successRate = 0.8567;
  discount = 0.15;
  progress = 0.5;

  description = "Learning Angular is very interesting";

  students = ["Ahmad","Sara","Omar","Lina","Noor","Khaled"];

}