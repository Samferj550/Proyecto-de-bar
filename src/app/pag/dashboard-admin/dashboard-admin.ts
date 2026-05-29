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
  pedidos: any[] = [];

  constructor (){this.cargarDatos ();}

  cargarDatos (){
    const productos = JSON.parse (localStorage.getItem ('productos') || '[]');
    const clientes = JSON.parse (localStorage.getItem ('clientes') || '[]');
    const reservas = JSON.parse (localStorage.getItem ('reservas') || '[]');
    const membresias = JSON.parse (localStorage.getItem ('membresias') || '[]');
    const pedidos = JSON.parse (localStorage.getItem ('pedidos') || '[]');

    this.totalProductos = productos.length;
    this.totalClientes = clientes.length;
    this.totalReservas = reservas.length;
    this.totalMembresias = membresias.length;
    this.pedidos = pedidos;}}