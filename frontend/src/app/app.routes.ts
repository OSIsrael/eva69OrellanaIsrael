import { Routes } from '@angular/router';
import { VehiculosComponent } from './componentes/vehiculos/vehiculos';

export const routes: Routes = [
    { path: '', redirectTo: 'vehiculos', pathMatch: 'full' },
    { path: 'vehiculos', component: VehiculosComponent }
];
