import { Component, input, Input, output, Output, Signal } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  text = input.required<string>();
  width = input<string>('184px');
  height = input<string>('38px');

  onClick = output<void>();

  clickEvent(): void {
    this.onClick.emit();
  }
}
