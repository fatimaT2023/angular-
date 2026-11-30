import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header>
      <h1>{{ appName }}</h1>
      <p>{{ subtitle }}</p>
    </header>
  `,
  styles: `
    header {
      background: #dd0031;
      color: white;
      text-align: center;
      padding: 15px;
    }
    h1 { margin: 0; }
    p  { margin: 5px 0 0; }
  `
})
export class Header {
  appName = 'Student App';
  subtitle = 'Angular Day 2 Practice';
}