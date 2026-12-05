
# Angular Portfolio｜個人前端作品集

使用 **Angular 22、TypeScript 與 CSS** 獨立開發的個人作品集網站，主要展示前端開發能力、實務經歷及專案成果。

本專案透過 Angular Router 建立多頁面架構，使用 Service 與 Signals 管理作品資料，搭配響應式網頁設計（RWD），完成可於不同裝置瀏覽的作品展示網站，並部署至 Firebase Hosting。

### 線上作品集

**[查看網站](https://angular-portfolio-zoe.web.app/)**

---

## 專案展示

### 首頁畫面

![portfolio 電腦版](./public/images/portfolio.png)

### 主要頁面

- **首頁**：個人介紹、技術能力及精選作品。
- **關於我**：學經歷、技術能力、實務經驗及證照。
- **作品列表**：集中展示開發作品及使用技術。
- **作品詳情**：呈現專案背景、功能、個人負責項目與技術挑戰。
- **404 頁面**：處理未定義的路由。

---

## 核心功能

### 1. 多頁面路由管理

使用 Angular Router 建立不同頁面，透過 `RouterLink` 進行導覽。

支援動態路由 `/projects/:id`，依照網址中的作品 ID 顯示對應的專案內容。

### 2. 作品資料管理

透過 `ProjectService` 集中管理作品資訊，包括：

- 作品名稱與介紹
- 使用技術
- 作品圖片
- 專案背景及功能
- 個人負責項目
- 技術挑戰與解決方式
- GitHub 與網站連結

使用 TypeScript Interface 定義 `Project` 資料結構，維持資料格式一致。

### 3. Signals 響應式資料管理

透過 Angular Signals 儲存作品清單，並使用 `computed()` 篩選首頁精選作品。

```typescript
featuredProjects = computed(() =>
  this.projects().filter(project => project.featured)
);
```

作品列表與首頁共用同一份 Service 資料，減少重複維護。

### 4. 動態作品詳情頁

使用 `ActivatedRoute` 讀取網址參數，取得對應作品資料。

- 依照作品 ID 顯示不同內容。
- 使用 `@if` 處理作品是否存在。
- 使用 `@for` 動態呈現技術、功能及開發經歷。
- 根據作品資料決定是否顯示 GitHub、Demo 或網站連結。

### 5. 響應式網頁設計

使用 HTML、CSS 與響應式版面配置，調整導覽列、作品卡片及內容區塊，使網站能適應不同螢幕尺寸。

### 6. Firebase Hosting 部署

使用 Firebase Hosting 部署 Angular 網站。

透過 Firebase Hosting Rewrite 設定，將路由請求導向 `index.html`，支援 Angular SPA 的頁面導覽。

---

## 使用技術

| 技術 | 應用方式 |
|---|---|
| Angular 22 | 前端框架、Standalone Components |
| TypeScript | 型別定義、資料與元件邏輯 |
| HTML / CSS | 頁面結構、樣式及 RWD |
| Angular Router | 頁面導航及動態路由 |
| Angular Signals | 作品資料狀態管理 |
| Computed | 首頁精選作品篩選 |
| Angular Service | 集中管理作品資料 |
| Firebase Hosting | 網站部署 |
| Git / GitHub | 版本控制 |

---

## 專案架構

```text
src/
├── app/
│   ├── core/
│   │   ├── models/
│   │   │   └── project.ts
│   │   └── services/
│   │       └── project.ts
│   │
│   ├── pages/
│   │   ├── home/
│   │   ├── about/
│   │   ├── projects/
│   │   ├── project-detail/
│   │   └── not-found/
│   │
│   ├── shared/
│   │   ├── navbar/
│   │   └── footer/
│   │
│   ├── app.ts
│   ├── app.html
│   └── app.routes.ts
│
├── index.html
├── main.ts
└── styles.css

public/
└── images/
```

### 架構說明

| 模組 | 主要職責 |
|---|---|
| App | 應用程式入口及共用版型 |
| Home | 個人介紹、技能及精選作品 |
| About | 經歷、技術能力與證照 |
| Projects | 顯示全部作品 |
| ProjectDetail | 顯示指定作品的詳細資訊 |
| ProjectService | 集中管理作品清單與精選作品 |
| Project Model | 定義作品資料型別 |
| Navbar / Footer | 共用導覽列與頁尾 |

### 資料流程

```mermaid
flowchart TD
    A["ProjectService"] --> B["Signal 儲存作品清單"]
    B --> C["Computed 篩選精選作品"]
    C --> D["Home 首頁展示"]
    B --> E["Projects 作品列表"]
    B --> F["ProjectDetail 查詢指定作品"]
```

---

## 路由設計

| 路徑 | 功能 |
|---|---|
| `/` | 首頁 |
| `/about` | 關於我 |
| `/projects` | 作品列表 |
| `/projects/:id` | 作品詳情 |
| `**` | 404 頁面 |

---

## 技術實作與開發挑戰

### 1. 共用作品資料管理

**需求：** 首頁精選作品、作品列表及詳情頁需要使用相同的專案資訊。

**實作方式：** 建立 ProjectService，使用 Signals 管理作品清單，並透過依賴注入供不同頁面使用。

**成果：** 將資料與畫面邏輯分離，減少不同頁面重複定義作品內容的情況。

### 2. 動態作品詳情頁

**需求：** 不同作品需要顯示專屬的背景、功能、技術及開發經歷。

**實作方式：** 使用 Angular Router 動態路由，透過 ActivatedRoute 取得作品 ID，再從 ProjectService 查找資料。

**成果：** 共用相同的詳情頁版型，根據資料動態產生不同作品的介紹。

### 3. 精選作品篩選

**需求：** 首頁只展示部分代表作品，而作品列表需要顯示全部作品。

**實作方式：** 透過作品資料中的 `featured` 屬性及 Angular `computed()` 產生精選作品清單。

**成果：** 不需另外維護一份首頁作品資料。

### 4. Angular 網站部署

**需求：** 讓作品集能透過公開網址瀏覽，並支援多頁面路由。

**實作方式：** 使用 Angular 建置正式版本，部署至 Firebase Hosting，並設定 SPA 路由 Rewrite。

**成果：** 完成個人作品集網站上線。

---

## 安裝與執行

### 1. 複製專案

```bash
git clone https://github.com/zoe12378/angular-portfolio.git
```

### 2. 進入專案資料夾

```bash
cd angular-portfolio
```

### 3. 安裝依賴套件

請先安裝與 Angular 22 相容的 Node.js 環境。

```bash
npm install
```

### 4. 啟動開發伺服器

```bash
npm start
```

開啟 `http://localhost:4200/`。

### 5. 建置正式版本

```bash
npm run build
```

---

## 關於本專案

本專案為個人獨立開發的 Angular 前端作品集，用來整理並展示過去的開發成果，同時實作 Angular 元件設計、Router、Signals、Service、資料模型及網站部署等技術。

持續透過實際開發累積前端經驗，期望投入 Angular／前端工程師相關工作。
