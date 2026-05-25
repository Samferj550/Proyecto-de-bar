import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Layout } from '../../shared/layout/layout';
import { Venta } from '../../core/models/venta';
import { VentasService } from '../../core/services/ventas';
import { ToastService } from '../../core/services/toast';

@Component({
  selector: 'app-ventas',
  imports: [CommonModule, FormsModule, Layout],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css'})

export class Ventas {
  ventas: Venta [] = [];
  cliente = '';
  producto = '';
  cantidad = 1;
  precio = 0;

  constructor(
    private toastService:ToastService, 
    private ventasService:VentasService){this.ventas = this.ventasService.obtenerVentas ();}

  agregarVenta (){
    if (
      !this.cliente ||
      !this.producto ||
      this.cantidad <= 0 ||
      this.precio <= 0){this.toastService.mostrar ('Datos inválidos', 'error');;
      return;}

    const total = this.cantidad * this.precio;
    const nuevaVenta: Venta = {
      id: Date.now (),
      cliente: this.cliente,
      producto: this.producto,
      cantidad: this.cantidad,
      precio: this.precio,
      total: total,
      fecha: new Date ().toLocaleDateString ()};

    this.ventasService.agregarVenta (nuevaVenta);
    this.toastService.mostrar ('Venta registrada correctamente');
    this.ventas = this.ventasService.obtenerVentas ();
    this.cliente = '';
    this.producto = '';
    this.cantidad = 1;
    this.precio = 0;}

  eliminarVenta (id:number){this.ventasService.eliminarVenta (id);
    this.ventas = this.ventasService.obtenerVentas ();}}