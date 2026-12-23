---
title: "2011年度 一次試験 理論 問3 RL回路の過渡現象"
year: 2011
examStage: primary
subject: theory
questionNumber: 3
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_q01.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種一次試験、理論の問3。RL回路の過渡現象に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，$RL$ 回路に関する記述である。文中の［　］に当てはまるものを解答群の中から選びなさい。

図のように，抵抗値が $R_1$，$R_2$，インダクタンスが $L$ である素子，スイッチ及び直流電流源からなる回路がある。電流及び電圧を図のように定める。

時間 $t<0$ ではスイッチは a 側にあり，回路は定常状態である。$t=0$ において，スイッチを a から b に切り替えた。$t>0$ における電圧 $v_{\mathrm{R1}}$ 及び $v_{\mathrm{L}}$ の時間的変化について考える。$t>0$ において，それぞれの電流，電圧の関係から次式が得られる。

$$
i_1+i_2=I\quad\cdots\cdots\text{\textcircled{1}}
$$

$$
v_{\mathrm{R1}}=v_{\mathrm{L}}+v_{\mathrm{R2}}\quad\cdots\cdots\text{\textcircled{2}}
$$

$$
R_1i_1=\text{［(1)］}+R_2i_2\quad\cdots\cdots\text{\textcircled{3}}
$$

$t=0$ における $i_2$ は［(2)］であるので，これらの式より $i_2$ について解くと，

$$
i_2=\text{［(3)］}
$$

となる。また，

$$
v_{\mathrm{L}}=\text{［(4)］}
$$

となる。

$t=\infty$ における $v_{\mathrm{R1}}$ は［(5)］となる。

![直流電流源Iと抵抗R1（電流i1，電圧vR1）が並列に接続され，スイッチのb側を経てインダクタンスL（電流i2，電圧vL）と抵抗R2（電圧vR2）の直列回路に接続される回路。スイッチのa側はLとR2の直列回路を短絡する](/diagrams/questions/2011/2011-primary-theory-q03-fig01.png)

### 問3の解答群

- (イ) $\dfrac{R_1}{R_1+R_2}I$
- (ロ) $R_1I$
- (ハ) $\dfrac{R_1}{R_1+R_2}I\left(1-\mathrm{e}^{-\frac{R_1+R_2}{L}t}\right)$
- (ニ) $L\dfrac{\mathrm{d}i_2}{\mathrm{d}t}$
- (ホ) $R_2I\mathrm{e}^{-\frac{R_1+R_2}{L}t}$
- (ヘ) $\dfrac{R_1R_2}{R_1+R_2}I$
- (ト) $\dfrac{1}{L}\cdot\dfrac{\mathrm{d}i_2}{\mathrm{d}t}$
- (チ) $I$
- (リ) 0
- (ヌ) $\dfrac{R_1}{R_1+R_2}I\left(1-\mathrm{e}^{-\frac{L}{R_1+R_2}t}\right)$
- (ル) $R_1I\mathrm{e}^{-\frac{R_1+R_2}{L}t}$
- (ヲ) $\dfrac{R_1{}^2}{R_1+R_2}I$
- (ワ) $R_1I\mathrm{e}^{-L(R_1+R_2)t}$
- (カ) $\dfrac{R_1}{R_1+R_2}I\left[1-\mathrm{e}^{-L(R_1+R_2)t}\right]$
- (ヨ) $L\int i_2\mathrm{d}t$

## 解答

- (1)：(ニ) $L\dfrac{\mathrm{d}i_2}{\mathrm{d}t}$
- (2)：(リ) 0
- (3)：(ハ) $\dfrac{R_1}{R_1+R_2}I\left(1-\mathrm{e}^{-\frac{R_1+R_2}{L}t}\right)$
- (4)：(ル) $R_1I\mathrm{e}^{-\frac{R_1+R_2}{L}t}$
- (5)：(ヘ) $\dfrac{R_1R_2}{R_1+R_2}I$
