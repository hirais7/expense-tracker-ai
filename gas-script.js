/**
 * Google Apps Script for Expense Tracker
 * 
 * 使い方:
 * 1. Googleスプレッドシートを作成
 * 2. 拡張機能 > Apps Script を開く
 * 3. このコードを貼り付けて保存
 * 4. 「デプロイ」 > 「新しいデプロイ」を実行
 * 5. 種類を「ウェブアプリ」にし、アクセスできるユーザーを「全員(Anyone)」にしてデプロイ
 * 6. 発行されたURLを main.js の GAS_WEB_APP_URL に貼り付ける
 */

function doPost(e) {
    try {
        const data = JSON.parse(e.postData.contents);
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        let sheet = ss.getSheetByName('Expenses');

        // シートがなければ作成
        if (!sheet) {
            sheet = ss.insertSheet('Expenses');
        }

        // ヘッダー以外の既存データをクリア
        sheet.clear();
        sheet.appendRow(['ID', '日付', 'カテゴリ', '金額', 'メモ']);

        // データを一括書き込み
        if (data && data.length > 0) {
            const rows = data.map(item => [
                item.id,
                item.date,
                item.category,
                item.amount,
                item.memo
            ]);

            sheet.getRange(2, 1, rows.length, 5).setValues(rows);
        }

        return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
            .setMimeType(ContentService.MimeType.JSON);
    }
}
