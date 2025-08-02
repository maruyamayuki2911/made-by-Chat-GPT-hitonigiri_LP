# １．目的
- Copilotを使ってLPを制作。
- LPのサンプル画像を提供してどの程度のアウトプットができるか検証。
- 工数の計測。

# ２．制作過程
↓プロンプト
```
## 添付画像の通り、HTMLの骨組みを作成してください。
![alt text](卒業課題_PC.png)
```
↓copilot
```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>卒業課題</title>
  <link rel="stylesheet" href="./css/style.css">
</head>
<body>
  <!-- ヘッダー -->
  <header>
    <nav>
      <ul>
        <li>TOP</li>
        <li>こだわり</li>
        <li>キャンペーン</li>
        <li>お問い合わせ</li>
        <li><button>店舗情報</button></li>
      </ul>
    </nav>
  </header>

  <!-- メインビジュアル -->
  <section class="main-visual">
    <div class="catchcopy">
      <p>遠い昔から親しまれ続ける<br>日本の伝統料理「おにぎり」<br>丹精込めて作りました</p>
    </div>
    <div class="onigiri-images">
      <img src="img/onigiri1.jpg" alt="おにぎり1">
      <img src="img/onigiri2.jpg" alt="おにぎり2">
      <img src="img/onigiri3.jpg" alt="おにぎり3">
    </div>
  </section>

  <!-- タイトル -->
  <section class="title">
    <h1>おにぎり屋<br><span>ひとにぎり</span></h1>
  </section>

  <!-- 新発売・モバイルオーダー -->
  <section class="info-boxes">
    <div class="new-release">
      <span>新発売！</span>
      <img src="img/asari_onigiri.jpg" alt="あさり入り焼きおにぎり">
      <p>あさり入り<br>焼きおにぎり</p>
    </div>
    <div class="mobile-order">
      <img src="img/shio_onigiri.jpg" alt="塩おにぎり">
      <p>並ばずに受け取れます！<br>モバイルオーダーはじめました</p>
    </div>
  </section>

  <!-- 注文受付 -->
  <section class="order">
    <h2>ご注文受付中</h2>
    <div class="order-benefit">
      <span>WEB注文特典</span>
      <img src="img/shio_onigiri2.jpg" alt="塩おにぎり特典">
      <p>塩おにぎり1個プレゼント</p>
    </div>
  </section>

  <!-- こだわり -->
  <section class="kodawari">
    <h2>こだわり</h2>
    <p>
      お母さんやお父さんが握ってくれたおにぎり<br>
      思い出してみると、何か特別なことをしているわけではないのに、<br>
      なぜか美味しいと感じた思い出はありませんか？<br>
      ひとにぎりでは、そんな大切な誰かが作ってくれたおにぎりを、<br>
      再現できるように手作りにこだわっています。
    </p>
    <img src="img/kodawari_onigiri.jpg" alt="こだわりおにぎり">
  </section>

  <!-- キャンペーン -->
  <section class="campaign">
    <img src="img/campaign_onigiri.jpg" alt="キャンペーンおにぎり">
    <div class="campaign-info">
      <p>
        ただいま公式Xにて<br>
        該当ポストのリポスト＆フォローで<br>
        <span>100円割引クーポン</span>が当たる<br>
        キャンペーン実施中！！
      </p>
    </div>
  </section>

  <!-- SNS -->
  <section class="sns">
    <a href="#">@hitonigiri</a>
  </section>

  <!-- お問い合わせ -->
  <section class="contact">
    <h2>お問い合わせ</h2>
    <form>
      <label>お名前*</label>
      <input type="text" placeholder="名前を入力">
      <label>メールアドレス*</label>
      <input type="email" placeholder="メールアドレスを入力">
      <label>電話番号</label>
      <input type="text" placeholder="電話番号を入力（任意）">
      <label>お問い合わせ内容</label>
      <textarea placeholder="お問い合わせ内容をご記入ください"></textarea>
      <button type="submit">送信</button>
    </form>
    <div class="access">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!..." width="300" height="200" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
      <div class="shop-info">
        <p>おにぎり屋ひとにぎり<br>T000-0000<br>東京都〇〇区〇〇1-2-3</p>
      </div>
    </div>
  </section>

  <!-- フッター -->
  <footer>
    <p>企業情報 採用情報 当店へのお問い合わせ</p>
    <p>&copy; Hitonigiri Co. Ltd. 20XX</p>
    <a href="#">ページTOPへ</a>
  </footer>
</body>
</html>
```

