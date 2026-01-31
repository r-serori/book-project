# **デザイン仕様書**

本ドキュメントはBook Projectアプリのデザイン仕様を定義します。

**最終更新日:** 2026-01-31

**対応CSS実装:** src/app/globals.css

## **目次**

1. [カラーパレット](https://www.google.com/search?q=%231-%E3%82%AB%E3%83%A9%E3%83%BC%E3%83%91%E3%83%AC%E3%83%83%E3%83%88)  
2. [タイポグラフィ](https://www.google.com/search?q=%232-%E3%82%BF%E3%82%A4%E3%83%9D%E3%82%B0%E3%83%A9%E3%83%95%E3%82%A3)  
3. [スペーシングと角丸](https://www.google.com/search?q=%233-%E3%82%B9%E3%83%9A%E3%83%BC%E3%82%B7%E3%83%B3%E3%82%B0%E3%81%A8%E8%A7%92%E4%B8%B8)  
4. [レイアウト・ディメンション](https://www.google.com/search?q=%234-%E3%83%AC%E3%82%A4%E3%82%A2%E3%82%A6%E3%83%88%E3%83%87%E3%82%A3%E3%83%A1%E3%83%B3%E3%82%B7%E3%83%A7%E3%83%B3)  
5. [ボタン・UIコンポーネント](https://www.google.com/search?q=%235-%E3%83%9C%E3%82%BF%E3%83%B3ui%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88)  
6. [レスポンシブ設計](https://www.google.com/search?q=%236-%E3%83%AC%E3%82%B9%E3%83%9D%E3%83%B3%E3%82%B7%E3%83%96%E8%A8%AD%E8%A8%88)

## **1\. カラーパレット**

### **1.1 ブランドカラー**

| 名称 | HEX | CSS変数 | 用途 |
| :---- | :---- | :---- | :---- |
| **Brand** | \#4CB3F8 | \--color-brand | メインアクション、アクセント |
| **Brand Hover** | \#3C8EC4 | \--color-brand-hover | ボタン等のホバー状態 |
| **Brand Pressed** | \#347CAB | \--color-brand-pressed | ボタン等のクリック（アクティブ）状態 |

### **1.2 テキストカラー**

| 名称 | HEX | CSS変数 | 用途 |
| :---- | :---- | :---- | :---- |
| **Title** | \#1A1A1A | \--color-text-title | 大見出し、ロゴテキスト |
| **Regular** | \#333333 | \--color-text-regular | 本文、標準テキスト |
| **Light** | \#4D4D4D | \--color-text-light | 補助テキスト、キャプション |

### **1.3 背景カラー**

| 名称 | HEX | CSS変数 | 用途 |
| :---- | :---- | :---- | :---- |
| **Light** | \#F5F8FA | \--color-bg-light | メインコンテンツ背景 |
| **White** | \#FFFFFF | \--color-bg-white | カード、サイドバー、入力フォーム背景 |

### **1.4 グレースケール**

| 名称 | HEX | CSS変数 |
| :---- | :---- | :---- |
| **Gray 100** | \#F5F5F5 | \--color-gray-100 |
| **Gray 200** | \#E6E6E6 | \--color-gray-200 |
| **Gray 300** | \#CCCCCC | \--color-gray-300 |
| **Gray 400** | \#B3B3B3 | \--color-gray-400 |
| **Gray 500** | \#999999 | \--color-gray-500 |
| **Gray 600** | \#808080 | \--color-gray-600 |
| **Gray 700** | \#4D4D4D | \--color-gray-700 |
| **Gray 800** | \#333333 | \--color-gray-800 |

### **1.5 サイドバー固有カラー**

| 名称 | HEX | CSS変数 | 用途 |
| :---- | :---- | :---- | :---- |
| **Border** | \#F6F8FA | \--color-sidebar-border | サイドバーの境界線 |
| **Footer** | \#F6F8FA | \--color-sidebar-footer | サイドバーフッター背景 |
| **Active Item** | \#32A8F8 | \--color-sidebar-item-active-text | 選択中のアイテムテキスト |

## **2\. タイポグラフィ**

### **2.1 基本設定**

* **フォントファミリー**: Noto Sans JP, sans-serif  
* **ベースフォントサイズ**: 16px (Body)  
* **ベーステキストカラー**: \--color-text-regular ( #333333 )
* **ウェイト（ベースはRegular）**: Regular (400), Bold (700)

### **2.2 サイズ定義**

| 名称 | サイズ | CSS変数 | 主な用途 |
| :---- | :---- | :---- | :---- |
| **Title** | 24px | \--text-title | ページタイトル、ロゴ |
| **Body** | 16px | \--text-body | 本文、リストアイテム |
| **Caption** | 12px | \--text-caption | フッター、補足情報 |
| **Minimum** | 10px | \--text-minimum | ボタン内ラベル |

## **3\. スペーシングと角丸**

### **3.1 スペーシングスケール**

| 名称 | 値 | CSS変数 |
| :---- | :---- | :---- |
| **xs** | 2px | 極小の余白 |
| **sm** | 4px | コンポーネント内の微調整 |
| **md** | 10px | ボタンの間隔、小さなパディング |
| **lg** | 16px | 標準的なセクション間隔 |
| **xl** | 24px | 大きな余白 |

### **3.2 角丸（Border Radius）**

| 名称 | 値 | CSS変数 | 用途 |
| :---- | :---- | :---- | :---- |
| **sm** | 4px | \--radius-sm | ボタン、入力フィールド |
| **md** | 8px | \--radius-md | カード、小さなパネル |
| **lg** | 12px | \--radius-lg | メインコンテナ、エディタエリア |
| **xl** | 16px | \--radius-xl | 大きなモーダル等 |

## **4\. レイアウト・ディメンション**

### **4.1 サイドバー**

| 項目 | 値 | CSS変数 |
| :---- | :---- | :---- |
| **幅 (Desktop)** | 280px | \--width-sidebar |
| **幅 (Tablet)** | 240px | \--width-sidebar-tablet |
| **ヘッダー高さ** | 60px | \--height-sidebar-header |

## **5\. ボタン・UIコンポーネント**

### **5.1 ボタンサイズ**

* **正方形 (Square)**: 40px x 40px (最小幅 40px)  
  * Padding: 2px 2px 4px 2px  
* **長方形 (Rectangle)**: 90px x 40px  
  * Padding: 2px 2px 4px 2px  
* **アイコンボタン (Icon Only)**: 24px x 24px

### **5.2 ボタン・スタイル**

| タイプ | 背景色 | テキスト色 | ボーダー |
| :---- | :---- | :---- | :---- |
| **Primary** | \--color-brand | White | なし |
| **Normal** | \--color-gray-400 | White | なし |
| **Secondary** | White | \--color-brand | 1px solid \--color-brand |

## **6\. レスポンシブ設計**

### **6.1 ブレイクポイント**

| 略称 | 値 | CSS変数 | 用途 |
| :---- | :---- | :---- | :---- |
| **sm** | 640px | \--breakpoint-sm | スマートフォン（横） |
| **md** | 768px | \--breakpoint-md | タブレット / モバイルヘッダー切り替え |
| **lg** | 1024px | \--breakpoint-lg | デスクトップ |
| **xl** | 1280px | \--breakpoint-xl | ワイド画面 |

### **6.2 デバイス別挙動**

* **Mobile ( \< 768px )**:  
  * サイドバーは初期状態で非表示（ドロワー形式）。  
  * 高さ 56px (h-14) の MobileHeader が上部に固定表示。  
  * サイドバー表示時は rgba(0, 0, 0, 0.5) のオーバーレイを表示。  
  * サイドバー幅: 280px（固定）。  
* **Tablet ( 768px \- 1023px )**:  
  * サイドバーは左側に固定表示。  
  * サイドバー幅: 240px。  
  * MobileHeader は非表示。  
* **Desktop ( \>= 1024px )**:  
  * サイドバーは左側に固定表示。  
  * サイドバー幅: 280px。  
  * MobileHeader は非表示。

## **更新履歴**

| 日付 | 内容 |
| :---- | :---- |
| 2026-01-31 | 初版作成 |
