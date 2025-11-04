import { Routes } from '@angular/router';
import { ExperienciasComponent } from './components/experiencias/experiencias.component';
import { AdminExperienciasListComponent } from './components/admin-experiencias/admin-experiencias-list/admin-experiencias-list.component';
import { AdminExperienciasAddComponent } from './components/admin-experiencias/admin-experiencias-add/admin-experiencias-add.component';
import { AdminExperienciasPutComponent } from './components/admin-experiencias/admin-experiencias-put/admin-experiencias-put.component';

export const routes: Routes = [
    {path: '', redirectTo: 'experiencias', pathMatch: 'full'},
    {path: 'experiencias', component: ExperienciasComponent},
    {path: 'admin-experiencias', component: AdminExperienciasListComponent},
    {path: 'admin-experiencias/add', component: AdminExperienciasAddComponent},
    {path: 'admin-experiencias/edit/:id', component: AdminExperienciasPutComponent}
];
