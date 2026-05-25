import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const clienteGuard: CanActivateFn = () => {
  const router = inject (Router);
  const usuarioData = localStorage.getItem ('usuario');

  if (usuarioData){
    const usuario = JSON.parse (usuarioData);

    if (usuario.rol === 'cliente'){
      return true;}}

  router.navigate (['']);
  return false;};