import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-destinos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './destinos.component.html',
  styles: [`
    .destiny-card {
      @apply relative overflow-hidden rounded-[2.5rem] shadow-soft transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl;
    }
    .destiny-overlay {
      @apply absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500;
    }
  `]
})
export class DestinosComponent implements OnInit {
  destinos: any[] = [];
  allDestinos = [
    // COLOMBIA
    { id: 1, nombre: 'Cartagena', descripcion: 'La ciudad heroica con sus murallas y playas.', imagen: 'images/cartagena.png', precio: 1250000, rating: 4.9, pais: 'Colombia' },
    { id: 2, nombre: 'San Andrés', descripcion: 'Paraíso de siete colores en el Caribe.', imagen: 'images/sanandres.png', precio: 1480000, rating: 4.8, pais: 'Colombia' },
    { id: 3, nombre: 'Santa Marta', descripcion: 'La magia de la Sierra Nevada y el mar.', imagen: 'images/cartagena.png', precio: 950000, rating: 4.7, pais: 'Colombia' },
    { id: 4, nombre: 'Medellín', descripcion: 'Cultura, innovación y eterna primavera.', imagen: 'images/sanandres.png', precio: 850000, rating: 4.9, pais: 'Colombia' },
    { id: 13, nombre: 'Cali', descripcion: 'La capital mundial de la salsa y alegría.', imagen: 'images/cartagena.png', precio: 780000, rating: 4.7, pais: 'Colombia' },
    { id: 14, nombre: 'Barranquilla', descripcion: 'Puerta de oro y cuna del carnaval.', imagen: 'images/sanandres.png', precio: 820000, rating: 4.6, pais: 'Colombia' },
    { id: 15, nombre: 'Eje Cafetero', descripcion: 'Paisajes verdes y el mejor café del mundo.', imagen: 'images/cartagena.png', precio: 1100000, rating: 4.9, pais: 'Colombia' },
    { id: 16, nombre: 'Guatapé', descripcion: 'Zócalos coloridos y el majestuoso Peñol.', imagen: 'images/sanandres.png', precio: 650000, rating: 4.8, pais: 'Colombia' },
    
    // MÉXICO
    { id: 5, nombre: 'Cancún', descripcion: 'Playas turquesas y vida nocturna vibrante.', imagen: 'images/cartagena.png', precio: 3200000, rating: 4.9, pais: 'México' },
    { id: 6, nombre: 'Riviera Maya', descripcion: 'Cenotes mágicos y selva milenaria.', imagen: 'images/sanandres.png', precio: 3500000, rating: 4.8, pais: 'México' },
    { id: 17, nombre: 'Ciudad de México', descripcion: 'Cultura, historia y gastronomía única.', imagen: 'images/cartagena.png', precio: 2100000, rating: 4.7, pais: 'México' },
    { id: 18, nombre: 'Playa del Carmen', descripcion: 'El corazón de la Riviera y la Quinta Avenida.', imagen: 'images/sanandres.png', precio: 2900000, rating: 4.8, pais: 'México' },
    { id: 19, nombre: 'Tulum', descripcion: 'Ruinas mayas frente al mar turquesa.', imagen: 'images/cartagena.png', precio: 3100000, rating: 4.9, pais: 'México' },
    
    // PERÚ
    { id: 7, nombre: 'Cusco', descripcion: 'Ombligo del mundo y puerta a Machu Picchu.', imagen: 'images/cartagena.png', precio: 2200000, rating: 5.0, pais: 'Perú' },
    { id: 8, nombre: 'Lima', descripcion: 'Capital gastronómica de América Latina.', imagen: 'images/sanandres.png', precio: 1800000, rating: 4.6, pais: 'Perú' },
    { id: 20, nombre: 'Arequipa', descripcion: 'La ciudad blanca custodiada por volcanes.', imagen: 'images/cartagena.png', precio: 1600000, rating: 4.7, pais: 'Perú' },
    { id: 21, nombre: 'Iquitos', descripcion: 'Aventura en el corazón del Amazonas.', imagen: 'images/sanandres.png', precio: 2400000, rating: 4.8, pais: 'Perú' },
    
    // USA
    { id: 9, nombre: 'Miami', descripcion: 'Sol, playa y el estilo de vida Art Deco.', imagen: 'images/cartagena.png', precio: 4500000, rating: 4.7, pais: 'USA' },
    { id: 10, nombre: 'Orlando', descripcion: 'Diversión infinita en parques temáticos.', imagen: 'images/sanandres.png', precio: 5200000, rating: 4.9, pais: 'USA' },
    { id: 22, nombre: 'New York', descripcion: 'La ciudad que nunca duerme.', imagen: 'images/cartagena.png', precio: 7500000, rating: 4.9, pais: 'USA' },
    { id: 23, nombre: 'Las Vegas', descripcion: 'Entretenimiento y luces en el desierto.', imagen: 'images/sanandres.png', precio: 5800000, rating: 4.8, pais: 'USA' },
    
    // ESPAÑA
    { id: 11, nombre: 'Madrid', descripcion: 'Arte, cultura y la mejor vida nocturna.', imagen: 'images/cartagena.png', precio: 6800000, rating: 4.8, pais: 'España' },
    { id: 12, nombre: 'Barcelona', descripcion: 'Gaudí, el Mediterráneo y modernismo.', imagen: 'images/sanandres.png', precio: 7200000, rating: 4.7, pais: 'España' },
    { id: 24, nombre: 'Sevilla', descripcion: 'Flamenco, azahar y pasión andaluza.', imagen: 'images/cartagena.png', precio: 6400000, rating: 4.9, pais: 'España' },
    { id: 25, nombre: 'Valencia', descripcion: 'Ciudad de las artes y las ciencias.', imagen: 'images/sanandres.png', precio: 6100000, rating: 4.7, pais: 'España' }
  ];