↓プロンプト
```
# 添付画像のようにCSSを実装してください。

## 色コード
- メイン：#1B2E5E
- 背景など：#86693d

## フォント関係
- font-family:"YuMincho", "Hiragino Mincho ProN", "Yu Mincho", "MS PMincho", serif;

## ナビメニューの文字
- font-size: 20px;
- font-weight: bold;

# TOP＞遠い昔から親しまれ～
- font-size: 32px;
- font-weight: bold;

## 並ばずに受け取れます！
- font-size: 60px;
- font-weight: bold;

## モバイルオーダーはじめました
- font-size: 45px;
- font-weight: bold;

## こだわり
- font-size: 54px;
## 本文
- font-size: 20px;

## キャンペーン部分
- font-family: Verdana, Geneva, Tahoma, sans-serif;
## ただいま公式Xにて
- font-size: 28px;
## 該当ポストのリポスト＆フォローで～
- font-size: 32px;
- font-weight: bold;
## マーカーの色
- 赤色

## お問い合わせ
- font-size: 40px;
## 各ラベルと住所
- font-size: 24px;
## 企業情報～
- font-size: 32px;
## コピーライト
- font-size: 24px;
```
↓copilot
```css
/* 共通設定 */
body {
  font-family: "YuMincho", "Hiragino Mincho ProN", "Yu Mincho", "MS PMincho", serif;
  background: #fff;
  margin: 0;
  padding: 0;
  color: #1B2E5E;
}

/* ヘッダー */
header {
  background: #1B2E5E;
  color: #fff;
  padding: 10px 0;
}
nav ul {
  display: flex;
  justify-content: space-around;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
}
nav ul li {
  font-size: 20px;
  font-weight: bold;
  color: #1B2E5E;
  background: #fff;
  padding: 0 10px;
  border-radius: 2px;
}
nav ul li:last-child button {
  background: #1B2E5E;
  color: #fff;
  font-size: 20px;
  font-weight: bold;
  border: none;
  padding: 8px 16px;
  border-radius: 2px;
  cursor: pointer;
}

/* メインビジュアル */
.main-visual {
  background: url('../img/bg_main.jpg') no-repeat center/cover;
  padding: 40px 0 20px 0;
  text-align: center;
}
.catchcopy p {
  font-size: 32px;
  font-weight: bold;
  color: #1B2E5E;
  margin-bottom: 40px;
}
.onigiri-images {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-bottom: 20px;
}
.onigiri-images img {
  width: 220px;
  height: 220px;
  object-fit: cover;
  border-radius: 50%;
  border: 6px solid #fff;
}

/* タイトル */
.title {
  background: #1B2E5E;
  color: #fff;
  text-align: center;
  margin: 0 auto 30px auto;
  padding: 30px 0;
}
.title h1 {
  font-size: 54px;
  margin: 0;
  letter-spacing: 0.2em;
}
.title span {
  font-size: 54px;
  font-weight: bold;
}

/* 新発売・モバイルオーダー */
.info-boxes {
  display: flex;
  justify-content: center;
  gap: 30px;
  background: #1B2E5E;
  padding: 30px 0;
}
.new-release, .mobile-order {
  background: #fff;
  border-radius: 10px;
  padding: 20px;
  width: 340px;
  box-sizing: border-box;
  text-align: center;
}
.new-release span {
  color: #d00;
  font-size: 38px;
  font-weight: bold;
  display: block;
  margin-bottom: 10px;
}
.new-release p {
  font-size: 32px;
  font-weight: bold;
  margin-top: 10px;
}
.mobile-order img {
  width: 100%;
  border-radius: 10px;
}
.mobile-order p {
  font-size: 60px;
  font-weight: bold;
  color: #1B2E5E;
  margin-bottom: 10px;
}
.mobile-order p br + br {
  display: none;
}
.mobile-order p + p {
  font-size: 45px;
  font-weight: bold;
  color: #86693d;
}

/* 注文受付 */
.order {
  background: #fff;
  text-align: center;
  padding: 40px 0 20px 0;
}
.order h2 {
  font-size: 54px;
  color: #1B2E5E;
  margin-bottom: 10px;
}
.order-benefit {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 10px;
}
.order-benefit span {
  font-size: 28px;
  color: #1B2E5E;
  font-weight: bold;
}
.order-benefit img {
  width: 120px;
  border-radius: 10px;
}
.order-benefit p {
  font-size: 32px;
  font-weight: bold;
  color: #1B2E5E;
}

/* こだわり */
.kodawari {
  background: url('../img/bg_kodawari.jpg') no-repeat center/cover;
  padding: 60px 0 40px 0;
  text-align: center;
}
.kodawari h2 {
  font-size: 54px;
  color: #1B2E5E;
  margin-bottom: 20px;
}
.kodawari p {
  font-size: 20px;
  color: #1B2E5E;
  margin-bottom: 30px;
}
.kodawari img {
  width: 220px;
  border-radius: 50%;
  border: 6px solid #fff;
}

/* キャンペーン */
.campaign {
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  padding: 40px 0;
  font-family: Verdana, Geneva, Tahoma, sans-serif;
}
.campaign img {
  width: 220px;
  border-radius: 50%;
  border: 6px solid #fff;
}
.campaign-info p {
  font-size: 28px;
  color: #1B2E5E;
  margin: 0 0 10px 0;
}
.campaign-info span {
  font-size: 32px;
  font-weight: bold;
  background: linear-gradient(transparent 60%, #ff0000 60%, #ff0000 100%);
  color: #1B2E5E;
  padding: 0 4px;
}

/* SNS */
.sns {
  text-align: center;
  margin: 30px 0;
}
.sns a {
  display: inline-block;
  background: #1B2E5E;
  color: #fff;
  font-size: 28px;
  font-weight: bold;
  padding: 10px 30px;
  border-radius: 6px;
  text-decoration: none;
}

/* お問い合わせ */
.contact {
  background: #86693d;
  color: #fff;
  padding: 50px 0 30px 0;
  text-align: center;
}
.contact h2 {
  font-size: 40px;
  margin-bottom: 30px;
}
.contact form {
  display: inline-block;
  text-align: left;
  margin-bottom: 30px;
}
.contact label {
  display: block;
  font-size: 24px;
  margin-bottom: 8px;
  margin-top: 18px;
}
.contact input,
.contact textarea {
  width: 350px;
  font-size: 20px;
  padding: 8px;
  margin-bottom: 10px;
  border-radius: 4px;
  border: none;
}
.contact textarea {
  height: 80px;
  resize: vertical;
}
.contact button[type="submit"] {
  display: block;
  margin: 20px auto 0 auto;
  background: #1B2E5E;
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  border: none;
  border-radius: 4px;
  padding: 10px 40px;
  cursor: pointer;
}
.access {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 40px;
  margin-top: 30px;
}
.access iframe {
  border-radius: 10px;
  border: 4px solid #fff;
}
.shop-info {
  font-size: 24px;
  color: #fff;
  text-align: left;
  margin-top: 10px;
}

/* フッター */
footer {
  background: #1B2E5E;
  color: #fff;
  text-align: center;
  padding: 30px 0 20px 0;
}
footer p:first-child {
  font-size: 32px;
  margin-bottom: 10px;
}
footer p:last-child {
  font-size: 24px;
  margin-bottom: 10px;
}
footer a {
  display: inline-block;
  background: #86693d;
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  padding: 10px 30px;
  border-radius: 6px;
  text-decoration: none;
}
```

