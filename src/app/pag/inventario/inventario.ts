import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Layout } from '../../shared/layout/layout';
import { Producto } from '../../core/models/producto';
import { ProductosService } from '../../core/services/productos';

@Component({
  selector: 'app-inventario',
  imports: [CommonModule, FormsModule, Layout],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css'})

export class Inventario {
  productos: Producto [] = [];
  nombre = '';
  precio = 0;
  stock = 0;

  constructor (private productosService:ProductosService){
    this.productos = this.productosService.obtenerProductos ();}

  agregarProducto (){
    if (
      !this.nombre ||
      this.precio <= 0 ||
      this.stock < 0){alert ('Datos inválidos');
      return;}

    const nuevoProducto: Producto = {
      id: Date.now (),
      nombre:this.nombre,
      precio:this.precio,
      stock:this.stock};

    this.productosService.agregarProducto (nuevoProducto);
    this.productos = this.productosService.obtenerProductos();
    this.nombre = '';
    this.precio = 0;
    this.stock = 0;}

  eliminarProducto (id:number){this.productosService.eliminarProducto(id);
    this.productos = this.productosService.obtenerProductos ();}}