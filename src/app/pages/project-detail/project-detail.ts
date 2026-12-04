import { Component, inject, OnInit } from '@angular/core';
import { ProjectService } from '../../core/services/project';
import { ActivatedRoute, RouterLink, } from '@angular/router';
import { Project } from '../../core/models/project';

@Component({
  imports: [RouterLink],
  selector: 'app-project-detail',
  styleUrl: './project-detail.css',
  templateUrl: './project-detail.html',
})
export class ProjectDetail implements OnInit{

  ngOnInit(){
    this.getProject();
  }
  projectService = inject(ProjectService);
  
  route = inject(ActivatedRoute);

  project: Project | undefined;
  
  getProject(){
    const idParam = this.route.snapshot.paramMap.get('id');
    if(idParam === null){
      return;
    }
    const projectId = Number(idParam);

    if(Number.isSafeInteger(projectId) && projectId > 0){
      this.project = this.projectService.projects().find(
        item => item.id === projectId 
      );
    }
  }
  
  
}
