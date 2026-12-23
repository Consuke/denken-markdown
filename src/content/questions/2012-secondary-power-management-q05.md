---
title: "2012年度 電力・管理 問5 変電所での電圧調整"
year: 2012
examStage: "secondary"
subject: "power-management"
questionNumber: 5
topics: ["power-systems","reactive-compensation"]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_q01.pdf#page=7"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_a01.pdf#page=7"
sourceNote: "試験センター公開の問題PDF 7-8ページと公式標準解答PDF 7-8ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種二次試験，電力・管理の問5。変電所での電圧調整の問題と公式標準解答。"
---

## 問題

電力系統の変電所での電圧調整について，次の問に答えなさい。

図1のようにモデル化した電力系統において，電源1と電源2の電圧がそれぞれ一定であるとき，変圧器二次側（変電所母線側）タップ電圧（以下，変圧器タップ電圧）の微少調整量を$\varDelta  n$，電力用コンデンサからの無効電力の微少調整量を$\varDelta  q$とおけば，これらの調整による変電所の電圧の微少変化量$\varDelta  V$は近似的に，単位法で示すと

$$
\varDelta  V=A_{\mathrm{n}}\cdot\varDelta  n+A_{\mathrm{q}}\cdot\varDelta  q
$$

と表すことができる。この式の係数$A_{\mathrm{n}}$，$A_{\mathrm{q}}$を次のようにして求めることができる。

![図1 モデル化した電力系統。電源1からリアクタンスx1（無効電力Q1），変圧器（タップ電圧n）を経て変電所母線に接続し，リアクタンスx2（無効電力Q2）を経て電源2に至る。変電所母線に電力用コンデンサ（無効電力q）が接続される](/diagrams/questions/2012/2012-secondary-power-management-q05-fig01.png)

### (1)

電力用コンデンサからの無効電力調整を行わない（$\varDelta  q=0$）場合，変圧器タップ電圧を$\varDelta  n$調整したときの電圧変化の分布は図2のようになる。変圧器のタップ調整にともない線路の無効電力潮流は$\varDelta  Q$変化するものとした場合，係数$A_{\mathrm{n}}$を$x_1$及び$x_2$で表しなさい。

![図2 変圧器タップ電圧をΔn調整したときの電圧変化分の分布。x1側で0から直線的に低下し，変電所でΔnだけ上昇してΔVとなり，x2側で直線的に0に戻る](/diagrams/questions/2012/2012-secondary-power-management-q05-fig02.png)

### (2)

変圧器のタップ調整を行わない（$\varDelta  n=0$）場合，電力用コンデンサからの無効電力を$\varDelta  q$調整したときの電圧変化の分布は図3のようになる。線路の無効電力潮流は，$\varDelta  q$が線路リアクタンスの逆比で分流した分だけそれぞれ変化するものとした場合，係数$A_{\mathrm{q}}$を$x_1$及び$x_2$で表しなさい。

![図3 電力用コンデンサからの無効電力をΔq調整したときの電圧変化分の分布。変電所でΔV上昇し，両側に向かって直線的に0に戻る。無効電力はx1側にx2Δq/(x1+x2)，x2側にx1Δq/(x1+x2)に分流する](/diagrams/questions/2012/2012-secondary-power-management-q05-fig03.png)

なお，モデル系統における上記の計算において，リアクタンス$x$を通る無効電力潮流が$\varDelta  Q$変化したときの変電所の電圧変化$\varDelta  V$は近似的に，単位法で示すと

$$
\varDelta  V=x\cdot\varDelta  Q
$$

で表されるものとする。

## 解答

### (1)

図2において，変圧器タップ電圧の微少調整量$\varDelta  n$は線路$x_1$と線路$x_2$の電圧変化量の和であり，

$$
\varDelta  n=x_1\varDelta  Q+x_2\varDelta  Q=(x_1+x_2)\varDelta  Q
$$

変電所の電圧変化$\varDelta  V$は，線路$x_2$の電圧変化と等しいので，

$$
\varDelta  V=x_2\varDelta  Q
$$

$\varDelta  q=0$　より

$$
\therefore A_{\mathrm{n}}=\frac{\varDelta  V}{\varDelta  n}=\frac{x_2\varDelta  Q}{(x_1+x_2)\varDelta  Q}=\frac{x_2}{x_1+x_2}\quad\text{（答）}
$$

![図2 変圧器タップ電圧調整による電圧分布（Δq=0）。変圧器の一次側でx1ΔQ低下し，タップ調整Δnにより二次側はx2ΔQ上昇する](/diagrams/questions/2012/2012-secondary-power-management-q05-fig04.png)

### (2)

図3において，線路$x_1$の無効電力変化は，

$$
\varDelta  Q=\frac{x_2}{x_1+x_2}\varDelta  q
$$

変電所の電圧変化$\varDelta  V$は，線路$x_1$の電圧変化と等しいので，

$$
\varDelta  V=x_1\varDelta  Q=x_1\frac{x_2}{x_1+x_2}\varDelta  q
$$

$\varDelta  n=0$　より

$$
\therefore A_{\mathrm{q}}=\frac{\varDelta  V}{\varDelta  q}=\frac{x_1x_2}{x_1+x_2}\quad\text{（答）}
$$

![図3 電力用コンデンサからの無効電力調整による電圧分布（Δn=0）。変電所の電圧変化分はx1ΔQとx2(Δq−ΔQ)に等しい](/diagrams/questions/2012/2012-secondary-power-management-q05-fig05.png)
