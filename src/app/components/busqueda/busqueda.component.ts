import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { DataService, SearchData } from '../../services/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-busqueda',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './busqueda.component.html',
  styles: [`
    .tab-btn {
      @apply flex items-center gap-2 px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap;
    }
    .tab-btn-active {
      @apply text-navy border-orange-cta bg-gray-50/50;
    }
    .tab-btn-inactive {
      @apply text-gray-400 border-transparent hover:text-navy hover:bg-gray-50/30;
    }
  `]
})
export class BusquedaComponent implements OnInit {
  activeTab: string = 'Hotel';
  tabs = ['Hotel', 'Vuelo + Hotel', 'Arma tu plan', 'Vuelos', 'Seguros'];
  currency: 'COP' | 'USD' = 'COP';
  searchForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router
  ) {
    this.searchForm = this.fb.group({
      destino: ['', Validators.required],
      fechaEntrada: ['', Validators.required],
      fechaSalida: ['', Validators.required],
      habitaciones: this.fb.array([]),
      serviciosAdicionales: this.fb.group({
        alquilerAuto: [false],
        tours: [false],
        traslados: [false]
      })
    });
  }

  ngOnInit() {
    // Load persisted data
    const savedData = this.dataService.getSearchData();
    this.searchForm.patchValue({
      destino: savedData.destino,
      fechaEntrada: savedData.fechaEntrada,
      fechaSalida: savedData.fechaSalida,
      serviciosAdicionales: savedData.serviciosAdicionales
    }, { emitEvent: false });
    
    this.setHabitaciones(savedData.habitaciones);

    this.dataService.currency$.subscribe(curr => this.currency = curr);

    // Sync data on changes
    this.searchForm.valueChanges.subscribe(val => {
      this.dataService.updateSearchData(val);
    });
  }

  get habitaciones() {
    return this.searchForm.get('habitaciones') as FormArray;
  }

  setHabitaciones(habs: { adultos: number; ninos: number }[]) {
    const habGroups = habs.map(h => this.fb.group({
      adultos: [h.adultos, [Validators.required, Validators.min(1)]],
      ninos: [h.ninos, [Validators.required, Validators.min(0)]]
    }));
    this.searchForm.setControl('habitaciones', this.fb.array(habGroups));
  }

  addHabitacion() {
    this.habitaciones.push(this.fb.group({
      adultos: [2, [Validators.required, Validators.min(1)]],
      ninos: [0, [Validators.required, Validators.min(0)]]
    }));
  }

  removeHabitacion(index: number) {
    if (this.habitaciones.length > 1) {
      this.habitaciones.removeAt(index);
    }
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }

  toggleCurrency() {
    this.dataService.toggleCurrency();
  }

  get minSalida() {
    return this.searchForm.get('fechaEntrada')?.value || '';
  }

  buscar() {
    if (this.searchForm.valid) {
      this.router.navigate(['/destinos']);
    } else {
      Object.values(this.searchForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
  }
}