  paises = ['Todos', 'Colombia', 'México', 'Perú', 'USA', 'España'];
  selectedPais = 'Todos';
  currency: 'COP' | 'USD' = 'COP';

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.currency$.subscribe(curr => this.currency = curr);
    
    // Escuchar cambios en la búsqueda y filtrar
    this.dataService.searchData$.subscribe(() => {
      this.aplicarFiltros();
    });
    
    // Carga inicial
    this.aplicarFiltros();
  }

  setPais(pais: string) {
    this.selectedPais = pais;
    if (pais !== 'Todos') {
      // Si el usuario elige un país específico, limpiamos la búsqueda de texto
      // para que pueda ver todos los destinos de ese país sin filtros previos.
      this.dataService.updateSearchData({ destino: '' });
    }
    this.aplicarFiltros();
  }

  aplicarFiltros() {
    const searchData = this.dataService.getSearchData();
    const query = this.normalizeString(searchData.destino || '');
    
    this.destinos = this.allDestinos.filter(d => {
      const nombreNorm = this.normalizeString(d.nombre);
      const paisNorm = this.normalizeString(d.pais);

      const matchSearch = !query || nombreNorm.includes(query) || paisNorm.includes(query);
      const matchPais = this.selectedPais === 'Todos' || d.pais === this.selectedPais;
      
      return matchSearch && matchPais;
    });
  }

  private normalizeString(str: string): string {
    return str.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  formatPrice(price: number): string {
    if (this.currency === 'USD') {
      return (price / 4000).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    }
    return price.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
  }

  contactWhatsApp(destino: any) {
    const data = this.dataService.getSearchData();
    const phone = '573210000000'; // Teléfono de contacto
    
    let message = `*¡NUEVA SOLICITUD DE RESERVA!*\n\n`;
    message += `🌟 *Plan:* ${destino.nombre} (${destino.pais})\n`;
    message += `----------------------------------\n`;
    message += `📍 *Ciudad Destino:* ${data.destino || destino.nombre}\n`;
    message += `📅 *Entrada:* ${data.fechaEntrada || 'Por definir'}\n`;
    message += `📅 *Salida:* ${data.fechaSalida || 'Por definir'}\n`;
    message += `----------------------------------\n`;
    message += `🏨 *Detalle de Habitaciones:* (${data.habitaciones.length})\n`;
    
    data.habitaciones.forEach((hab, index) => {
      message += `   • Hab #${index + 1}: ${hab.adultos} Adultos, ${hab.ninos} Niños\n`;
    });

    const servicios = [];
    if (data.serviciosAdicionales.alquilerAuto) servicios.push('🚗 Alquiler de Auto');
    if (data.serviciosAdicionales.tours) servicios.push('🎡 Tours y Experiencias');
    if (data.serviciosAdicionales.traslados) servicios.push('🚐 Traslados VIP');
    
    if (servicios.length > 0) {
      message += `----------------------------------\n`;
      message += `✨ *Servicios Adicionales:* \n`;
      servicios.forEach(s => message += `   • ${s}\n`);
    }

    message += `----------------------------------\n`;
    message += `💰 *Precio base:* ${this.formatPrice(destino.precio)}\n\n`;
    message += `_Por favor, confírmenme disponibilidad para proceder con el pago._`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
  }
}
