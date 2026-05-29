import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Layout } from '../../shared/layout/layout';
import Chart from 'chart.js/auto';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-reportes',
  imports: [CommonModule, Layout],
  templateUrl: './reportes.html',
  styleUrl: './reportes.css'})

export class Reportes implements AfterViewInit {
  totalProductos = 0;
  totalClientes = 0;
  totalReservas = 0;
  totalMembresias = 0;
  totalVentas = 0;

  exportarPDF (){const doc = new jsPDF ();
    doc.setFontSize(20);
    doc.text ('Reporte General - Bar Cabaña', 20, 20);
    doc.setFontSize(14);
    doc.text (`Productos: ${this.totalProductos}`, 20, 50);
    doc.text (`Clientes: ${this.totalClientes}`, 20, 65);
    doc.text (`Reservas: ${this.totalReservas}`, 20, 80);
    doc.text (`Membresías VIP: ${this.totalMembresias}`, 20, 95);
    doc.text (`Ventas: ${this.totalVentas}`, 20, 110);
    doc.save('reporte-bar-cabana.pdf');}

  constructor (){
    const productos = JSON.parse (localStorage.getItem ('productos') || '[]');
    const clientes = JSON.parse (localStorage.getItem ('clientes') || '[]');
    const reservas = JSON.parse (localStorage.getItem ('reservas') || '[]');
    const membresias = JSON.parse (localStorage.getItem ('membresias') || '[]');
    const ventas = JSON.parse (localStorage.getItem ('ventas') || '[]');

    this.totalProductos = productos.length;
    this.totalClientes = clientes.length;
    this.totalReservas = reservas.length;
    this.totalMembresias = membresias.length;
    this.totalVentas = ventas.length;}

  ngAfterViewInit (){
    new Chart ('grafica', {
      type: 'doughnut',
      data: {labels: [
          'Productos',
          'Clientes',
          'Reservas',
          'VIP',
          'Ventas'],
      
        datasets: [{label: 'Estadísticas', data: [
            this.totalProductos,
            this.totalClientes,
            this.totalReservas,
            this.totalMembresias,
            this.totalVentas],
          
          backgroundColor: [
            '#ffb347',
            '#ff9800',
            '#ffcc80',
            '#ff7043',
            '#ffa726'],
          
          borderWidth: 0}]}});}}