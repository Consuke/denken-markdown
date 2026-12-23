---
title: "2011年度 一次試験 理論 問7 置換法による抵抗の測定"
year: 2011
examStage: primary
subject: theory
questionNumber: 7
topics: [measurement]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_q01.pdf#page=16"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 16〜17ページ（冊子13〜14ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種一次試験、理論の問7。置換法による抵抗の測定に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，抵抗の測定に関する記述である。文中の［　］に当てはまるものを解答群の中から選びなさい。

図の回路は既知の抵抗 $R_{\mathrm{s}}$ を標準として，未知の抵抗 $R_{\mathrm{x}}$ を測定するものである。図において，スイッチを $R_{\mathrm{s}}$ 側に倒し，可変抵抗 $R_{\mathrm{h}}$ を $R_{\mathrm{h}}=R_1$ に設定したところ電流計の読みが $M_1$ となった。次に，スイッチを $R_{\mathrm{x}}$ 側に倒し，電流計の読みが $M_1$ になるように可変抵抗 $R_{\mathrm{h}}$ を調整したところ，$R_{\mathrm{h}}=R_2$ となった。ただし，電流計の内部抵抗を $r_{\mathrm{g}}$ とし，直流電圧源 $E$ の内部抵抗は無視できるものとする。

いま，スイッチを $R_{\mathrm{s}}$ 及び $R_{\mathrm{x}}$ 側に倒したときの電流計に流れる電流を $I_{\mathrm{s}}$ 及び $I_{\mathrm{x}}$ とすれば，

$$
I_{\mathrm{s}}=\text{［(1)］}\quad\cdots\cdots\text{\textcircled{1}}
$$

$$
I_{\mathrm{x}}=\text{［(2)］}\quad\cdots\cdots\text{\textcircled{2}}
$$

となる。電流計の読みが等しいので，①及び②式より $R_{\mathrm{x}}$ は［(3)］となる。

次に，$R_{\mathrm{x}}$ が既知，$r_{\mathrm{g}}$ が未知の場合に対して，上記と同じ測定を行い $r_{\mathrm{g}}$ を求めることを考える。電流計の読みが等しい場合には，①及び②式より $r_{\mathrm{g}}$ は［(4)］となる。ここで，$r_{\mathrm{g}}>0$ であるので，電流計の読みが等しくなるように $R_{\mathrm{h}}$ を調整すれば，測定に用いる $R_{\mathrm{s}}$ と $R_{\mathrm{x}}$ の抵抗値が $R_{\mathrm{s}}>R_{\mathrm{x}}$ である場合には，$R_1$ と $R_2$ の大きさの関係は［(5)］となる。

![直流電圧源Eに，スイッチで切り換える抵抗Rs，Rxを介して，内部抵抗rgの電流計と可変抵抗Rhの並列回路が接続された測定回路](/diagrams/questions/2011/2011-primary-theory-q07-fig01.png)

### 問7の解答群

- (イ) $\dfrac{R_2R_{\mathrm{s}}(R_1+r_{\mathrm{g}})}{R_1(R_2+r_{\mathrm{g}})}$
- (ロ) $\dfrac{R_2r_{\mathrm{g}}}{R_{\mathrm{x}}(R_2+r_{\mathrm{g}})+R_2r_{\mathrm{g}}}E$
- (ハ) $R_1<R_2$
- (ニ) $\dfrac{r_{\mathrm{g}}}{R_{\mathrm{s}}(R_1+r_{\mathrm{g}})+R_1r_{\mathrm{g}}}E$
- (ホ) $\dfrac{R_2R_{\mathrm{s}}(R_1-r_{\mathrm{g}})}{R_1(R_2+r_{\mathrm{g}})}$
- (ヘ) $\dfrac{R_2}{R_{\mathrm{x}}(R_2+r_{\mathrm{g}})+R_2r_{\mathrm{g}}}E$
- (ト) $\dfrac{R_1R_2(R_{\mathrm{x}}-R_{\mathrm{s}})}{R_1R_{\mathrm{s}}-R_2R_{\mathrm{x}}}$
- (チ) $\dfrac{R_1}{R_{\mathrm{s}}(R_1+r_{\mathrm{g}})+R_1r_{\mathrm{g}}}E$
- (リ) $\dfrac{R_1r_{\mathrm{g}}}{R_{\mathrm{s}}(R_1+r_{\mathrm{g}})+R_1r_{\mathrm{g}}}E$
- (ヌ) $R_1=R_2$
- (ル) $\dfrac{R_1R_2(R_{\mathrm{s}}-R_{\mathrm{x}})}{R_1R_{\mathrm{x}}-R_2R_{\mathrm{s}}}$
- (ヲ) $\dfrac{R_1R_{\mathrm{s}}r_{\mathrm{g}}}{R_2(R_1+r_{\mathrm{g}})}$
- (ワ) $\dfrac{R_1R_2(R_{\mathrm{s}}-R_{\mathrm{x}})}{R_2R_{\mathrm{x}}-R_1R_{\mathrm{s}}}$
- (カ) $R_1>R_2$
- (ヨ) $\dfrac{r_{\mathrm{g}}}{R_{\mathrm{x}}(R_2+r_{\mathrm{g}})+R_2r_{\mathrm{g}}}E$

## 解答

- (1)：(チ) $\dfrac{R_1}{R_{\mathrm{s}}(R_1+r_{\mathrm{g}})+R_1r_{\mathrm{g}}}E$
- (2)：(ヘ) $\dfrac{R_2}{R_{\mathrm{x}}(R_2+r_{\mathrm{g}})+R_2r_{\mathrm{g}}}E$
- (3)：(イ) $\dfrac{R_2R_{\mathrm{s}}(R_1+r_{\mathrm{g}})}{R_1(R_2+r_{\mathrm{g}})}$
- (4)：(ル) $\dfrac{R_1R_2(R_{\mathrm{s}}-R_{\mathrm{x}})}{R_1R_{\mathrm{x}}-R_2R_{\mathrm{s}}}$
- (5)：(カ) $R_1>R_2$
