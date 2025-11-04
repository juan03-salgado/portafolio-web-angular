import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ExperienciasService } from '../../../service/experiencias.service';
import { Experiencias } from '../../../entitys/experiencias';

@Component({
  selector: 'app-admin-experiencias-put',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-experiencias-put.component.html',
  styleUrl: './admin-experiencias-put.component.css'
})
export class AdminExperienciasPutComponent implements OnInit {

  id: any;
  titulo: string = '';
  descripcion: string = '';
  tecnologias: string [] = [];

  constructor(private experienciasService: ExperienciasService,
    private route: ActivatedRoute,
    private router: Router
  ){}
 
  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.id = id;
      this.loadExperiencias(this.id);
    })
  }

  loadExperiencias(id: string) {
    this.experienciasService.getExperienciaId(id).subscribe({
      next: (experiencia) => {
        this.id = experiencia._id;
        this.titulo = experiencia.titulo;
        this.descripcion = experiencia.descripcion;
        this.tecnologias = experiencia.tecnologias;
    },
      error: (err) => {
        console.error("Error al actualizar la experiencia", err);
        // @ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Error',
          text: 'Experiencia no encontrada',
          icon: 'error'
      });
    }
  });
}

  updateExperiencia(): void{
    const experiencia = new Experiencias(this.id, this.titulo, this.descripcion, this.tecnologias);
    console.log(experiencia);
    this.experienciasService.actualizarExperiencia(experiencia).subscribe(
      () => console.log('Experiencia actualizada')
    );
     // @ts-ignore
    Swal.fire({
      position: 'top',
      title: 'Experiencia actualizada con exito',
      icon: 'success'
    }).then(() => {
    this.router.navigate(['/admin-experiencias']);
  });
  }
}


