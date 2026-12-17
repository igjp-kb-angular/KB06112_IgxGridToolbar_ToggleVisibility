# IgxGrid IgxGridToolbarの表示・非表示を動的に切り替える

IgxGrid のツールバー (IgxGridToolbar) の表示と非表示を、ボタンで切り替えるサンプルです。
Angular の制御フロー (`@if`) でツールバーを出し入れしたあとに、IgxGrid の `reflow` メソッドと `markForCheck` メソッドを呼び出して、グリッドを再描画します。

詳しい解説は、KB 記事「[IgxGrid IgxGridToolbarの表示・非表示を動的に切り替える](https://kb.jp.infragistics.com/?p=6112)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `@if` で、ツールバーの有無を切り替えています。
- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで表示状態を反転し、`reflow` と `markForCheck` を呼び出す `buttonClick` メソッドです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
