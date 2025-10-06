import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { OrderService } from '../order';

@Component({
  selector: 'app-create-order',
  templateUrl: './create-order.html',
  styleUrls: ['./create-order.scss'],
  imports: [CommonModule, FormsModule]
})
export class CreateOrder {
  orden = {
    nombre: '',
    apellido: '',
    calle: '',
    avenida: '',
    zona: '',
    municipio: '',
    departamento: '',
    email: '',
    descripcion: '',
  };
  showModal = false;
  paquete = '';
  tracking = '';
  responsable = '';
  comentario = '';
  fecha = '';

  constructor(private orderService: OrderService) {}

  onSubmit(form: any) {
    if (form.valid) {
      this.paquete = Math.floor(100000 + Math.random() * 900000).toString();

      this.tracking = Array(12)
        .fill(0)
        .map(() => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.charAt(Math.floor(Math.random() * 52)))
        .join('');

      this.orderService.addOrder({
        ...this.orden,
        paquete: this.paquete,
        tracking: this.tracking,
        estado: 'Creado',
        responsable: 'Oscar Rosales',
        comentario: 'Nueva orden',
        fecha: new Date().toISOString(),
        update: []
      });

      this.showModal = true;

      form.reset();
      this.orden = {
        nombre: '',
        apellido: '',
        calle: '',
        avenida: '',
        zona: '',
        municipio: '',
        departamento: '',
        email: '',
        descripcion: ''
      };
    }
  }

  closeModal() {
    this.showModal = false;
  }
}