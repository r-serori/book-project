# **アーキテクチャ・状態管理設計書**

本ドキュメントでは、アプリケーションの全体的なアーキテクチャ、状態管理の方針、およびデータフローの設計について記述します。

## **1\. アーキテクチャ概要**

本プロジェクトでは、**Next.js (App Router)** をベースに、関心の分離と保守性を重視したアーキテクチャを採用しています。

### **1.1 基本構造**

* **UIとロジックの分離**:  
  カスタムフック（src/hooks）にロジックとデータフェッチを集約し、コンポーネント（src/components）は表示とイベントハンドリングに集中させます。  
* **Feature-basedなコンポーネント分割**:  
  機能単位（features/）と再利用可能な部品（ui/）を明確に分離しています。

### **1.2 レイヤー構造**

| **レイヤー** | **ディレクトリ** | **責務** |

| **Page** | src/app/ | ルーティング、初期データ取得のトリガー |

| **Feature UI** | src/components/features/ | 特定のドメイン機能（エディタ、リスト等）のUI |

| **Common UI** | src/components/ui/ | ドメインに依存しない汎用UIパーツ |

| **Logic / State** | src/hooks/ | 状態管理、APIコールの統合 |

| **Data Access** | src/lib/api/ | 外部APIとの通信、型変換 |

| **Validation** | src/lib/validation/ | 入力値およびAPIレスポンスの検証 |

## **2\. 状態管理方針**

アプリケーションの状態を以下の2種類に分類し、適切なツールで管理しています。

### **2.1 サーバー状態 (Server State)**

**ツール:** TanStack Query

APIから取得したデータ（コンテンツ一覧、詳細）はサーバー状態として扱います。

* **キャッシュ戦略**:  
  * staleTime: 60秒（過度な再取得を防ぐ）  
  * gcTime (cacheTime): デフォルト（5分）  
* **キー管理**:  
  * contentKeys オブジェクトでクエリキーを一元管理。  
  * 例: ['contents'], ['contents', id]  
* **データの同期**:  
  * 作成・更新・削除の成功時 (onSuccess) に invalidateQueries を実行し、自動的に最新データを再取得させます。

### **2.2 クライアント状態 (Client State)**

**ツール:** React.useState, React.Context

UIの一時的な状態や、ユーザーの入力中のデータはクライアント状態で管理します。

* **ローカル状態 (useState)**:  
  * フォームの入力値、モーダルの開閉、編集モードの切り替えなど、特定のコンポーネント内でのみ完結する状態。  
* **グローバル状態 (Context)**:  
  * アプリケーション全体で共有すべきUIの状態。  
  * 本アプリでは **Toast通知** (ToastContext) がこれに該当します。

## **3\. データフロー設計**

### **3.1 参照フロー (Read)**

```mermaid
graph LR  
    User[ユーザー] --> Page[Page Component]  
    Page --> Hook["Custom Hook (useContents)"]  
    Hook --> Query[React Query Cache]  
    Query -- キャッシュなし --> API[API Client]  
    API --> Server[Backend API]  
    API -- "Response + Zod Parse" --> Query  
    Query --> Hook  
    Hook --> Page
```

### **3.2 更新フロー (Write)**

```mermaid
graph LR  
    Form[Editor Component] --> Hook["Custom Hook (useUpdateContent)"]  
    Hook -- "Validation (Zod)" --> Hook  
    Hook --> Mutation[React Query Mutation]  
    Mutation --> API[API Client]  
    API --> Server[Backend API]  
    Server -- Success or Error --> Mutation  
    Mutation -- "Invalidate Queries" --> Query[React Query Cache]  
    Query -- Refetch --> Page["Page / Sidebar"]  
    Mutation -- "Show Toast" --> Toast[Toast Context]
```

## **4\. エラーハンドリング**

### **4.1 APIエラー**

* src/lib/api/client.ts の fetcher 関数でレスポンスステータスを一括チェックし、ApiError をスローします。  
* カスタムフック内でエラーを捕捉し、必要に応じてトースト通知などでユーザーにフィードバックします。

### **4.2 予期せぬエラー**

* Next.jsの error.tsxを使用し、レンダリング中の予期せぬエラーによるアプリ全体のクラッシュを防ぎます。

### **4.3 バリデーションエラー**

* **Zod** を使用し、スキーマ定義に基づいた堅牢なバリデーションを行います。  
* APIレスポンス: 型安全性確保のため、取得時にパースします。  
* フォーム入力: リアルタイムまたは送信時に検証し、UIにエラーメッセージを表示します。

## **更新履歴**

| 日付 | 内容 |
| :---- | :---- |
| 2026-01-31 | 初版作成 |
