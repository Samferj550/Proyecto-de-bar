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
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
import { staffGuard } from './core/guards/staff-guard';
import { clienteGuard } from './core/guards/cliente-guard';
import { AnalisisCliente } from './pag/analisis-cliente/analisis-cliente';

export const routes: Routes = [
    {path: '',
    component: Login},

    {path: 'admin',
    component: DashboardAdmin,
    canActivate: [adminGuard]},

    {path: 'cliente',
    component: DashboardCliente,
    canActivate: [authGuard, clienteGuard]},

    {path:'cliente/recomendaciones',
    component: AnalisisCliente,
    canActivate:[authGuard, clienteGuard]},

    {path: 'staff',
    component: DashboardStaff,
    canActivate: [authGuard, staffGuard]},

    {path: 'inventario',
    component: Inventario,
    canActivate: [authGuard, staffGuard]},

    {path: 'ventas',
    component: Ventas,
    canActivate: [authGuard, staffGuard]},

    {path: 'clientes',
    component: Clientes,
    canActivate: [authGuard, staffGuard]},

    {path: 'reservas',
    component: Reservas,
    canActivate: [authGuard]},

    {path: 'membresias',
    component: Membresias,
    canActivate: [authGuard]} ,

    {path: 'reportes',
    component: Reportes,
    canActivate: [authGuard, staffGuard]},

    {path: 'menu',
    component: Menu}];