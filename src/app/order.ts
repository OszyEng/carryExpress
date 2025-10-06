import { Injectable } from '@angular/core';

export interface Orden {
  paquete: string;
  tracking: string;
  nombre: string;
  apellido: string;
  calle: string;
  avenida: string;
  zona: string;
  municipio: string;
  departamento: string;
  email: string;
  descripcion: string;
  estado: string;
  responsable: string;
  comentario: string;
  fecha: string;
  update: { estado: string; comentario: string; responsable: string; fecha: string }[];
}

type OrderStatus = 'Creado' | 'En Preparación' | 'En Tránsito' | 'Entregado' | 'No Entregado';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private ordenes: Orden[] = [];

  private validTransitions: Record<OrderStatus, OrderStatus[]> ={
    'Creado': ['En Preparación'],
    'En Preparación': ['En Tránsito', 'No Entregado'],
    'En Tránsito': ['Entregado', 'No Entregado'],
    'Entregado': [],
    'No Entregado': []
  };

  addOrder(orden: Orden) {
    this.ordenes.push({ ...orden, estado: 'Creado', comentario: 'Nueva Orden', responsable: 'Oscar Rosales', update: [] });
  }

  getOrderByPackageNumber(nopaquete: string): Orden | undefined {
    return this.ordenes.find(orden => orden.paquete === nopaquete);
  }

  getOrderByTrackingId(tracking: string): Orden | undefined {
    return this.ordenes.find(orden => orden.tracking === tracking);
  }

  updateOrder(nopaquete: string, estadoNew: OrderStatus, comentarioNew: string, responsableNew: string) {
    const orden = this.getOrderByPackageNumber(nopaquete);
    if (orden && this.isValidTransition(orden.estado as OrderStatus, estadoNew)) {
      orden.estado = estadoNew;
      orden.comentario = comentarioNew;
      orden.responsable = responsableNew;
      orden.update.push({
        estado: estadoNew,
        comentario: comentarioNew,
        responsable: responsableNew,
        fecha: new Date().toISOString()
      });
    }
  }

  private isValidTransition(estado: OrderStatus, estadoNew: OrderStatus): boolean {
    return this.validTransitions[estado].includes(estadoNew);
  }
}