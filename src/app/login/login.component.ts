import { Component, signal } from '@angular/core';
import { LogInputComponent } from '../components/log-input/log-input.component';
import { ButtonComponent } from '../components/button/button.component';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    LogInputComponent,
    ButtonComponent,
    RouterLink
],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });

  showErrors = signal(false);

  constructor() {
    this.loginForm.controls.password.valueChanges.subscribe(value => {
      console.log('Valor actual:', value);
      console.log('Errores actuales:', this.loginForm.controls.password.errors);
    });
  }

  verifyUser(): void {
    if (this.loginForm.valid) {
      this.showErrors.set(false);
      const data = this.loginForm.value;
      console.log(data.username, data.password);
    } else {
      this.showErrors.set(true);
      console.log('Formulario inválido');
    }
  }
}
