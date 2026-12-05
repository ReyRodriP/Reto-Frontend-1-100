import { Component } from '@angular/core';
import { Project, ProjectCard } from '../../components/project-card/project-card';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-home',
  imports: [ProjectCard, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  projects: Project[] = [
    {
      id: 6,
      title: 'Calculadora',
      description: 'Calculadora básica con operaciones matemáticas simples usando HTML, CSS y TypeScript.',
      images: [
        'img/6/Captura1.png',
        'img/6/Captura2.png',
      ],
      repository: 'https://github.com/100-frontend-projects/6.-Calculadora.git',
      demo: 'https://100-frontend-projects.github.io/6.-Calculadora/'
    },
    {
      id: 5,
      title: 'Cronómetro y Temporizador',
      description: 'Cronómetro con vueltas y un temporizador de cuenta atrás usando HTML, CSS, TypeScript y manipulación del DOM.',
      images: [
        'img/5/Captura1.png',
        'img/5/Captura2.png',
        'img/5/Captura3.png',
        'img/5/Captura4.png'
      ],
      repository: 'https://github.com/100-frontend-projects/5.-Cron-metro-y-temporizador.git',
      demo: 'https://100-frontend-projects.github.io/5.-Cron-metro-y-temporizador/'
    },
    {
      id: 4,
      title: 'Gestor de tareas',
      description: 'Gestor de tareas para hacer anotaciones rápidas y tener seguimiento del plazo previamente registrado',
      images: [
        'img/4/Captura1.png'
      ],
      repository: 'https://github.com/100-frontend-projects/4-Gestor-de-tareas.git',
      demo: 'https://100-frontend-projects.github.io/4-Gestor-de-tareas/'
    },
    {
      id: 3,
      title: 'Dashboard para Gimnasio',
      description: 'Un panel de administración responsive para gestionar un gimnasio.',
      images: [
        'img/3/Captura3.png'
      ],
      repository: 'https://github.com/100-frontend-projects/3.-Dashboard-de-Administraci-n-Gym.git',
      demo: 'https://100-frontend-projects.github.io/3.-Dashboard-de-Administraci-n-Gym/'
    },
    {
      id: 2,
      title: 'Landing Page Skullgirls',
      description: 'Una landing page para descubrir el universo del videojuego Skullgirls.',
      images: [
        'img/2/Captura2.0.png',
        'img/2/Captura2.1.png',
        'img/2/Captura2.2.png'
      ],
      repository: 'https://github.com/100-frontend-projects/Landing-Page-Skullgirls.git',
      demo: 'https://100-frontend-projects.github.io/Landing-Page-Skullgirls/'
    },
    {
      id: 1,
      title: 'Carta moderna',
      description: 'Una tarjeta de presentación con un diseño limpio y moderno.',
      images: [
        'img/1/Captura1.png'
      ],
      repository: 'https://github.com/100-frontend-projects/modern_card.git',
      demo: 'https://100-frontend-projects.github.io/modern_card/'
    }

  ]
}
