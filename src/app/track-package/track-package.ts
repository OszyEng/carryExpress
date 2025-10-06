import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService, Orden } from '../order';

type OrderStatus = 'Creado' | 'En Preparación' | 'En Tránsito' | 'Entregado' | 'No Entregado';

@Component({
  selector: 'app-track-package',
  templateUrl: './track-package.html',
  styleUrls: ['./track-package.scss'],
  imports: [CommonModule, FormsModule]
})
export class TrackPackage {
  tracking = '';
  orden: Orden | undefined;
  showModal = false;
  modalMessage = '';

  constructor(private orderService: OrderService) {}

  searchOrder() {
    this.orden = this.orderService.getOrderByTrackingId(this.tracking);
    if (!this.orden) {
      this.modalMessage = 'No se encontró el Tracking ID.';
      this.showModal = true;
    }
  }

  closeModal() {
    this.showModal = false;
  }

  getSortedUpdates(): { estado: string; comentario: string; responsable: string; fecha: string }[] {
    if (!this.orden) return [];
    return this.orden.update.sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime());
  }
}