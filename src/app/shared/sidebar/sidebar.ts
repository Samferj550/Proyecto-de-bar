import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})

export class Sidebar {
  usuario: any;

  ngOnInit(){
    const data = localStorage.getItem ('usuario');

    if (data){
      this.usuario = JSON.parse (data);}}}
