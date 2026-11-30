import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-card',
  imports: [FormsModule],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {
  // 📦 properties (data)
  name = 'Ahmad Ali';
  major = 'Computer Science';
  grade = 85;
  photo = 'https://i.pravatar.cc/150?img=12';
  isPresent = false;

  // ⚙️ methods (functions)
  increaseGrade() {
    if (this.grade < 100) {
      this.grade++;
    }
  }

  decreaseGrade() {
    if (this.grade > 0) {
      this.grade--;
    }
  }

  togglePresent() {
    this.isPresent = !this.isPresent;
  }

  changeMajor(newMajor: string) {
    this.major = newMajor;
  }

  resetName() {
    this.name = 'Ahmad Ali';
  }
}