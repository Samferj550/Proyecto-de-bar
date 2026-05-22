import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',})

export class Login {
  correo = '';
  password = '';

  usuarios = [
    {correo: 'admin@bar.com',
    password: '123',
    rol: 'admin'},

    {correo: 'staff@bar.com',
    password: '123',
    rol: 'staff'},

    {correo: 'cliente@bar.com',
    password: '123',
    rol: 'cliente'}];

  constructor (private router: Router){}

  iniciarSesion (){
    const usuario = this.usuarios.find (u =>
        u.correo === this.correo &&
        u.password === this.password);

    if(usuario){
      localStorage.setItem ('usuario', JSON.stringify (usuario));

      if (usuario.rol === 'admin'){
        this.router.navigate (['/admin']);}

      if (usuario.rol === 'staff'){
        this.router.navigate (['/staff']);}

      if (usuario.rol === 'cliente'){
        this.router.navigate (['/cliente']);}}

    else {alert ('Credenciales incorrectas');}}}