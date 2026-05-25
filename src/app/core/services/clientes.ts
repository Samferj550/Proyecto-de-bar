import { Injectable } from '@angular/core';
import { Cliente } from '../models/cliente';

@Injectable({
  providedIn: 'root'})

export class ClientesService {
  clientes: Cliente [] = [];

  constructor (){
    const data = localStorage.getItem ('clientes');

    if (data){
      this.clientes = JSON.parse (data);}}

  obtenerClientes (){return this.clientes;}

  agregarCliente (cliente:Cliente){this.clientes.push (cliente);
    localStorage.setItem ('clientes',JSON.stringify (this.clientes));}

  eliminarCliente (id:number){this.clientes = this.clientes.filter (c => c.id !== id);
    localStorage.setItem ('clientes',JSON.stringify (this.clientes));}}