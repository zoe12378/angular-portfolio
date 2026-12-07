// 【修改】作品資料模型
export interface Project {
  id: number; // 作品唯一識別碼
  title: string; // 作品名稱
  description: string; // 作品簡短介紹
  technologies: string[]; // 使用技術
  image: string; // 作品封面圖片
  featured: boolean; // 是否顯示於首頁精選作品

  // ===== 【新增】作品詳情資料 =====
  background: string; // 專案背景與開發目的
  features: string[]; // 主要功能
  responsibilities: string[]; // 個人負責項目
  challenges: string[]; // 開發挑戰與解決方式
  githubUrl?: string; // GitHub 連結（選填）
  demoUrl?: string; // Demo 連結（選填）
  websiteUrl?: string;
  videoUrl?: string; // YouTube 專案展示影片連結（選填）
}