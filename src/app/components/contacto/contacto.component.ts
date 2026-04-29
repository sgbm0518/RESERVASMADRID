import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.component.html',
  styles: [`
    .alert-success {
      @apply fixed top-24 right-8 bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl z-[100] transition-all duration-500 flex items-center gap-3 border border-green-400;
    }
    .alert-error {
      @apply fixed top-24 right-8 bg-red-500 text-white px-8 py-4 rounded-2xl shadow-2xl z-[100] transition-all duration-500 flex items-center gap-3 border border-red-400;
    }
  `],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(-20px)' })),
      ]),
    ]),
  ]
})
export class ContactoComponent implements OnInit {
  contactForm: FormGroup;
  showSuccess: boolean = false;
  showError: boolean = false;
  isSending: boolean = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.contactForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {}

  enviar() {
    if (this.contactForm.valid) {
      const data = this.contactForm.value;
      const subject = encodeURIComponent(`Consulta de Turismo: ${data.nombre}`);
      const body = encodeURIComponent(`Nombre: ${data.nombre}\nEmail: ${data.email}\n\nMensaje:\n${data.mensaje}`);
      
      // La solución definitiva para localhost: Abrir el cliente de correo del usuario
      const mailtoUrl = `mailto:madridsergio955@gmail.com?subject=${subject}&body=${body}`;
      
      window.location.href = mailtoUrl;

      // Mostrar éxito visual
      this.showSuccess = true;
      this.contactForm.reset();
      setTimeout(() => this.showSuccess = false, 4000);
    } else {
      Object.values(this.contactForm.controls).forEach(control => control.markAsTouched());
    }
  }
}
