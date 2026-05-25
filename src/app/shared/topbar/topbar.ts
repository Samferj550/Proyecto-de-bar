import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-topbar',
  imports: [],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css'})

export class Topbar {
  usuario: any;
  constructor (private router: Router){}

  ngOnInit (){
    const data = localStorage.getItem ('usuario');

    if (data){
      this.usuario = JSON.parse (data);}}

  cerrarSesion (){
    localStorage.removeItem ('usuario');
    this.router.navigate (['']);}}