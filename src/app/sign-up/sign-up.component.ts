import { Component, signal } from '@angular/core';
import { LogInputComponent } from '../components/log-input/log-input.component';
import { ButtonComponent } from '../components/button/button.component';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [
    ReactiveFormsModule,
    LogInputComponent,
    ButtonComponent,
    RouterLink
  ],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss'
})
export class SignUpComponent {
  signUpForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
    repeatPassword: new FormControl('', [Validators.required])
  });

  showErrors = signal(false);
  passwordAlertText: string = "Complete the password, please";

  verifyUser(): void {
    if (this.signUpForm.valid) {
      if (this.signUpForm.value.password != this.signUpForm.value.repeatPassword) {
        this.passwordAlertText = "The password is not the same";
        this.showErrors.set(true);
        return;
      }
      this.showErrors.set(false);
      const data = this.signUpForm.value;
      console.log(data.username, data.password);
    } else {
      this.passwordAlertText = "Complete the password, please";
      this.showErrors.set(true);
      console.log('Formulario inválido');
    }
  }
}
