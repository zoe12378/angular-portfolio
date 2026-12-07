
import { Component, inject, OnInit, signal } from '@angular/core'; // 【修改】新增 signal
import { ProjectService } from '../../core/services/project'; // 匯入作品資料服務
import { ActivatedRoute, RouterLink } from '@angular/router'; // 匯入路由功能
import { Project } from '../../core/models/project'; // 匯入作品資料模型

// 【新增】記帳 App 圖片資料型別
interface GalleryImage {
  src: string; // 圖片路徑
  title: string; // 圖片標題
  description: string; // 功能說明
}

@Component({
  imports: [RouterLink], // 匯入 RouterLink
  selector: 'app-project-detail', // 元件選擇器
  styleUrl: './project-detail.css', // 元件 CSS
  templateUrl: './project-detail.html', // 元件 HTML
})
export class ProjectDetail implements OnInit {

  projectService = inject(ProjectService); // 注入作品服務
  route = inject(ActivatedRoute); // 注入目前路由
  project: Project | undefined; // 儲存目前的作品

  // 【新增】記帳 App 五張功能截圖
  financeGallery: GalleryImage[] = [
    {
      src: '/images/finance/finance-categories.jpg', // 【修改】收支分類
      title: '收支分類',
      description: '依照不同分類記錄收入與支出。',
    },
    {
      src: '/images/finance/finance-records.jpg', // 【修改】記帳紀錄
      title: '記帳紀錄與統計',
      description: '查看收支紀錄、分類統計及目前結餘。',
    },
    {
      src: '/images/finance/finance-character.jpg', // 【修改】角色切換
      title: '角色與場景切換',
      description: '選擇角色及場景，體驗皇室宮廷風格的互動介面。',
    },
    {
      src: '/images/finance/finance-ai.jpg', // 【修改】AI 對話
      title: 'AI 理財對話',
      description: '透過對話介面與 AI 互動。',
    },
    {
      src: '/images/finance/finance-receipt.jpg', // 【修改】發票掃描
      title: '發票掃描',
      description: '顯示發票日期、店家資訊及消費明細。',
    },
  ];

  // 【新增】使用 Signal 記錄目前圖片索引
  currentImageIndex = signal(0);

  // 【保留】元件初始化時取得作品資料
  ngOnInit(): void {
    this.getProject(); // 根據路由取得作品
  }

  // 【保留】根據網址 ID 取得作品
  getProject(): void {
    const idParam = this.route.snapshot.paramMap.get('id'); // 取得路由 ID

    if (idParam === null) { // 如果沒有 ID
      return; // 結束執行
    }

    const projectId = Number(idParam); // 將 ID 轉成數字

    if (Number.isSafeInteger(projectId) && projectId > 0) { // 驗證 ID
      this.project = this.projectService.projects().find( // 找到對應作品
        item => item.id === projectId // 比對作品 ID
      );
    }
  }

  // 【新增】顯示上一張圖片
  previousImage(): void {
    this.currentImageIndex.update(index => // 更新 Signal
      (index - 1 + this.financeGallery.length) % this.financeGallery.length // 循環切換
    );
  }

  // 【新增】顯示下一張圖片
  nextImage(): void {
    this.currentImageIndex.update(index => // 更新 Signal
      (index + 1) % this.financeGallery.length // 循環切換
    );
  }

  // 【新增】點擊圓點切換指定圖片
  goToImage(index: number): void {
    if (index >= 0 && index < this.financeGallery.length) { // 驗證索引
      this.currentImageIndex.set(index); // 切換到指定圖片
    }
  }
}
