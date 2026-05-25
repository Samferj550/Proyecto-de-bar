import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Layout } from '../../shared/layout/layout';
import { Membresia } from '../../core/models/membresia';
import { MembresiasService } from '../../core/services/membresias';

@Component({
  selector: 'app-membresias',
  imports: [CommonModule, FormsModule, Layout],
  templateUrl: './membresias.html',
  styleUrl: './membresias.css'})

export class Membresias {
  membresias: Membresia [] = [];
  nombre = '';
  nivel = 'Bronze';
  descuento = 5;
  beneficios = '';

  constructor(
    private membresiasService:MembresiasService){this.membresias = this.membresiasService.obtenerMembresias();}

  agregarMembresia (){
    if (
      !this.nombre ||
      !this.beneficios){alert ('Datos inválidos');
      return;}

    const nuevaMembresia: Membresia = {
      id: Date.now (),
      nombre: this.nombre,
      nivel: this.nivel,
      descuento: this.descuento,
      beneficios: this.beneficios};

    this.membresiasService.agregarMembresia (nuevaMembresia);
    this.membresias = this.membresiasService.obtenerMembresias ();
    this.nombre = '';
    this.nivel = 'Bronze';
    this.descuento = 5;
    this.beneficios = '';}

  eliminarMembresia (id:number){this.membresiasService.eliminarMembresia (id);
    this.membresias = this.membresiasService.obtenerMembresias ();}}