**◆HTML,CSSの大枠はできたので細かい修正を行っていく**

↓プロンプト
```
## .catchcopy pの文字に影を付けてください。影の色は白です。
```

↓Copilot
```css
/* ...existing code... */
.catchcopy p {
  font-size: 32px;
  font-weight: bold;
  writing-mode: vertical-rl;
  color: #1B2E5E;
  margin:0 auto 40px auto;
  text-shadow: 2px 2px 4px #fff;
}
/*
```

**※影の設定がサンプルと差異があるため手動で修正**

↓プロンプト
```
## 画面右上にハンバーガーメニューを作成してください。
ハンバーガーメニュー内の要素は以下となります。

- ハンバーガーメニュー押下時、要素を表示。もう一度押下した場合、非表示。
- ハンバーガーメニュー押下次、アイコンは「✕」に変形。
- 右上に常時表示する。

その他、ハンバーガーメニューの機能について質問はありますか？
```

↓Copilot
```
特に追加の質問はありません。
ご要望通り、画面右上にハンバーガーメニューを設置し、クリックでメニュー表示・非表示、アイコンの切り替え（≡→✕）を実装します。

メニュー内容はご指定の <nav><ul>...</ul></nav> を使用します。
PC表示時は従来のナビゲーション、スマホや狭い画面ではハンバーガーメニューが表示されるようにします。
もし「PCでもハンバーガーメニューのみ表示」や「アニメーションの有無」など、追加のご要望があれば教えてください。
```

