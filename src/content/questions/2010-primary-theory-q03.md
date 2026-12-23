---
title: "2010年度 一次試験 理論 問3 二つの静電容量を含む回路の過渡現象"
year: 2010
examStage: primary
subject: theory
questionNumber: 3
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20100904_ch_second_q01.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20100904_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種一次試験、理論の問3。二つの静電容量を含む回路の過渡現象に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，回路の過渡現象に関する記述である。文中の［　　］に当てはまる式又は図を解答群の中から選びなさい。

図のように，抵抗 $R_1$，$R_2$，$R_3$，静電容量 $C_1$，$C_2$，電圧源 $E$ 及びスイッチ $\mathrm{S}_1$，$\mathrm{S}_2$ からなる回路がある。スイッチを次のように開閉したとき，抵抗 $R_2$ に流れる電流 $i$ と静電容量 $C_1$，$C_2$ の両端の電圧 $v_1$，$v_2$ の時間的変化を求めたい。静電容量 $C_1$，$C_2$ にある電荷をそれぞれ $q_1$，$q_2$ とする。

時間 $t<0$ ではスイッチ $\mathrm{S}_1$，$\mathrm{S}_2$ は閉じた状態にあり，回路は定常状態であるとする。$v_1=$［(1)］，$v_2=$［(2)］である。このときの $q_1$，$q_2$ をそれぞれ $Q_{10}$，$Q_{20}$ とする。

時刻 $t=0$ において，スイッチ $\mathrm{S}_1$，$\mathrm{S}_2$ を同時に開いた。時間 $t>0$ における電流 $i$ と電圧 $v_1$，$v_2$ の時間的変化を考える。

$C_1$ から $C_2$ への電荷の移動量を $q$ とすると，$v_1$，$v_2$ は

$$
\left.\begin{aligned}v_1&=\frac{q_1}{C_1}=\frac{Q_{10}-q}{C_1}\\ v_2&=\frac{q_2}{C_2}=\frac{Q_{20}+q}{C_2}\end{aligned}\right\}\quad\cdots\cdots\text{\textcircled{1}}
$$

となる。また，次の $v_1$ と $v_2$，電流 $i$ と電荷 $q$ の関係式

$$
v_1=v_2+R_2i\quad\cdots\cdots\text{\textcircled{2}}
$$

$$
i=\frac{\mathrm{d}q}{\mathrm{d}t}\quad\cdots\cdots\text{\textcircled{3}}
$$

より，$q$ についての微分方程式を求めると，

$$
R_2\frac{\mathrm{d}q}{\mathrm{d}t}+\left(\frac{1}{C_1}+\frac{1}{C_2}\right)q=\frac{Q_{10}}{C_1}-\frac{Q_{20}}{C_2}\quad\cdots\cdots\text{\textcircled{4}}
$$

となる。この式を初期条件を考慮して解くと，$q$ は次式で表される。

$$
q=\text{［(3)］}\times\left(1-\mathrm{e}^{\text{［(4)］}\times t}\right)\quad\cdots\cdots\text{\textcircled{5}}
$$

この $q$ を③式に代入すると $i$，①式に代入すると $v_1$，$v_2$ が求まる。ここで，$v_1$，$v_2$ の時間的変化を表す図は［(5)］である。

![電圧源E，スイッチS1，抵抗R1が直列に接続され，静電容量C1（電圧v1）と並列に，抵抗R2（電流i）を経て，スイッチS2と抵抗R3の直列回路及び静電容量C2（電圧v2）の並列回路が接続された回路](/diagrams/questions/2010/2010-primary-theory-q03-fig01.png)

### 問3の解答群

- (イ) $\dfrac{C_2Q_{10}-C_1Q_{20}}{C_1+C_2}$
- (ロ) $\dfrac{C_1Q_{10}-C_2Q_{20}}{C_1+C_2}$
- (ハ) $\dfrac{C_2Q_{10}+C_1Q_{20}}{C_1+C_2}$
- (ニ) $\dfrac{R_3}{R_1+R_2+R_3}E$
- (ホ) $-\dfrac{C_1+C_2}{R_2C_1C_2}$
- (ヘ) $\dfrac{R_3}{R_2+R_3}E$
- (ト) $E$
- (チ) $\dfrac{C_1-C_2}{R_2C_1C_2}$
- (リ) $\dfrac{R_2+R_3}{R_1+R_2+R_3}E$
- (ヌ) $\dfrac{R_1+R_2}{R_1+R_2+R_3}E$
- (ル) $-\dfrac{C_1-C_2}{R_2C_1C_2}$
- (ヲ) $\dfrac{R_1}{R_1+R_2+R_3}E$
- (ワ) 下図 ![選択肢(ワ)のグラフ。横軸は時間t，縦軸は電圧v。減少するv1と増加するv2が途中で交差し，v2の方が高い異なる値に漸近する](/diagrams/questions/2010/2010-primary-theory-q03-fig02.png)
- (カ) 下図 ![選択肢(カ)のグラフ。横軸は時間t，縦軸は電圧v。高い初期値から減少するv1と，低い初期値から増加するv2が同じ値に漸近する](/diagrams/questions/2010/2010-primary-theory-q03-fig03.png)
- (ヨ) 下図 ![選択肢(ヨ)のグラフ。横軸は時間t，縦軸は電圧v。ほぼ同じ初期値からv2が増加，v1が減少し，それぞれ異なる値に漸近する](/diagrams/questions/2010/2010-primary-theory-q03-fig04.png)

## 解答

- (1)：(リ) $\dfrac{R_2+R_3}{R_1+R_2+R_3}E$
- (2)：(ニ) $\dfrac{R_3}{R_1+R_2+R_3}E$
- (3)：(イ) $\dfrac{C_2Q_{10}-C_1Q_{20}}{C_1+C_2}$
- (4)：(ホ) $-\dfrac{C_1+C_2}{R_2C_1C_2}$
- (5)：(カ) 下図 ![選択肢(カ)のグラフ。横軸は時間t，縦軸は電圧v。高い初期値から減少するv1と，低い初期値から増加するv2が同じ値に漸近する](/diagrams/questions/2010/2010-primary-theory-q03-fig03.png)
