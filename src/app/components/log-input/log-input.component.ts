import { Component, input, Input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-log-input',
  imports: [ReactiveFormsModule],
  templateUrl: './log-input.component.html',
  styleUrl: './log-input.component.scss'
})
export class LogInputComponent implements OnInit {
  placeholder = input.required<string>();
  svgUrl = input.required<string>();
  control = input.required<FormControl>();
  isPassword = input<boolean>(false);

  isVisible: boolean = false;
  type: string = 'text';

  ngOnInit(): void {
    if (this.isPassword()) {
      this.type = "password";
    }
  }

  changeVisibility(): void {
    this.isVisible = !this.isVisible;
    if (this.isVisible) {
      this.type = "text";
    } else {
      this.type = "password";
    }
  }
}
