import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable ({
  providedIn: 'root'})

export class ProductosService {
  productos: Producto [] = [];

  constructor () {
    const data = localStorage.getItem ('productos');

    if (data){
      this.productos = JSON.parse (data);}}

  obtenerProductos (){
    return this.productos;}

  agregarProducto(producto:Producto){
    this.productos.push (producto);
    localStorage.setItem ('productos', JSON.stringify (this.productos));}

  eliminarProducto(id:number){
    this.productos = this.productos.filter (p => p.id !== id);
    localStorage.setItem ('productos', JSON.stringify (this.productos));}}