import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styles: [`
    .auth-input {
      @apply w-full p-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-light transition-all;
    }
  `]
})
export class LoginComponent {
  isLogin = true;
  authForm: FormGroup;
  loading = false;
  message = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      nombre: ['']
    });
  }

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.message = '';
    if (!this.isLogin) {
      this.authForm.get('nombre')?.setValidators([Validators.required]);
    } else {
      this.authForm.get('nombre')?.clearValidators();
    }
    this.authForm.get('nombre')?.updateValueAndValidity();
  }

  onSubmit() {
    if (this.authForm.valid) {
      this.loading = true;
      this.message = '';
      
      const { email, password, nombre } = this.authForm.value;

      setTimeout(() => {
        this.loading = false;
        if (this.isLogin) {
          this.authService.login(email);
          this.message = `¡Bienvenido de nuevo!`;
          setTimeout(() => this.router.navigate(['/reserva']), 1500);
        } else {
          this.authService.register({ nombre, email });
          this.message = 'Registro exitoso. ¡Ya puedes ingresar!';
          this.isLogin = true;
        }
      }, 2000);
    } else {
      this.message = 'Por favor, completa los campos correctamente.';
    }
  }
}
