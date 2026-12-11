# 髙木優帆 公式サイト（yuhotakagi.com）

チェリスト髙木優帆の公式サイト。GitHub Pagesで公開しています。
https://yuhotakagi.com/

## 構成

| ファイル | 内容 |
|---|---|
| `index.html` | トップページ（Next Concertは公演データから自動表示） |
| `profile.html` | プロフィール（日英・写真ギャラリー） |
| `concerts.html` | コンサート情報一覧 |
| `lesson.html` | レッスン案内 |
| `contact.html` | お問い合わせ |
| `privacy-policy.html` | プライバシーポリシー |
| `sitemap.html` | サイトマップ |
| `404.html` | 404ページ |
| `concerts-data.js` | 公演データ（更新はここだけ） |
| `concerts-render.js` | 公演一覧の描画・シェアリンク |
| `concert-modal.js` / `calendar-options.css` | 「カレンダーに追加」メニュー |
| `contact-form-enhanced.js` | お問い合わせフォーム送信処理 |
| `styles.css` ほか | 共通CSS（旧CSS＋各ページ内の上書きブロックで構成） |
| `script.js` | 共通スクリプト（メニュー、フッター年号など） |
| `images/` | 画像 |

## 公演情報の更新方法

`concerts-data.js` の `CONCERTS` 配列に1件追加（または編集）するだけです。
トップページの Next Concert と CONCERT 一覧、コンサートページは自動で反映されます。

```js
{
  date: "2027/01/01",              // 開催日（YYYY/MM/DD）
  title: "公演名",                  // 改行は \n
  datetime: "2027年1月1日（金）19:00開演",
  venue: "会場名",
  lines: [                         // 日時・会場以外の行
    "料金：一般 3,000円",
    { label: "詳細", text: "公式サイト", href: "https://example.com/" }
  ],
  image: "images/xxx_concert.jpg", // チラシ画像（JPEG推奨）
  program: ["曲目1", "曲目2"]       // プログラム（任意）
}
```

- チラシ画像はJPEGで、長辺1000px程度・300KB以下を目安に軽くしてください。
- 過去の公演は自動で「終了」表示になり、削除しなくて大丈夫です。

## お問い合わせフォームの仕組み

- フォームはGoogleフォームへ送信され、回答はスプレッドシートに記録されます。
- Apps Script（`onFormSubmit`）が、送信者への自動返信と管理者への通知を送ります。
- 電話番号は任意項目です。メールアドレス確認欄はありません（自動入力で両方間違う事故を防ぐため）。
- メールアドレスはスパム対策のためサイト上に公開していません（ボタンからメーラーが開く方式）。
- フォームの見た目を変えるときは、`contact.html` 内の `<form id="custom-contact-form">` の中身と
  `contact-form-enhanced.js` の項目ID（`entry.xxxxx`）を変更しないでください。

## 公開方法

GitHub Pages（mainブランチ）で公開しています。
ファイルを差し替えてコミットすると数分で反映されます（キャッシュで古く見える場合はスーパーリロード）。

## 注意

- `CNAME` / `robots.txt` / `sitemap.xml` / `google*.html`（Search Console確認用）/ favicon一式は削除しないでください。
- `images/profile.jpg` は、ここからダウンロードする人がいるため、あえて大きな容量のままにしています。
- CSSは旧ファイル群＋各HTML内の上書きブロックで構成されています。見た目を変えるときは、
  まず該当ページ内の上書きブロックを確認してください。
