import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface Vehiculo {
    placa: string;
    propietario: string;
    marca: string;
    fabricacion: number;
    valor_comercial: number;
    codigo_revision: string;
    }
 
@Injectable({
    providedIn: 'root'
})
export class VehiculosService {


    private http = inject(HttpClient);
    private readonly url = 'http://localhost:3000/api/vehiculos';

    vehiculosSignal = signal<Vehiculo[]>([]);

    listar(): Observable<Vehiculo[]> {
        return this.http.get<Vehiculo[]>(this.url).pipe(
            tap(vehiculos => this.vehiculosSignal.set(vehiculos))
        );
    }

   calcularImpuesto(vehiculo: Vehiculo): number {
        let impuesto = vehiculo.valor_comercial * 0.025;
        if (vehiculo.fabricacion < 2010) {
            impuesto += impuesto * 0.10;
        }
        if (/^[aeiou]/i.test(vehiculo.marca)) {
            impuesto -= 30;
        }
        return Math.max(0, parseFloat(impuesto.toFixed(2)));
    }

    generarCodigoRevision(vehiculo: Vehiculo): string {
        const placaParte = vehiculo.placa.substring(0, 3);
        const propietarioLongitud = vehiculo.propietario.trim().length;
        const fabricacionUltimoDigito = vehiculo.fabricacion % 10;
        return `${placaParte}${propietarioLongitud}${fabricacionUltimoDigito}`;
    }

    agregar(vehiculo: Vehiculo): Observable<Vehiculo> {
        return this.http.post<Vehiculo>(this.url, vehiculo).pipe(
            tap(() => this.listar().subscribe())
        );
    }

    cancelar(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`).pipe(
            tap(() => this.listar().subscribe())
        );
    }
    

}    
