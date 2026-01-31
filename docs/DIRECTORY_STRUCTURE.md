# **ディレクトリ構成設計**

## **参考資料**

* [Next.js 公式ドキュメント \- プロジェクト構造](https://nextjsjp.org/docs/app/getting-started/project-structure)

## **ディレクトリ構成**

book-project/  
├── src/  
│   ├── app/                      \# App Router（ルーティング専用）  
│   │   ├── layout.tsx            \# ルートレイアウト（HTML構造、フォント、プロバイダ）  
│   │   ├── page.tsx              \# トップページ  
│   │   ├── loading.tsx           \# グローバルローディングUI  
│   │   ├── error.tsx             \# グローバルエラーUI  
│   │   ├── not-found.tsx         \# 404ページ  
│   │   ├── globals.css           \# グローバルスタイル (Tailwind CSS v4)  
│   │   └── contents/             \# コンテンツ管理機能のルート  
│   │       ├── page.tsx          \# コンテンツ一覧・編集ページ  
│   │       └── page.test.tsx     \# 統合テスト  
│   │  
│   ├── components/               \# UIコンポーネント  
│   │   ├── features/             \# 機能単位のコンポーネント (ドメイン依存)  
│   │   │   ├── Contents/         \# コンテンツ管理機能  
│   │   │   │   ├── Editor/       \# エディタ機能  
│   │   │   │   │   ├── Editor.tsx  
│   │   │   │   │   ├── Editor.test.tsx  
│   │   │   │   │   ├── ContentTextarea.tsx  
│   │   │   │   │   └── ContentTextarea.test.tsx  
│   │   │   │   ├── Sidebar/      \# サイドバー機能  
│   │   │   │   │   ├── ContentsSidebar.tsx  
│   │   │   │   │   ├── ContentsSidebar.test.tsx  
│   │   │   │   │   ├── ContentListItem.tsx  
│   │   │   │   │   └── ContentListItem.test.tsx  
│   │   │   │   └── Header/       \# ヘッダー機能（モバイル用など）  
│   │   │   │       └── MobileHeader.tsx  
│   │   │  
│   │   └── ui/                   \# 汎用UIコンポーネント (ドメイン非依存)  
│   │       ├── Button/  
│   │       │   ├── Button.tsx  
│   │       │   └── Button.test.tsx  
│   │       ├── IconButton/  
│   │       │   ├── IconButton.tsx  
│   │       │   └── IconButton.test.tsx  
│   │       ├── Toast/  
│   │       │   ├── Toast.tsx  
│   │       │   ├── Toast.test.tsx  
│   │       │   └── ToastContainer.tsx  
│   │       └── icons/            \# アイコンコンポーネント  
│   │           ├── index.ts      \# アイコン一括エクスポート  
│   │           └── [IconName].tsx  
│   │  
│   ├── contexts/                 \# React Context  
│   │   ├── ToastContext.tsx      \# トースト通知の状態管理  
│   │   └── ToastContext.test.tsx  
│   │  
│   ├── hooks/                    \# カスタムフック  
│   │   ├── useContents.ts        \# コンテンツのCRUD操作 (React Query)  
│   │   ├── useContents.test.ts   \# フックのテスト  
│   │   └── useToast.ts           \# トースト操作用フック  
│   │  
│   ├── lib/                      \# ユーティリティ・ヘルパー  
│   │   ├── api/                  \# API通信  
│   │   │   ├── client.ts         \# APIクライアント（fetch wrapper）  
│   │   │   └── content.ts        \# コンテンツAPI定義  
│   │   ├── validation/           \# バリデーション (Zod)  
│   │   │   └── schemas/  
│   │   │       ├── contentSchema.ts \# API型定義  
│   │   │       └── formSchema.ts    \# フォームバリデーション  
│   │   ├── providers/            \# プロバイダコンポーネント  
│   │   │   └── QueryProvider.tsx \# React Query設定  
│   │   └── utils/                \# 汎用ユーティリティ  
│   │       └── index.ts          \# cn関数など  
│   │  
│   └── types/                    \# 型定義 (必要に応じて)  
│  
├── public/                       \# 静的ファイル  
│   └── icons/                    \# SVGアイコンファイル  
│  
├── docs/                         \# ドキュメント  
│   ├── ARCHITECTURE.md           \# アーキテクチャ設計書  
│   ├── DESIGN\_SPEC.md            \# デザイン仕様書  
│   ├── TECH\_STACK.md             \# 技術選定ドキュメント  
│   └── DIRECTORY\_STRUCTURE.md    \# 本ファイル  
│  
├── jest.config.ts                \# Jest設定  
├── jest.setup.ts                 \# Jestセットアップ  
├── next.config.ts                \# Next.js設定  
├── tailwind.config.ts            \# Tailwind CSS設定  
├── tsconfig.json                 \# TypeScript設定  
├── package.json  
└── README.md

## **各ディレクトリの責務**

### **src/app/ \- ルーティング専用**

Next.js App Routerの規則に従い、**ルーティングに関するファイルのみ**を配置します。

| ファイル | 役割 |
| :---- | :---- |
| layout.tsx | 全ページ共通のレイアウト（HTML構造、フォント設定、Provider） |
| page.tsx | ページのエントリーポイント |
| globals.css | グローバルスタイル |
| contents/ | コンテンツ管理機能のルートディレクトリ |

**注意**: ビジネスロジックや複雑なUIコンポーネントはここには置かず、src/components や src/hooks に委譲します。

### **src/components/ \- UIコンポーネント**

2つの主要なサブディレクトリで分類します：

#### **features/ \- 機能単位**

特定の機能（ドメイン）に紐づくコンポーネント。ビジネスロジックを含むことがあります。

* Contents/ \- コンテンツ管理機能  
  * Editor/ \- 記事編集エリア  
  * Sidebar/ \- 記事一覧サイドバー  
  * MobileHeader/ \- モバイル用ヘッダー

#### **ui/ \- 汎用UI**

特定の機能に依存しない、再利用可能な汎用コンポーネント。

* Button/ \- ボタン  
* IconButton/ \- アイコンボタン  
* Toast/ \- トースト通知  
* icons/ \- SVGアイコンラッパー

### **src/hooks/ \- カスタムフック**

データ取得・状態管理のロジックをまとめたもの。

| フック | 責務 |
| :---- | :---- |
| useContents | コンテンツの一覧取得、単一取得、作成、更新、削除 |
| useToast | トースト通知の呼び出し |

### **src/lib/ \- ユーティリティ**

#### **api/ \- API通信**

* client.ts \- fetch wrapper（エラーハンドリング、共通ヘッダー）  
* content.ts \- コンテンツ関連のAPIエンドポイント定義

#### **validation/ \- バリデーション (Zod)**

* schemas/contentSchema.ts \- APIレスポンスの型定義  
* schemas/formSchema.ts \- 入力フォームのバリデーションロジック

#### **providers/**

* QueryProvider.tsx \- TanStack Queryのクライアント設定

## **コンポーネントのファイル構成**

各コンポーネントは基本的に以下の構成とします：

ComponentName/  
├── ComponentName.tsx       \# コンポーネント本体  
└── ComponentName.test.tsx  \# テストファイル

必要に応じて、子コンポーネントも同ディレクトリに配置します。

## **更新履歴**

| 日付 | 内容 |
| :---- | :---- |
| 2026-01-31 | 初版作成 |
