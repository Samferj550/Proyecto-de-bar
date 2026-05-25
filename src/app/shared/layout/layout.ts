import { Component } from '@angular/core';
import { Topbar } from '../topbar/topbar';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-layout',
  imports: [Sidebar, Topbar],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}
