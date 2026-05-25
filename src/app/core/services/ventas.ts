import { Injectable } from '@angular/core';
import { Venta } from '../models/venta';

@Injectable({
  providedIn: 'root'})

export class VentasService {
  ventas: Venta [] = [];

  constructor () {
    const data = localStorage.getItem ('ventas');

    if (data){
      this.ventas = JSON.parse (data);}}

  obtenerVentas (){return this.ventas;}
  agregarVenta (venta:Venta){this.ventas.push(venta);
    localStorage.setItem ('ventas', JSON.stringify (this.ventas));}

  eliminarVenta (id:number){this.ventas = this.ventas.filter (v => v.id !== id);
    localStorage.setItem ('ventas', JSON.stringify (this.ventas));}}