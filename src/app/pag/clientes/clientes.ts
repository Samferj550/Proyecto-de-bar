import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Layout } from '../../shared/layout/layout';
import { Cliente } from '../../core/models/cliente';
import { ClientesService } from '../../core/services/clientes';

@Component({
  selector: 'app-clientes',
  imports: [CommonModule, FormsModule, Layout],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'})

export class Clientes {
  clientes: Cliente [] = [];
  nombre = '';
  correo = '';
  telefono = '';
  vip = false;

  constructor (
    private clientesService: ClientesService){this.clientes = this.clientesService.obtenerClientes ();}

  agregarCliente (){
    if (
      !this.nombre ||
      !this.correo ||
      !this.telefono){alert ('Datos inválidos');
      return;}

    const nuevoCliente: Cliente = {
      id: Date.now (),
      nombre: this.nombre,
      correo: this.correo,
      telefono: this.telefono,
      vip: this.vip};

    this.clientesService.agregarCliente (nuevoCliente);
    this.clientes = this.clientesService.obtenerClientes ();
    this.nombre = '';
    this.correo = '';
    this.telefono = '';
    this.vip = false;}

  eliminarCliente (id:number){this.clientesService.eliminarCliente (id);
    this.clientes = this.clientesService.obtenerClientes ();}}