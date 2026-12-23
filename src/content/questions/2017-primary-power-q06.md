---
title: "2017年度 一次試験 電力 問6 単位法（基準値とインピーダンスの換算）"
year: 2017
examStage: primary
subject: power
questionNumber: 6
topics: [power-systems]
sourceName: "一般財団法人 電気技術者試験センター 平成29年度第二種電気主任技術者一次試験 電力科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_q02.pdf#page=10"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 10〜11ページ（冊子7〜8ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2017年度の電験二種一次試験、電力の問6。単位法（基準値とインピーダンスの換算）に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，単位法に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

電力系統では定格の異なる多くの機器や線路が接続されている。単位法では，これらの機器などの定数が統一的に記述されるので，取り扱いが容易となる。三相回路の場合には，線間電圧 $V_{\mathrm{B}}$ [V]と三相容量 $P_{\mathrm{B}}$ [V·A]を基準にとると，基準相電流 $I_{\mathrm{B}}$ [A]と基準インピーダンス $Z_{\mathrm{B}}$ [Ω]は次式となり，インピーダンス $Z$ [Ω]の単位法での値 $Z_{\mathrm{Bpu}}$ [p.u.]は①式のように表される。

$$
I_{\mathrm{B}}=\text{［(1)］}\ [\mathrm{A}]
$$

$$
Z_{\mathrm{B}}=\text{［(2)］}\ [\Omega]
$$

$$
Z_{\mathrm{Bpu}}=\frac{Z}{Z_{\mathrm{B}}}\ [\mathrm{p.u.}]\quad\cdots\cdots\text{\textcircled{1}}
$$

多くの電力機器の単位法でのインピーダンスは，機器の定格電圧と定格容量を基準として与えられる。この基準でのインピーダンスは，発電機や変圧器では定格容量や定格電圧によらず，ほぼ一定値となるので，定数の入力間違いなどの確認に便利である。たとえば，タービン発電機では，直軸過渡リアクタンスはほぼ［(3)］ p.u. の間になる。

また，変圧器で接続された系統では，2 次側のオーム値で表現されたインピーダンス $Z_2$ [Ω]を 1 次側に換算したインピーダンス $Z_{2(1)}$ [Ω]にするには，変圧比(1 次側 $n_1$，2 次側 $n_2$)に応じた換算が②式のように必要である。

$$
Z_{2(1)}=\text{［(4)］}\,Z_2\ [\Omega]\quad\cdots\cdots\text{\textcircled{2}}
$$

一方，単位法では，一般に基準電圧として定格電圧が選ばれるので，基準容量が同じであればインピーダンスの換算は必要ではない。ただし，異なった容量を基準とした単位法では，容量に応じた換算が必要であり，容量 $P_{\mathrm{B}}$ [V·A]を基準とした単位法でのインピーダンス $Z_{\mathrm{Bpu}}$ [p.u.]は，容量 $P_{\mathrm{R}}$ [V·A]を基準とした単位法でのインピーダンス $Z_{\mathrm{Rpu}}$ [p.u.]を用いて③式により求められる。

$$
Z_{\mathrm{Bpu}}=\text{［(5)］}\,Z_{\mathrm{Rpu}}\ [\mathrm{p.u.}]\quad\cdots\cdots\text{\textcircled{3}}
$$

### 問6の解答群

- (イ) $\dfrac{V_{\mathrm{B}}{}^2}{\sqrt{3}P_{\mathrm{B}}}$
- (ロ) $\dfrac{P_{\mathrm{B}}}{V_{\mathrm{B}}}$
- (ハ) $\dfrac{P_{\mathrm{B}}}{\sqrt{3}V_{\mathrm{B}}}$
- (ニ) 0.2～0.4
- (ホ) $\dfrac{\sqrt{3}V_{\mathrm{B}}{}^2}{P_{\mathrm{B}}}$
- (ヘ) $\dfrac{V_{\mathrm{B}}{}^2}{P_{\mathrm{B}}}$
- (ト) $\left(\dfrac{P_{\mathrm{B}}}{P_{\mathrm{R}}}\right)^2$
- (チ) $\dfrac{\sqrt{3}P_{\mathrm{B}}}{V_{\mathrm{B}}}$
- (リ) $\dfrac{P_{\mathrm{R}}}{P_{\mathrm{B}}}$
- (ヌ) $\left(\dfrac{n_1}{n_2}\right)^2$
- (ル) $\dfrac{P_{\mathrm{B}}}{P_{\mathrm{R}}}$
- (ヲ) 1.5～2.0
- (ワ) 0.05～0.15
- (カ) $\left(\dfrac{n_2}{n_1}\right)^2$
- (ヨ) $\dfrac{n_2}{n_1}$

## 解答

- (1)：(ハ) $\dfrac{P_{\mathrm{B}}}{\sqrt{3}V_{\mathrm{B}}}$
- (2)：(ヘ) $\dfrac{V_{\mathrm{B}}{}^2}{P_{\mathrm{B}}}$
- (3)：(ニ) 0.2～0.4
- (4)：(ヌ) $\left(\dfrac{n_1}{n_2}\right)^2$
- (5)：(ル) $\dfrac{P_{\mathrm{B}}}{P_{\mathrm{R}}}$
