import { computed, Injectable, signal } from '@angular/core';
import { Project } from '../models/project';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
    projects = signal<Project[]>([
        {
            id: 1,
            title: 'Angular Todo App',
            description: '使用 Angular 開發任務管理系統，包含新增、編輯、刪除、篩選與 localStorage 資料保存',
            technologies: ['Angular', 'TypeScript', 'Signals', 'Router', 'localStorage'],
            image: '/images/angular-todo.png',
            featured: true,
        },
        {
            id: 2,
            title: '阿坤企業社官網',
            description: '使用 WordPress 建置企業網站，包含 RWD、網站部署與 SEO、流量追蹤設定',
            technologies: ['WordPress', 'PHP', 'MySQL','GA4','GTM','SEO'],
            image: '/images/akun-website.png',
            featured: true,
        },
        {
            id: 3,
            title: '留白商店',
            description: '使用 WordPress 與 WooCommerce 建立電商測試網站，實作商品展示與購物流程',
            technologies: ['WordPress', 'PHP', 'MySQL', 'Linux', 'WooCommerce'],
            image: '/images/liubai-shop.png',
            featured: false,
        },
    ]);

    featuredProjects = computed(() => 
        this.projects().filter(project => project.featured));

    
}
