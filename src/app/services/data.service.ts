import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface SearchData {
  destino: string;
  fechaEntrada: string;
  fechaSalida: string;
  adultos: number;
  ninos: number;
  habitaciones: { adultos: number; ninos: number }[];
  serviciosAdicionales: {
    alquilerAuto: boolean;
    tours: boolean;
    traslados: boolean;
  };
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private initialData: SearchData = {
    destino: '',
    fechaEntrada: '',
    fechaSalida: '',
    adultos: 1,
    ninos: 0,
    habitaciones: [{ adultos: 2, ninos: 0 }],
    serviciosAdicionales: {
      alquilerAuto: false,
      tours: false,
      traslados: false
    }
  };

  private searchDataSource = new BehaviorSubject<SearchData>(this.initialData);
  searchData$ = this.searchDataSource.asObservable();

  private currencySource = new BehaviorSubject<'COP' | 'USD'>('COP');
  currency$ = this.currencySource.asObservable();

  updateSearchData(data: Partial<SearchData>) {
    const current = this.searchDataSource.value;
    this.searchDataSource.next({ ...current, ...data });
  }

  toggleCurrency() {
    const current = this.currencySource.value;
    this.currencySource.next(current === 'COP' ? 'USD' : 'COP');
  }

  getSearchData() {
    return this.searchDataSource.value;
  }
}
