---
title: "2018年度 一次試験 機械 問1 三相誘導電動機のL形等価回路と損失・効率"
year: 2018
examStage: primary
subject: machine
questionNumber: 1
topics: [induction-machines]
sourceName: "一般財団法人 電気技術者試験センター 平成30年度第二種電気主任技術者一次試験 機械科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_q03.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2018年度の電験二種一次試験、機械の問1。三相誘導電動機のL形等価回路と損失・効率に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，三相誘導電動機に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図は，三相誘導電動機の 1 相分の L 形等価回路である。ただし，$r_1$ は一次巻線抵抗，$r'_2$ は二次巻線抵抗の一次換算値，$x_1$ は一次漏れリアクタンス，$x'_2$ は二次漏れリアクタンスの一次換算値，$b_0$ 及び $g_0$ は励磁サセプタンス及び励磁コンダクタンスである。三相交流電源の相電圧の実効値を $V_1$，フェーザを $\dot{V}_1$ とする。また，滑りを $s$ とし，漏れリアクタンスの和を $X=x_1+x'_2$ とする。

電動機を交流電源に接続すると，励磁電流は $\dot{I}_0=$［(1)］となり，$\dot{I}_0$ による損失は $W_{\mathrm{I}}=$［(2)］である。機械損 $W_{\mathrm{m}}$ を無視すると，機械的出力は $P_{\mathrm{O}}=$［(3)］である。一方，$r_1$ 及び $r'_2$ に生じる損失は $W_{\mathrm{C}}=$［(4)］となる。ここで，機械損 $W_{\mathrm{m}}$ を考慮すると，電動機の効率は［(5)］となる。

![三相誘導電動機の1相分のL形等価回路。電圧V̇1の端子に，g0とb0の並列からなる励磁回路（電流İ0）と，r1，x1，x′2，r′2，(1−s)/s・r′2の直列回路（電流İ′1）が並列に接続される](/diagrams/questions/2018/2018-primary-machine-q01-fig01.png)

### 問1の解答群

- (イ) $\dfrac{P_{\mathrm{O}}-W_{\mathrm{m}}}{P_{\mathrm{O}}+W_{\mathrm{I}}+W_{\mathrm{C}}}$
- (ロ) $\dfrac{3\dfrac{1-s}{s}r'_2V_1{}^2}{\left(r_1+\dfrac{r'_2}{s}\right)^2+X^2}$
- (ハ) $3\dfrac{V_1{}^2}{g_0}$
- (ニ) $\dfrac{\dot{V}_1}{g_0-\mathrm{j} b_0}$
- (ホ) $\dfrac{3\left(r_1+\dfrac{r'_2}{s}\right)V_1{}^2}{\left(r_1+\dfrac{r'_2}{s}\right)^2+X^2}$
- (ヘ) $3\dfrac{V_1{}^2}{\sqrt{g_0{}^2+b_0{}^2}}$
- (ト) $\dfrac{3r_1V_1{}^2}{\left(r_1+\dfrac{r'_2}{s}\right)^2+X^2}$
- (チ) $\dfrac{3(r_1+r'_2)V_1{}^2}{\left(r_1+\dfrac{r'_2}{s}\right)^2+X^2}$
- (リ) $(g_0+\mathrm{j} b_0)\dot{V}_1$
- (ヌ) $\dfrac{3\dfrac{r'_2}{s}V_1{}^2}{\left(r_1+\dfrac{r'_2}{s}\right)^2+X^2}$
- (ル) $(g_0-\mathrm{j} b_0)\dot{V}_1$
- (ヲ) $3g_0V_1{}^2$
- (ワ) $\dfrac{3r'_2V_1{}^2}{\left(r_1+\dfrac{r'_2}{s}\right)^2+X^2}$
- (カ) $\dfrac{P_{\mathrm{O}}-W_{\mathrm{C}}-W_{\mathrm{m}}}{P_{\mathrm{O}}+W_{\mathrm{I}}}$
- (ヨ) $\dfrac{P_{\mathrm{O}}}{P_{\mathrm{O}}+W_{\mathrm{I}}+W_{\mathrm{C}}+W_{\mathrm{m}}}$

## 解答

- (1)：(ル) $(g_0-\mathrm{j} b_0)\dot{V}_1$
- (2)：(ヲ) $3g_0V_1{}^2$
- (3)：(ロ) $\dfrac{3\dfrac{1-s}{s}r'_2V_1{}^2}{\left(r_1+\dfrac{r'_2}{s}\right)^2+X^2}$
- (4)：(チ) $\dfrac{3(r_1+r'_2)V_1{}^2}{\left(r_1+\dfrac{r'_2}{s}\right)^2+X^2}$
- (5)：(イ) $\dfrac{P_{\mathrm{O}}-W_{\mathrm{m}}}{P_{\mathrm{O}}+W_{\mathrm{I}}+W_{\mathrm{C}}}$
