
import { computed, Injectable, signal } from '@angular/core'; // 匯入 Angular Service、Signal 與 computed
import { Project } from '../models/project'; // 匯入 Project 資料模型

@Injectable({
  providedIn: 'root', // 讓整個 Angular 專案共用此 Service
})
export class ProjectService {

  // 【修改】更新四個作品的技術貢獻與問題解決內容
  projects = signal<Project[]>([
    {
      id: 1, // 作品 ID
      title: 'Angular Todo App', // 作品名稱
      description: '使用 Angular 開發任務管理系統，包含新增、編輯、刪除、篩選與 localStorage 資料保存', // 簡介
      technologies: ['Angular', 'TypeScript', 'Signals', 'Router', 'localStorage'], // 使用技術
      image: '/images/angular-todo.png', // 作品截圖
      featured: true, // 首頁精選作品

      // 【保留】專案背景
      background:
        '為了熟悉 Angular 與 TypeScript 的實際應用，開發一套可管理日常待辦事項的網頁系統，並透過專案實作理解元件、資料綁定與狀態管理。',

      // 【保留】主要功能
      features: [
        '新增、編輯與刪除待辦事項', // CRUD
        '切換待辦事項的完成狀態', // 狀態切換
        '依照完成狀態篩選待辦事項', // 篩選功能
        '透過 localStorage 保存資料', // 資料持久化
      ],

      // 【修改】更明確呈現實際開發內容
      responsibilities: [
        '使用 Angular 與 TypeScript 獨立開發待辦事項管理功能', // 前端開發
        '運用 Angular Signals 管理任務狀態與畫面更新', // 狀態管理
        '實作新增、編輯、刪除、篩選及完成狀態切換等互動功能', // 使用者互動
        '整合 localStorage，完成任務資料的保存與讀取', // 資料保存
      ],

      // 【修改】技術挑戰 → 解決方式 → 成果
      challenges: [
        '資料狀態同步：在新增、編輯及刪除任務時，需要同步更新任務列表與完成狀態。透過 Angular Signals 管理任務資料，搭配資料綁定更新畫面，讓操作結果能即時反映在介面上。', // Signals 狀態管理

        '任務篩選邏輯：任務完成狀態改變時，需要同步調整目前顯示的列表。依照使用者選擇的篩選條件處理任務資料，讓全部、未完成與已完成列表顯示正確內容。', // 篩選功能

        '資料持久化：一般前端狀態在頁面重新整理後會消失，因此使用 localStorage 儲存任務資料，並於初始化時讀取，讓使用者重新開啟頁面後仍可保留原有任務。', // localStorage
      ],

      githubUrl: 'https://github.com/zoe12378/Angular-TODO-Workspace', // GitHub 原始碼
    },

    {
      id: 2, // 作品 ID
      title: '阿坤企業社官網', // 作品名稱
      description: '使用 WordPress 建置企業網站，包含 RWD、網站部署與 SEO、流量追蹤設定', // 簡介
      technologies: ['WordPress', 'PHP', 'MySQL', 'GA4', 'GTM', 'SEO'], // 使用技術
      image: '/images/akun-website.png', // 作品截圖
      featured: true, // 首頁精選作品

      // 【保留】專案背景
      background:
        '為企業建置官方網站，讓訪客能了解公司資訊及服務內容，同時實作網站部署、響應式設計與基礎搜尋引擎優化。',

      // 【保留】主要功能
      features: [
        '企業資訊與服務內容展示', // 企業形象網站
        '響應式網頁設計（RWD）', // 不同裝置
        '網站 SEO 基礎設定', // 搜尋引擎優化
        'GA4、GTM 與網站流量追蹤設定', // 流量分析
        '網站 Sitemap 與搜尋引擎收錄設定', // GSC
      ],

      websiteUrl: 'https://akun.com.tw/',

      // 【修改】強調網站建置與維護能力
      responsibilities: [
        '使用 WordPress 建置企業形象網站，規劃網站內容與頁面版型', // 網站建置
        '調整桌面與手機版的響應式介面', // RWD
        '透過 AWS Lightsail 部署與管理網站環境', // 網站部署
        '整合 GA4、GTM、GSC 與 Sitemap，設定網站追蹤及 SEO', // 網站分析
        '檢查網站載入效能並進行基礎優化', // 效能優化
      ],

      // 【修改】技術挑戰 → 解決方式 → 成果
      challenges: [
        '響應式版面調整：網站在不同螢幕尺寸下，可能出現內容排列或間距不一致的情況。透過調整 WordPress 頁面版型與響應式設定，逐頁檢查文字、圖片及內容區塊，改善手機版的閱讀與操作體驗。', // RWD

        '網站流量追蹤：需要確認訪客操作事件與流量資料能正確傳送至分析工具。整合 GA4 與 GTM，設定網站追蹤事件，並透過測試工具檢查事件觸發與資料接收情況。', // GA4、GTM

        '網站部署與 SEO：網站上線後仍需處理載入效能及搜尋引擎收錄設定。透過 AWS Lightsail 管理網站環境，搭配 GSC、Sitemap 與基礎 SEO 設定，並檢查網站資源載入情況，改善網站維護與搜尋引擎可讀取性。', // 部署與 SEO
      ],
    },

    {
      id: 3, // 作品 ID
      title: '留白商店', // 作品名稱
      description: '使用 WordPress 與 WooCommerce 建立電商測試網站，實作商品展示與購物流程', // 簡介
      technologies: ['WordPress', 'PHP', 'MySQL', 'Linux', 'WooCommerce'], // 使用技術
      image: '/images/liubai-shop.png', // 作品截圖
      featured: false, // 不顯示於首頁精選

      // 【保留】專案背景
      background:
        '為了熟悉電商網站的建置流程，使用 WordPress 搭配 WooCommerce 開發測試商店，了解從商品展示、購物車到結帳流程的整合方式。',

      // 【保留】主要功能
      features: [
        '商品展示與商品資訊管理', // 商品功能
        '購物車與結帳流程', // 購物流程
        'WooCommerce 商店設定', // 電商管理
        '綠界金流測試環境整合', // 金流測試
      ],

      websiteUrl: 'https://liubai-shop.ddns.net/',

      // 【修改】區分網站建置與測試工作
      responsibilities: [
        '使用 WordPress 與 WooCommerce 建立電商測試網站', // 電商建置
        '設定商品資訊、商品展示頁面與商店相關功能', // 商品管理
        '規劃並調整商店介面與網頁版型', // 介面設計
        '測試購物車、結帳及綠界金流測試流程', // 功能驗證
      ],

      // 【修改】技術挑戰 → 解決方式 → 成果
      challenges: [
        '購物流程整合：電商網站需要串接商品、購物車、結帳與訂單等相關功能。透過 WooCommerce 完成商店設定，並逐步測試商品加入購物車、填寫訂單資料與結帳操作，確認基本購物流程的連貫性。', // WooCommerce

        '第三方金流串接：金流功能除了顯示付款方式，也需要確認外部服務設定與交易流程。使用綠界提供的測試環境進行金流設定及交易測試，了解 WooCommerce 與第三方支付服務的整合方式。', // 綠界金流

        '商品展示與操作體驗：商品資訊需要清楚呈現，也要讓訪客容易找到購物與結帳功能。透過調整商品頁面、商店導覽與相關版型，讓網站視覺風格與購物流程保持一致。', // UI/UX
      ],
    },

    // ================================
    // 【新增】第四個作品：朕的理財小能手
    // ================================
    {
      id: 4, // 作品 ID
      title: '朕的理財小能手', // 作品名稱
      description: '結合 AI 理財建議、發票掃描與財務圖表的皇室宮廷風記帳 APP', // 簡介
      technologies: ['Flutter', 'Dart', 'Firebase', 'Python', 'AI'], // 使用技術
      image: '/images/finance-app.png', // 作品圖片
      featured: true, // 首頁精選作品

      // 【保留】專案背景
      background:
        '希望透過皇室宮廷風格的互動介面，讓記帳過程更有趣，並結合財務報表與 AI 理財建議，協助使用者管理日常收支與財務目標。',

      // 【保留】主要功能
      features: [
        '會員登入與資料管理', // 會員功能
        '收入與支出記帳', // 記帳功能
        '財務圖表與收支分析', // 財務分析
        'AI 理財建議', // AI 功能
        '發票掃描', // 發票辨識
        '理財目標管理', // 目標功能
        '主題角色與介面切換', // 宮廷風格互動
      ],

      // 【修改】強調個人實作與團隊整合工作
      responsibilities: [
        '使用 Flutter 與 Dart 開發 APP 前端介面', // Flutter
        '負責會員、記帳、理財目標及主題角色相關功能', // 個人模組
        '串接 Firebase，完成相關功能的資料讀取與更新', // 資料整合
        '參與多個功能模組的整合與功能測試', // 團隊協作
        '協助角色與場景素材製作，呈現皇室宮廷風格', // 介面素材
      ],

      // 【修改】技術挑戰 → 解決方式 → 成果
      challenges: [
        '跨模組資料整合：會員、記帳及理財目標等功能需要共享或更新相關資料。透過 Firebase 串接資料讀取與更新流程，整合前端畫面與資料處理邏輯，並進行跨頁面測試，確認各功能可以正常運作。', // Firebase

        '主題介面與操作體驗：宮廷風格的角色及場景設計，需要兼顧美觀與日常記帳的操作便利性。將主題視覺整合至角色、配色與介面元素，並保留清楚的記帳和目標管理流程，讓使用者能順利操作。', // UI/UX

        '團隊開發與程式整合：不同成員開發的功能模組，在整合時需要確認資料結構與畫面流程是否一致。透過功能分工、整合測試及問題排除，逐步串接各模組與 Firebase 資料處理流程，提升整體系統的完整性。', // 系統整合
      ],
    },
  ]);

  // 【保留】首頁精選作品篩選功能
  featuredProjects = computed(() =>
    this.projects().filter(project => project.featured) // 只回傳精選作品
  );
}
