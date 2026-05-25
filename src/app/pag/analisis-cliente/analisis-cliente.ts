import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Layout } from '../../shared/layout/layout';

@Component({
  selector: 'app-analisis-cliente',
  imports: [CommonModule, Layout],
  templateUrl: './analisis-cliente.html',
  styleUrl: './analisis-cliente.css'})

export class AnalisisCliente {
  respuesta = '';
  
  recomendar (tipo:string){
    if (tipo === 'popular'){this.respuesta =
      `Mojito Tropical
      Producto más vendido
      Favorito de clientes VIP`;}

    else if (tipo === 'promo'){this.respuesta =
      `Promoción activa
      2x1 en Mojitos
      Después de las 8PM`;}

    else if (tipo === 'vip'){this.respuesta =
      `Recomendación VIP
      Whisky Premium 18 años
      Incluye beneficios exclusivos`;}

    else if (tipo === 'grupos'){this.respuesta =
      `Recomendación para grupos
      Combo Cabaña VIP
      Tabla mixta premium`;}

    else if (tipo === 'ligero'){this.respuesta =
      `Opción ligera
      Ensalada mediterránea
      Limonada natural`;}

    else if (tipo === 'noche'){this.respuesta =
      `Recomendación nocturna
      Martini Black
      Ideal para ambiente nocturno`;}}}