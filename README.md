# google-app-script-template

A template project for Google Apps Script. Develop using JavaScript and manage scripts locally with clasp.

## Setup

```bash
npm install
```

## Commands

`npm test` - Run unit tests with Node's built-in test runner (also run in CI).

`npm run push` - Push local changes to Google Apps Script.

`npm run pull` - Pull changes from Google Apps Script to local.

`npm run watch` - Watch for changes and push automatically.

## clasp Commands

`clasp login` - Log in with your Google account.

`clasp clone <<YOUR SCRIPT_ID>>` - Clone an existing Google Apps Script project. Replace <<YOUR SCRIPT_ID>> with the actual script ID.

`clasp status` - Check the project status.

---

# google-app-script-template

Google Apps Script のテンプレートプロジェクトです。JavaScript を使用して開発し、clasp を利用してローカル環境でスクリプトを管理できます。

## セットアップ

```bash
npm install
```

## コマンド

`npm test` - Node.js 標準のテストランナーでユニットテストを実行します（CI でも実行）。

`npm run push` - ローカルの変更を Google Apps Script にプッシュします。

`npm run pull` - Google Apps Script からの変更をローカルにプルします。

`npm run watch` - 変更を監視して自動的にプッシュします。

## clasp コマンド

`clasp login` - Google アカウントでログインします。

`clasp clone <<YOUR SCRIPT_ID>>` - 既存の Google Apps Script プロジェクトをクローンします。<<YOUR SCRIPT_ID>> を実際のスクリプト ID に置き換えてください。

`clasp status` - プロジェクトのステータスを確認します。