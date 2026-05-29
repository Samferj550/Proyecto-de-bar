import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'})

export class ToastService {
  mensaje = '';
  tipo = 'success';
  visible = false;
  mostrarToast: any;

  mostrar (mensaje: string, tipo: string = 'success'){
    this.mensaje = mensaje;
    this.tipo = tipo;
    this.visible = true;

    setTimeout (() => {this.visible = false;},3000);}}