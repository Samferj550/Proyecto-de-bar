import { Component } from '@angular/core';
import { Layout } from '../../shared/layout/layout';
import { ToastService } from '../../core/services/toast';

@Component({
  selector: 'app-menu',
  imports: [Layout],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})

export class Menu {

  constructor(private toastService: ToastService) {}

  pedirProducto(
    nombre:string,
    precio:string
  ){

    const usuario =
    JSON.parse(
      localStorage.getItem('usuario') || '{}'
    );

    const pedidos =
    JSON.parse(
      localStorage.getItem('pedidos') || '[]'
    );

    const nuevoPedido = {

      id:Date.now(),

      cliente:
      usuario.correo || 'Cliente',

      producto:nombre,

      precio:precio,

      estado:'Pendiente',

      fecha:
      new Date().toLocaleString()

    };

    pedidos.push(nuevoPedido);

    localStorage.setItem(
      'pedidos',
      JSON.stringify(pedidos)
    );

    this.toastService.mostrarToast(
      'Pedido enviado al administrador 🍷',
      'success'
    );}}