import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../core/services/project';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  skills = [
    { name: 'Angular', category: '前端框架' },
    { name: 'TypeScript', category: '程式語言' },
    { name: 'JavaScript', category: '網頁互動開發' },
    { name: 'HTML / CSS', category: '網頁結構與樣式設計' },
    { name: 'Git / GitHub', category: '版本控制與協作' },
    { name: 'Firebase', category: '後端服務與網站部署' },
  ];

  projectService = inject(ProjectService);
}
