# 支出管理アプリ（AI活用型） 仕様書

## 1. 概要
日々の支出を記録、管理し、カテゴリ別に可視化するWebアプリケーション。
AIと協調して開発を行うことで、高品質なコードとモダンなUI/UXを実現する。

## 2. 機能構成
### 2.1 支出登録機能
- 入力項目：日付、カテゴリ、金額、メモ
- バリデーション：金額は数値必須、日付は当日をデフォルト
- 保存先：`localStorage` および Google Spreadsheet (GAS経由)

### 2.2 支出一覧表示
- 履歴の一覧表示（最新順）
- 削除機能：個別データの削除
- ステータス表示：クラウド（GAS）同期中/完了の状態

### 2.3 集計表示
- カテゴリ別の合計金額表示
- 全体の合計金額算出
- 推奨カテゴリ：食費、交通費、娯楽費、日用品、その他

### 2.4 クラウド同期機能 (Google Spreadsheet)
- GAS（Google Apps Script）と通信し、スプレッドシートにデータを永続化
- オフライン時（開発初期）は `localStorage` のみで動作し、設定完了後に同期を行う

## 3. 技術スタック
- **Frontend**: HTML5, CSS3 (Vanilla CSS / Modern UI), JavaScript (ES6+)
- **Storage**: Browser `localStorage`
- **Backend**: Google Apps Script (GAS)
- **Cloud Database**: Google Spreadsheet
- **Hosting**: GitHub Pages

## 4. データ構造 (JSON)
```json
{
  "id": 1696501234567,
  "date": "2025-10-05",
  "category": "食費",
  "amount": 800,
  "memo": "ランチ"
}
```

## 5. クラウド同期 (Google Spreadsheet) の設定手順
1. `gas-script.js` の内容をコピーする。
2. [Google Sheets](https://sheets.new) で新しいスプレッドシートを作成する。
3. 「拡張機能」 > 「Apps Script」を開く。
4. デフォルトの `myFunction` を削除し、コピーしたコードを貼り付けて保存（プロジェクト名：`ExpenseTrackerSync` など）。
5. 右上の「デプロイ」から「新しいデプロイ」を選択。
6. 種類の選択（歯車アイコン）で「ウェブアプリ」を選択。
7. 設定：
   - 次のユーザーとして実行: 「自分（Me）」
   - アクセスできるユーザー: 「全員（Anyone）」 ※これにしないと認証エラーになります。
8. デプロイを実行し、表示された「ウェブアプリのURL」をコピーする。
9. `main.js` の `GAS_WEB_APP_URL` 定数にコピーしたURLを貼り付ける。

## 6. UI/UX デザイン指針
- **テーマ**: ダークモード・プレミアム（ガラスモーフィズム、スムーズなアニメーション）
- **フォント**: Google Fonts "Inter"
- **インタラクション**: カードホバー時のエフェクト、登録・削除時のマイクロアニメーション
