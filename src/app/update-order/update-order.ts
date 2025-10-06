import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService, Orden } from '../order';

type OrderStatus = 'Creado' | 'En Preparación' | 'En Tránsito' | 'Entregado' | 'No Entregado';

@Component({
  selector: 'app-update-order',
  templateUrl: './update-order.html',
  styleUrls: ['./update-order.scss'],
  imports: [CommonModule, FormsModule]
})
export class UpdateOrder {
  paquete = '';
  orden: Orden | undefined;
  estadoNew = '';
  comentarioNew = '';
  responsableNew = '';
  showModal = false;
  modalMessage = '';
  statusOptions: OrderStatus[] = ['Creado', 'En Preparación', 'En Tránsito', 'Entregado', 'No Entregado'];

  constructor(private orderService: OrderService) {}

  searchOrder() {
    this.orden = this.orderService.getOrderByPackageNumber(this.paquete);
    if (this.orden) {
      const validTransitions: Record<OrderStatus, OrderStatus[]> = {
        'Creado': ['En Preparación'],
        'En Preparación': ['En Tránsito', 'No Entregado'],
        'En Tránsito': ['Entregado', 'No Entregado'],
        'Entregado': [],
        'No Entregado': []
      };
      this.estadoNew = validTransitions[this.orden.estado as OrderStatus][0] || '';
    } else {
      this.modalMessage = 'No se encontró el número de paquete.';
      this.showModal = true;
    }
  }

  onSubmit(form: any) {
    if (form.valid && this.orden) {
      this.orderService.updateOrder(this.paquete, this.estadoNew as OrderStatus, this.comentarioNew, this.responsableNew);
      this.modalMessage = `Nuevo estado de la orden: ${this.estadoNew}`;
      this.showModal = true;
      form.reset();
      this.paquete = '';
      this.orden = undefined;
      this.estadoNew = '';
      this.comentarioNew = '';
      this.responsableNew = ''
    }
  }

  closeModal() {
    this.showModal = false;
  }

  getValidStatusOptions(): OrderStatus[] {
    if (!this.orden) return [];
    const validTransitions: Record<OrderStatus, OrderStatus[]> = {
      'Creado': ['En Preparación'],
      'En Preparación': ['En Tránsito', 'No Entregado'],
      'En Tránsito': ['Entregado', 'No Entregado'],
      'Entregado': [],
      'No Entregado': []
    };
    return validTransitions[this.orden.estado as OrderStatus] || [];
  }
}