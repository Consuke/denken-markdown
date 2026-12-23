---
title: "2010年度 一次試験 理論 問1 2導体間及び大地に平行に張られた電線の静電容量"
year: 2010
examStage: primary
subject: theory
questionNumber: 1
topics: [electrostatics]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20100904_ch_second_q01.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20100904_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種一次試験、理論の問1。2導体間及び大地に平行に張られた電線の静電容量に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，2 導体間及び大地に平行に張られた電線の静電容量に関する記述である。文中の［　　］に当てはまる語句又は式を解答群の中から選びなさい。ただし，空気の誘電率を $\varepsilon_0$ とする。

図 1 に示すように，空気中に半径 $a$，導体間距離 $d$ の 2 本の無限長平行導体があり，各導体に単位長さ当たり $+\rho$，$-\rho$ の電荷を与えた場合を考える。ここで，$d\gg a$ とする。

このとき，2 本の導体の軸を結ぶ平面上，単位長さ当たり $+\rho$ の電荷を与えた導体の中心軸から $x$ の点の電界の強さは，

$$
E(x)=\text{［(1)］}\quad\cdots\cdots\text{\textcircled{1}}
$$

となる。

したがって，導体間の電位差は，

$$
V=\int_a^{d-a}E(x)\mathrm{d}x=\text{［(2)］}\quad\cdots\cdots\text{\textcircled{2}}
$$

と求まる。

よって，単位長さ当たりの導体間の静電容量は，

$$
C=\text{［(3)］}\quad\cdots\cdots\text{\textcircled{3}}
$$

と計算できる。

次に，図 2 に示すように，平たんな大地面上の高さ $h$ に大地と平行に張られた半径 $a$ の電線の大地に対する単位長さ当たりの静電容量を，影像法を用いて求める。ここで，$h\gg a$ とする。

まず，大地面上の高さ $h$ の電線と平行に，大地中の深さ $h$ に張られた半径 $a$ の影像電線を想定する。このとき，③式において $d=2h$ を代入することで 2 電線間の単位長さ当たりの静電容量を求めることができる。この静電容量は，大地面と電線間の静電容量と，大地面と影像電線との間の仮想的な静電容量とが直列接続されたものである。したがって，電線の大地に対する単位長さ当たりの静電容量は，電線と影像電線とからなる 2 電線間の場合の［(4)］となる。よって，電線の大地に対する単位長さ当たりの静電容量は，

$$
C=\text{［(5)］}\quad\cdots\cdots\text{\textcircled{4}}
$$

と求めることができる。なお，ここで，大地は完全導体であるとする。

![図1 半径aの2本の無限長平行導体。x軸上の0とdに中心軸があり，単位長さ当たり+ρ，−ρの電荷が与えられている。中心軸から距離xの点を示す](/diagrams/questions/2010/2010-primary-theory-q01-fig01.png)

![図2 大地面上の高さhに大地に平行に張られた電線と，大地中の深さhに想定した影像電線](/diagrams/questions/2010/2010-primary-theory-q01-fig02.png)

### 問1の解答群

- (イ) 4 倍
- (ロ) $\dfrac{\rho\varepsilon_0}{2\pi}\left[\dfrac{1}{x^2}+\dfrac{1}{(d-x)^2}\right]$
- (ハ) $\dfrac{\pi\varepsilon_0}{2\ln\dfrac{2h-a}{a}}$
- (ニ) $\dfrac{\rho}{\pi\varepsilon_0}\left(\dfrac{1}{a}-\dfrac{1}{d-a}\right)$
- (ホ) $\dfrac{\pi\varepsilon_0}{\ln\dfrac{d-a}{a}}$
- (ヘ) $\dfrac{\rho^2}{\pi\varepsilon_0}\ln\dfrac{h-a}{a}$
- (ト) $\dfrac{\pi\varepsilon_0a(d-a)}{d-2a}$
- (チ) $\dfrac{\rho}{2\pi\varepsilon_0}\left[\dfrac{1}{x^2}+\dfrac{1}{(d-x)^2}\right]$
- (リ) $\dfrac{1}{2}$ 倍
- (ヌ) $\dfrac{\rho}{2\pi\varepsilon_0}\left(\dfrac{1}{x}+\dfrac{1}{d-x}\right)$
- (ル) $\dfrac{\rho\varepsilon_0}{\pi}\left(\dfrac{1}{a}-\dfrac{1}{d-a}\right)$
- (ヲ) $\dfrac{\rho}{\pi\varepsilon_0}\ln\dfrac{d-a}{a}$
- (ワ) 2 倍
- (カ) $\dfrac{\rho^2}{\pi\varepsilon_0}\ln\dfrac{d-a}{a}$
- (ヨ) $\dfrac{2\pi\varepsilon_0}{\ln\dfrac{2h-a}{a}}$

## 解答

- (1)：(ヌ) $\dfrac{\rho}{2\pi\varepsilon_0}\left(\dfrac{1}{x}+\dfrac{1}{d-x}\right)$
- (2)：(ヲ) $\dfrac{\rho}{\pi\varepsilon_0}\ln\dfrac{d-a}{a}$
- (3)：(ホ) $\dfrac{\pi\varepsilon_0}{\ln\dfrac{d-a}{a}}$
- (4)：(ワ) 2 倍
- (5)：(ヨ) $\dfrac{2\pi\varepsilon_0}{\ln\dfrac{2h-a}{a}}$
