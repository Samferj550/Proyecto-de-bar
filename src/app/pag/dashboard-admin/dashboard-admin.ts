import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Layout } from '../../shared/layout/layout';

@Component({
  selector: 'app-dashboard-admin',
  imports: [CommonModule, RouterModule, Layout],
  templateUrl: './dashboard-admin.html',
  styleUrl: './dashboard-admin.css'})

export class DashboardAdmin {
  totalProductos = 0;
  totalClientes = 0;
  totalReservas = 0;
  totalMembresias = 0;

  constructor (){this.cargarDatos ();}

  cargarDatos (){
    const productos = JSON.parse (localStorage.getItem ('productos') || '[]');
    const clientes = JSON.parse (localStorage.getItem ('clientes') || '[]');
    const reservas = JSON.parse (localStorage.getItem ('reservas') || '[]');
    const membresias = JSON.parse (localStorage.getItem ('membresias') || '[]');

    this.totalProductos = productos.length;
    this.totalClientes = clientes.length;
    this.totalReservas = reservas.length;
    this.totalMembresias = membresias.length;}}