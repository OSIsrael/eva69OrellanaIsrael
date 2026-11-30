/*Implemente:

    POST /vehiculos: registrar y devolver el vehículo con sus atributos calculados.
    GET /vehiculos: consultar los registros persistidos.

En el frontend:

    Construya un formulario de registro.
    Consuma ambos endpoints mediante fetch.
    Muestre los registros en una tabla o tarjetas.
    Actualice el listado después del registro, sin recargar la página.
    Cuando el impuesto sea mayor que USD 500, destaque el registro con borde naranja, icono y texto de advertencia.
*/
import { Component, OnInit,inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehiculosService, Vehiculo } from '../../servicios/vehiculos';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-vehiculos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vehiculos.html',
  styleUrls: ['./vehiculos.css']
})
export class VehiculosComponent implements OnInit {
    readonly servicio = inject(VehiculosService);
    
    vehiculo: Vehiculo = {
        placa: '',
        propietario: '',
        marca: '',
        fabricacion: new Date().getFullYear(),
        valor_comercial: 0,
        codigo_revision: ''
    };
    exito = signal('');
    error = signal('');


    ngOnInit(): void {
        this.servicio.listar().subscribe();
    }

    registrar(): void {
        this.exito.set('');
        this.error.set('');
        this.vehiculo.codigo_revision = this.servicio.generarCodigoRevision(this.vehiculo);
        const impuesto = this.servicio.calcularImpuesto(this.vehiculo);
        console.log(`Impuesto calculado para el vehículo con placa ${this.vehiculo.placa}: USD ${impuesto}`);
        this.servicio.agregar(this.vehiculo).subscribe({
            next: (nuevoVehiculo) => {
                console.log('Vehículo registrado:', nuevoVehiculo);
                this.servicio.listar().subscribe(); 
            },
            error: (error) => {
                console.error('Error al registrar el vehículo:', error);
            }
        });
    }
} 