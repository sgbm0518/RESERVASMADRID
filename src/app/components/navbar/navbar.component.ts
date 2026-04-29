import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16">
      <div class="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2 cursor-pointer" routerLink="/reserva">
          <div class="w-10 h-10 bg-navy rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">M</div>
          <span class="text-navy font-bold text-xl tracking-tight hidden sm:block">Madrid Reservas</span>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center gap-8">
          <a routerLink="/reserva" routerLinkActive="text-orange-cta font-semibold" class="text-navy/70 hover:text-navy transition-all hover:scale-105">Reserva</a>
          <a routerLink="/destinos" routerLinkActive="text-orange-cta font-semibold" class="text-navy/70 hover:text-navy transition-all hover:scale-105">Destinos</a>
          <a routerLink="/servicios" routerLinkActive="text-orange-cta font-semibold" class="text-navy/70 hover:text-navy transition-all hover:scale-105">Servicios</a>
          <a routerLink="/contacto" routerLinkActive="text-orange-cta font-semibold" class="text-navy/70 hover:text-navy transition-all hover:scale-105">Contacto</a>
        </div>

        <!-- CTA & User Profile -->
        <div class="flex items-center gap-4">
          <ng-container *ngIf="user; else guestTemplate">
            <div class="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
              <div class="w-8 h-8 bg-orange-cta/10 text-orange-cta rounded-lg flex items-center justify-center font-bold text-sm uppercase">
                {{ user.nombre.charAt(0) }}
              </div>
              <span class="text-sm font-bold text-navy hidden sm:block">{{ user.nombre }}</span>
              <button (click)="logout()" class="text-gray-400 hover:text-red-500 transition-colors ml-2" title="Cerrar Sesión">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </ng-container>

          <ng-template #guestTemplate>
            <button 
              routerLink="/login"
              class="bg-navy text-white px-5 py-2 rounded-lg font-medium hover:bg-navy-light transition-all hidden sm:block shadow-md"
            >
              Ingresar
            </button>
          </ng-template>
          
          <!-- Mobile Dropdown Select -->
          <div class="md:hidden relative">
            <select 
              (change)="navigate($event)"
              class="appearance-none bg-gray-50 border border-gray-200 text-navy py-2 pl-4 pr-10 rounded-xl focus:ring-2 focus:ring-navy-light focus:outline-none transition-all cursor-pointer"
            >
              <option value="/reserva">Reserva</option>
              <option value="/destinos">Destinos</option>
              <option value="/servicios">Servicios</option>
              <option value="/contacto">Contacto</option>
              <option *ngIf="!user" value="/login">Ingresar</option>
            </select>
            <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-navy/50">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: ``
})
export class NavbarComponent implements OnInit {
  user: User | null = null;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.authService.user$.subscribe(u => {
      this.user = u;
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  navigate(event: any) {
    const route = event.target.value;
    this.router.navigateByUrl(route);
  }
}
