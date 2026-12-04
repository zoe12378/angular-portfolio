import { Component, inject } from '@angular/core';
import { ProjectService } from '../../core/services/project';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  projectService = inject(ProjectService);
  
}
