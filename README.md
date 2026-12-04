# 🐶 犬が邪魔してくるTODOアプリ

Udemy の React 講座で作った TODO アプリをベースに、「**犬が邪魔してくる**」をテーマにして機能と演出を追加したポートフォリオ作品です。

画面の中をコーギーが自由に歩き回り、完了したタスクをときどき自分のおうちに持って帰ってしまいます。

## デモ

▶ **[StackBlitz でデモを見る](https://stackblitz.com/~/github.com/Sachi765/todo-react)**

※ ブラウザ上で開発環境が起動するため、表示まで少し時間がかかります。

![アプリの動作（犬がタスクをおうちに持ち帰り、おうちをクリックして取り返す様子）](./docs/demo.gif)

## 主な機能

### 講座で作成した基本機能

- TODO の追加・削除
- 完了 / 未完了の切り替え
- 未完了の TODO は 5 件まで

### 追加した機能

| # | 機能 | 内容 |
|---|---|---|
| 1 | 期限の設定 | カレンダーから期限を選択できる。今日より前の日付は選べない |
| 2 | 残り日数の表示 | 「あと○日」「本日締切」を表示し、状態によって文字の色を変える |
| 3 | 歩き回る犬 | コーギーが TODO の一覧の中を行ったり来たり、立ち止まったりしながら歩く |
| 4 | 歩く場所がランダムに変わる | TODO が複数行あるときは、1 周するごとにランダムな行の高さに移動する |
| 5 | タスクを持ち帰る | 完了ボタンを押すと、50% の確率で犬がタスクをおうちに持って帰ってしまう |
| 6 | おうちから取り返す | おうちアイコンに持ち帰った件数のバッジを表示。クリックすると、持っていかれたタスクがまとめて「完了」に移る |

## 使用技術

| 分類 | 技術 |
|---|---|
| フレームワーク | React 19 |
| ビルドツール | Vite |
| 言語 | JavaScript |
| アニメーション | lottie-react 3、CSS アニメーション（`@keyframes`） |
| 開発環境 | StackBlitz |

## ディレクトリ構成

```
src/
├── Todo.jsx                  # 画面全体と state の管理
├── style.css
├── components/
│   ├── InputTodo.jsx         # TODO と期限の入力欄
│   ├── IncomplateTodos.jsx   # 未完了の一覧・犬・おうち
│   ├── ComplateTodos.jsx     # 完了の一覧
│   └── Dog.jsx               # 歩き回る犬
├── utils/
│   └── date.js               # 日付の計算（今日の日付・残り日数・表示する文言）
└── assets/
    ├── corgi.json            # 犬のアニメーション（Lottie）
    └── dog-house.svg         # おうちアイコン
```

## 工夫した点

### 犬の位置切り替え
- 歩く高さは CSS 変数（`--row`）と `calc()` で計算しています。行の番号は React の state で持ち、おうちの余白（108px）は CSS 側に残すことで、役割を分けました

## 開発の進め方
追加機能は、AI（Claude）に**答えのコードではなく、手順のヒント**をもらいながら、自分で考えて実装しました。つまずいたときのエラーの原因の確認や、関数名・変数名の案も AI に相談しています。

## 苦労した点・学んだこと

- **import / export**：import はファイルごとに必要なことや、`export` の有無の使い分けを理解しました
- **分割代入**：props や `split()` の結果を分割代入で受け取る書き方は、少しずつ使いこなせるようになりました
- **コードの簡略化**：簡略化可能なルールが増えた分、コードの理解や記述方法に苦戦しました

素の JavaScript で DOM を操作するよりもはるかに開発しやすく、作っていて楽しかったです。

## ローカルでの起動方法

```bash
git clone https://github.com/Sachi765/todo-react.git
cd todo-react
npm install
npm run dev
```

## クレジット

- 学習教材：[今後のフロントエンド開発で必須知識となるReact v18の機能を丁寧に理解する](https://www.udemy.com/share/103Myn3@LD-eUQcnykXtm5PJVIumNyxz-n_dy1xjFF6PXA0qlOlKuOGQp9qwHSTquRPzsSCJHQ==/)（Udemy / じゃけぇ（Takumi Okada））
- 犬のアニメーション：[Cute Doggie](https://lottiefiles.com/free-animation/cute-doggie-SqP9Oa2ylD) by XAV（[LottieFiles](https://lottiefiles.com/) / Lottie Simple License）
- おうちアイコン：Claude で作成
- 開発サポート：Claude（Anthropic）
