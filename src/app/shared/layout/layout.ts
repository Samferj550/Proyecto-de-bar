import { Component } from '@angular/core';
import { Toast } from '../toast/toast';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  imports: [RouterModule, Toast, CommonModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css'})

export class Layout {
  rol: any;

  constructor (private router: Router){
    const usuario = JSON.parse (localStorage.getItem ('usuario') || '{}');

this.rol = usuario.rol;}

  logout (){localStorage.removeItem ('usuario');
    this.router.navigate (['']);}}