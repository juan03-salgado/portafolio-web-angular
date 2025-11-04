import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ExperienciasService } from '../../../service/experiencias.service';
import { Experiencias } from '../../../entitys/experiencias';

@Component({
  selector: 'app-admin-experiencias-add',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './admin-experiencias-add.component.html',
  styleUrl: './admin-experiencias-add.component.css'
})
export class AdminExperienciasAddComponent implements OnInit {

  id: any;
  titulo: string = '';
  descripcion: string = '';
  tecnologias: string [] = [];

  constructor(private experienciasService: ExperienciasService,
    private router: Router
  ){}
  
  ngOnInit(): void {
  }

  addExperiencia(){
    if(!this.titulo || !this.descripcion || this.tecnologias.length === 0){
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Ops.. Algo salio mal',
        text: 'Por favor, complete todos los campos requeridos',
        icon: 'error'
    });
      return;
    }
    let experiencias = new Experiencias(this.id, this.titulo, this.descripcion, this.tecnologias);
    console.log(experiencias)

    this.experienciasService.crearExperiencia(experiencias).subscribe(
      data => console.log(data)
    );
    //@ts-ignore
    Swal.fire({
      position: 'top',
      title: 'Experiencia creada con exito',
      icon: 'success',
    }).then(() => {
      this.router.navigate(['/admin-experiencias'])
    })
    
  }
}
