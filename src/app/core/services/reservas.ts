import { Injectable } from '@angular/core';
import { Reserva } from '../models/reserva';

@Injectable({
  providedIn: 'root'})

export class ReservasService {reservas: Reserva [] = [];
  constructor () 
    {const data = localStorage.getItem ('reservas');

    if (data)
      {this.reservas = JSON.parse (data);}}

  obtenerReservas (){
    return this.reservas;}

  agregarReserva (reserva:Reserva){this.reservas.push (reserva);
    localStorage.setItem ('reservas', JSON.stringify (this.reservas));}

  eliminarReserva (id:number){this.reservas = this.reservas.filter (r => r.id !== id);
    localStorage.setItem ('reservas', JSON.stringify (this.reservas));}}