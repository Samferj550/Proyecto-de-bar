import { Routes } from '@angular/router';
import { Login } from './pag/login/login';
import { DashboardAdmin } from './pag/dashboard-admin/dashboard-admin';
import { DashboardCliente } from './pag/dashboard-cliente/dashboard-cliente';
import { DashboardStaff } from './pag/dashboard-staff/dashboard-staff';
import { Inventario } from './pag/inventario/inventario';
import { Ventas } from './pag/ventas/ventas';
import { Clientes } from './pag/clientes/clientes';
import { Reservas } from './pag/reservas/reservas';
import { Membresias } from './pag/membresias/membresias';
import { Reportes } from './pag/reportes/reportes';
import { Menu } from './pag/menu/menu';

export const routes: Routes = [
    {path: '',
    component: Login},

    {path: 'admin',
    component: DashboardAdmin},

    {path: 'cliente',
    component: DashboardCliente},

    {path: 'staff',
    component: DashboardStaff},

    {path: 'inventario',
    component: Inventario},

    {path: 'ventas',
    component: Ventas},

    {path: 'clientes',
    component: Clientes},

    {path: 'reservas',
    component: Reservas},

    {path: 'membresias',
    component: Membresias},

    {path: 'reportes',
    component: Reportes},

    {path: 'menu',
    component: Menu}];