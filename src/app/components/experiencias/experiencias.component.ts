import { Component, OnInit } from '@angular/core';
import { ExperienciasService } from '../../service/experiencias.service';
import { Experiencias } from '../../entitys/experiencias';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-experiencias',
  standalone: true,
  imports: [CommonModule, RouterLink, NgxPaginationModule],
  templateUrl: './experiencias.component.html',
  styleUrl: './experiencias.component.css'
})
export class ExperienciasComponent implements OnInit {

  p: number = 1;
  experiencias: Experiencias[] = [];

  constructor(private experienciasService: ExperienciasService){ }

  habilidades = [
    { nombre: 'HTML', nivel: 25, color: 'bg-success', icono: ['devicon-html5-plain colored'] },
    { nombre: 'CSS', nivel: 15, color: 'bg-primary', icono: ['devicon-css3-plain colored'] },
    { nombre: 'JavaScript', nivel: 20, color: 'bg-info', icono: ['devicon-javascript-plain colored'] },
    { nombre: 'TypeScript', nivel: 23, color: 'bg-info', icono: ['devicon-typescript-plain colored'] },
    { nombre: 'Java', nivel: 18, color: 'bg-warning', icono: ['devicon-java-plain colored'] },
    { nombre: 'Spring Boot', nivel: 21, color: 'bg-success', icono: ['devicon-spring-plain colored'] },
    { nombre: 'Angular', nivel: 25, color: 'bg-danger', icono: ['devicon-angular-plain colored'] },
    { nombre: 'MySQL', nivel: 20, color: 'bg-dark', icono: ['devicon-mysql-plain colored'] },
    { nombre: 'MongoDB', nivel: 18, color: 'bg-warning', icono: ['devicon-mongodb-plain colored'] },
    { nombre: 'Github', nivel: 15, color: 'bg-dark', icono: ['devicon-github-original colored']},
  ]

  ngOnInit(): void {
    this.listExperiencias();
  }

  listExperiencias(){
    this.experienciasService.getExperiencias().subscribe(
      (data: Experiencias[]) => {
        this.experiencias = data;
        console.log("Experiencias cargadas: ", this.experiencias);
      }
    ), (error: any) => {
      console.error("Error al cargar las experiencias", error)
    }
  }

}
