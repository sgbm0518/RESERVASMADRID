import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './servicios.component.html',
  styles: [`
    .service-card {
      @apply bg-white p-8 rounded-[2rem] shadow-soft border border-gray-100 flex items-center justify-between transition-all hover:shadow-xl cursor-pointer;
    }
    .checkbox-custom {
      @apply w-8 h-8 rounded-xl border-2 border-gray-200 flex items-center justify-center transition-all;
    }
    .checkbox-active {
      @apply bg-navy border-navy text-white;
    }
  `]
})
export class ServiciosComponent implements OnInit {
  servicios = {
    alquilerAuto: false,
    tours: false,
    traslados: false
  };

  constructor(
    private dataService: DataService,
    private router: Router
  ) {}

  ngOnInit() {
    this.dataService.searchData$.subscribe(data => {
      this.servicios = { ...data.serviciosAdicionales };
    });
  }

  toggleService(service: keyof typeof this.servicios) {
    this.servicios[service] = !this.servicios[service];
    this.dataService.updateSearchData({ serviciosAdicionales: this.servicios });
  }

  get hasSelectedService(): boolean {
    return Object.values(this.servicios).some(s => s === true);
  }

  anadirYRegresar() {
    this.router.navigate(['/reserva']);
  }
}
