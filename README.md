# Markdown Editor（Book Project） - Frontend

フロントエンド採用課題の実装です。

## 📋 目次

- [概要](#概要)
- [技術スタック](#技術スタック)
- [セットアップ](#セットアップ)
- [設計思想](#設計思想)
- [ディレクトリ構成](#ディレクトリ構成)
- [実装機能](#実装機能)
- [テスト](#テスト)
- [追加実装・改善点](#追加実装改善点)

---

## 概要

シンプルなMarkdownエディターアプリケーションです。サイドバーでページを管理し、メインエリアでタイトル・本文を編集できます。

### 主な機能

- サイドバーに全ページを一覧表示
- ページの新規作成（`+`ボタン）
- ページの削除（`ゴミ箱アイコン`ボタン）
- タイトル・本文の編集と保存
- リアルタイムバリデーション
- 保存成功・失敗時にトースト通知
- レスポンシブ対応

---

## 技術スタック

| カテゴリ | 技術 | バージョン | 選定理由 |
|---------|------|-----------|---------|
| **フレームワーク** | Next.js | 16.1.6 | App Router、React Server Components（SSR / CSR の切り替えが容易） |
| **言語** | TypeScript | 5.9 | 型安全性による品質向上 |
| **UI** | React | 19.2.3 | 最新のReact Compiler対応（自動メモ化など） |
| **スタイリング** | Tailwind CSS | 4.x | CSSフレームワーク |
| **サーバー状態管理** | TanStack Query | 5.x | キャッシュ管理 |
| **バリデーション** | Zod | 4.x | スキーマファースト設計 |
| **テスト** | Jest + Testing Library | 30.x / 16.x | ユーザー視点のテスト |

---

## セットアップ

### 前提条件

- Node.js >= 22
- npm >= 10
- バックエンドAPI（[recruit-frontend](https://github.com/ncdcdev/recruit-frontend)）が起動済み

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/r-serori/book-project.git
cd book-project

# 依存関係をインストール
npm install

# 開発サーバーを起動（ポート3001）
npm run dev
```

### 利用可能なスクリプト

| コマンド | 説明 |
|---------|------|
| `npm run dev` | 開発サーバー起動（http://localhost:3001） |
| `npm run build` | 本番ビルド |
| `npm run start` | 本番サーバー起動 |
| `npm run lint` | ESLint実行 |
| `npm run lint:fix` | ESLint自動修正 |
| `npm run format` | Prettier実行 |
| `npm test` | テスト実行 |
| `npm run test:watch` | テストウォッチモード |
| `npm run test:coverage` | カバレッジレポート生成 |
| `npm run type-check` | TypeScript型チェック |

### バックエンドAPI

```bash
# バックエンドリポジトリで実行
cd recruit-frontend
npm install
npm run migration:run
npm run build
npm run start
```

APIドキュメント: http://localhost:3000/api (Swagger UI)

---

## テスト方針

1. **ユーザー視点のテスト**
   - Testing Libraryの`getByRole`等を使用
   - 実装詳細ではなくユーザーが見る要素をテスト

2. **境界値テスト**
   - バリデーションの最小・最大値を網羅
   - エラーメッセージの検証

3. **アクセシビリティ**
   - aria属性の検証
   - キーボード操作のテスト

### テスト実行

```bash
# 全テスト実行
npm test

# ウォッチモード
npm run test:watch

# カバレッジ
npm run test:coverage
```

---

## ドキュメント

| ファイル | 内容 |
|----------|------|
| [docs/DESIGN_SPEC.md](./docs/DESIGN_SPEC.md) | デザイン仕様（カラー、タイポグラフィ、ボタン等） |
| [docs/DIRECTORY_STRUCTURE.md](./docs/DIRECTORY_STRUCTURE.md) | ディレクトリ構成の詳細 |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | アーキテクチャ・データフロー設計 |

---

## ライセンス

This project is for recruitment purposes only.

## **更新履歴**

| 日付 | 内容 |
| :---- | :---- |
| 2026-01-31 | 初版作成 |
