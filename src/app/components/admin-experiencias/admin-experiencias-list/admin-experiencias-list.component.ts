import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ExperienciasService } from '../../../service/experiencias.service';
import { Experiencias } from '../../../entitys/experiencias';

@Component({
  selector: 'app-admin-experiencias-list',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './admin-experiencias-list.component.html',
  styleUrl: './admin-experiencias-list.component.css'
})
export class AdminExperienciasListComponent implements OnInit {

  experiencias: Experiencias[] = [];
  
  constructor(private experienciasService: ExperienciasService){}
  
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

  deleteExperiencia(id: string){
    //@ts-ignore
    Swal.fire({
    position: 'top',
    title: '¿Estás seguro?',
    text: "¡No podrás revertir esto!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: '¡Sí, bórralo!'
  }).then((result: any) => {
    if (result.isConfirmed) {
      this.experienciasService.eliminarExperiencia(id).subscribe(
        () => this.listExperiencias()
      );  
    }
  });
}

  editExperiencia(experiencia: Experiencias){
    this.experienciasService.actualizarExperiencia(experiencia).subscribe(
      () => this.listExperiencias()
    )
  }
}

