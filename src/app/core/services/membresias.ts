import { Injectable } from '@angular/core';
import { Membresia } from '../models/membresia';

@Injectable({
  providedIn: 'root'})

export class MembresiasService {
  membresias:Membresia [] = [];

  constructor () {
    const data = localStorage.getItem ('membresias');

    if (data){
      this.membresias = JSON.parse (data);}}

  obtenerMembresias (){
    return this.membresias;}

  agregarMembresia (membresia:Membresia){this.membresias.push (membresia);
    localStorage.setItem ('membresias',JSON.stringify (this.membresias));}

  eliminarMembresia (id:number){this.membresias = this.membresias.filter (m => m.id !== id);
    localStorage.setItem ('membresias',JSON.stringify (this.membresias));}}