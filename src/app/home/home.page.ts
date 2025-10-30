import { Component } from '@angular/core';

interface Dron {
  nombre: string;
  descripcion: string;
  precio: number;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  user: string = '';



   drones: Dron[] = [
  { nombre: 'DJI Mini 3', descripcion: 'Ligero y potente', precio: 450000 },
  { nombre: 'DJI Air 2S', descripcion: 'Cámara de 1 pulgada', precio: 900000 },
  { nombre: 'Mavic 3', descripcion: 'Calidad profesional', precio: 1800000 },
  { nombre: 'DJI Avata', descripcion: 'FPV inmersivo', precio: 1200000 },
  { nombre: 'Autel EVO Nano+', descripcion: 'Compacto y de alto rendimiento', precio: 750000 },
  { nombre: 'DJI Phantom 4 Pro', descripcion: 'Calidad cinematográfica', precio: 1600000 },
  { nombre: 'Parrot Anafi', descripcion: 'Diseño plegable', precio: 650000 },
  { nombre: 'Skydio 2+', descripcion: 'Autonomía avanzada', precio: 2000000 },
  { nombre: 'DJI Inspire 2', descripcion: 'Ideal para cineastas', precio: 3500000 },
  { nombre: 'Holy Stone HS720', descripcion: 'Económico y confiable', precio: 300000 },
  { nombre: 'Ryze Tello', descripcion: 'Perfecto para principiantes', precio: 150000 },
  { nombre: 'PowerVision PowerEgg X', descripcion: 'Dron y cámara de acción', precio: 1400000 }
];

  constructor() {
      const nav = history.state;
      this.user = nav.user || 'Invitado';
  }

}