↓プロンプト
```
## 機能を追加します。
- 右上に常時表示する。
以上、機能を実装してください。
```

↓Copilot
```html
<!-- ...existing code... -->
  <!-- ヘッダー -->
  <header>
    <button class="hamburger" id="hamburger-btn" aria-label="メニューを開く">
      <span></span>
      <span></span>
      <span></span>
    </button>
    <nav class="main-nav" id="main-nav">
      <ul>
        <li>TOP</li>
        <li>こだわり</li>
        <li>キャンペーン</li>
        <li>お問い合わせ</li>
        <li>店舗情報</li>
      </ul>
    </nav>
  </header>
<!-- ...existing code... -->

```

```css
/* ...existing code... */
/* ハンバーガーメニュー */
.hamburger {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1001;
  width: 48px;
  height: 48px;
  background: #fff;
  border: none;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: background 0.2s;
}
.hamburger span {
  display: block;
  width: 28px;
  height: 4px;
  margin: 4px 0;
  background: #1B2E5E;
  border-radius: 2px;
  transition: 0.3s;
}
.hamburger.active span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}
.hamburger.active span:nth-child(2) {
  opacity: 0;
}
.hamburger.active span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

/* メニューの表示・非表示 */
.main-nav {
  position: fixed;
  top: 0;
  right: -320px;
  width: 260px;
  height: 100vh;
  background: #fff;
  box-shadow: -2px 0 12px rgba(0,0,0,0.08);
  z-index: 1000;
  transition: right 0.3s;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.main-nav.active {
  right: 0;
}
.main-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.main-nav li {
  font-size: 22px;
  font-weight: bold;
  color: #1B2E5E;
  padding: 24px 0;
  text-align: center;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}
.main-nav li:last-child {
  border-bottom: none;
}

/* PCでは従来のnavを表示、ハンバーガーは非表示 */
@media (min-width: 900px) {
  .hamburger {
    display: none;
  }
  .main-nav {
    position: static;
    width: auto;
    height: auto;
    background: none;
    box-shadow: none;
    flex-direction: row;
    align-items: center;
    transition: none;
    display: block;
  }
  .main-nav ul {
    display: flex;
    gap: 40px;
  }
  .main-nav li {
    padding: 0 10px;
    border-bottom: none;
    font-size: 20px;
  }
}
/* ...existing code... */
```

```js
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger-btn');
  const nav = document.getElementById('main-nav');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
  });

  // メニュークリックで自動的に閉じる（必要なら）
  nav.querySelectorAll('li').forEach(function (item) {
    item.addEventListener('click', function () {
      if (window.innerWidth < 900) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
      }
    });
  });
});
```

# ３．所感
- 雑なプロンプトでもある程度のアウトプットができる。
- 細かい要望は伝わりにくい。
- 人の手による修正が必要。状況によっては修正に時間を要する可能性がある。
# ４．今後
AIが出力したコードが全て正しい訳ではないため、以下のスキルを身に付ける必要があると感じた。
- コードから意図をくみ取る能力
- コードの修正力
- ベストなアウトプットしてもらうためのプロンプト作成