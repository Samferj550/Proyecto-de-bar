import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Layout } from '../../shared/layout/layout';
import { Reserva } from '../../core/models/reserva';
import { ReservasService } from '../../core/services/reservas';

@Component({
  selector: 'app-reservas',
  imports: [CommonModule, FormsModule, Layout],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css'})

export class Reservas {
  reservas: Reserva [] = [];
  cliente = '';
  fecha = '';
  hora = '';
  personas = 1;

  constructor (private reservasService: ReservasService){
    this.reservas = this.reservasService.obtenerReservas ();}

  agregarReserva (){
    if (
      !this.cliente ||
      !this.fecha ||
      !this.hora ||
      this.personas <= 0){alert ('Datos inválidos');
      return;}

    const nuevaReserva: Reserva = {
      id: Date.now (),
      cliente: this.cliente,
      fecha: this.fecha,
      hora: this.hora,
      personas: this.personas,
      estado: 'Pendiente'};

    this.reservasService.agregarReserva(nuevaReserva);
    this.reservas = this.reservasService.obtenerReservas ();
    this.cliente = '';
    this.fecha = '';
    this.hora = '';
    this.personas = 1;}

  eliminarReserva (id:number){
    this.reservasService.eliminarReserva (id);
    this.reservas = this.reservasService.obtenerReservas ();}}