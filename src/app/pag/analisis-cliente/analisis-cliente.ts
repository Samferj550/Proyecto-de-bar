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

  recomendar(tipo:string){
    if (tipo === 'popular'){
      this.respuesta =`
        🍹 Mojito Tropical
        🔥 Producto más vendido esta semana
        ⭐ Preferido por clientes VIP
        📈 Incremento de pedidos: +32%`;}

    else if (tipo === 'promo'){
      this.respuesta =`
        💸 Promoción Inteligente Detectada
        2x1 en Mojitos Tropicales
        ⏰ Disponible: 8PM - 11PM
        📊 Promoción más efectiva del mes`;}

    else if (tipo === 'vip'){
      this.respuesta =`
        ⭐ Recomendación Exclusiva VIP
        🥃 Whisky Premium 18 años
        Incluye beneficios exclusivos y acceso preferencial.
        📈 Alta valoración de clientes premium`;}

    else if (tipo === 'grupos'){
      this.respuesta =`
        👥 Recomendación para grupos
        🍕 Tabla Mixta Premium
        Ideal para reuniones y eventos.
        🔥 Producto más compartido`;}

    else if (tipo === 'ligero'){
      this.respuesta =`
        🥗 Opción ligera recomendada
        Ensalada mediterránea
        🍋 Limonada natural;
        💪 Baja en calorías`;}

    else if (tipo === 'noche'){
      this.respuesta =`
        🌙 Recomendación nocturna
        🍸 Martini Black
        🎵 Ideal para ambiente nocturno
        🔥 Tendencia activa los viernes`;}}}