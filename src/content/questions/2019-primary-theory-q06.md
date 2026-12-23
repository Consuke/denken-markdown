---
title: "2019年度 一次試験 理論 問6 直流電源と抵抗からなる回路の閉路電流"
year: 2019
examStage: primary
subject: theory
questionNumber: 6
topics: [dc-circuits]
sourceName: "一般財団法人 電気技術者試験センター 令和元年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_q01.pdf#page=14"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 14〜15ページ（冊子11〜12ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2019年度の電験二種一次試験、理論の問6。直流電源と抵抗からなる回路の閉路電流に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，直流電源と抵抗からなる回路の電流に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図の抵抗回路の閉路電流 $I_1$，$I_2$，$I_3$ は，閉路方程式を解いて求めることができるが，以下の手順で求めることもできる。

a. $I_3$ は，$R_4$ の両端の電位差に注意すると，$I_3=$［(1)］。

b. $R_3$ での電圧降下 $V_3$ の式は，

$$
V_3=\frac{1}{R_1+\frac{R_2R_3}{R_2+R_3}}\times\text{［(2)］}\times E
$$

となる。

c. $I_1$，$I_2$，$I_3$ を使うと，

$$
E-V_3=R_1\left(\text{［(3)］}\right)
$$

$$
V_3=R_2\left(\text{［(4)］}\right)
$$

である。

以上を利用すれば，

$$
I_1=E\left(\frac{1}{R_4}+\frac{R_2+R_3}{R_1R_2+R_2R_3+R_3R_1}\right)
$$

$$
I_2=\text{［(5)］}
$$

が得られる。

![直流電源Eと抵抗R1，R2，R3，R4からなる回路。左下の網目に閉路電流I1（右回り），右下の網目にI2（左回り），R4を含む上側の網目にI3（右回り）が流れ，中央のR3の電圧がV3](/diagrams/questions/2019/2019-primary-theory-q06-fig01.png)

### 問6の解答群

- (イ) $E\left(-\dfrac{1}{R_4}-\dfrac{R_3}{R_1R_2+R_2R_3+R_3R_1}\right)$
- (ロ) $I_1-I_3$
- (ハ) $-I_2-I_3$
- (ニ) $\dfrac{R_1R_2}{R_1+R_2}$
- (ホ) $I_3+I_1$
- (ヘ) $\dfrac{R_2R_3}{R_2+R_3}$
- (ト) $E\left(-\dfrac{R_3}{R_1R_2+R_2R_3+R_3R_1}\right)$
- (チ) $\dfrac{R_2R_4}{R_2+R_4}$
- (リ) $\dfrac{E}{R_1+R_2+R_4}$
- (ヌ) $I_2$
- (ル) $\dfrac{E}{R_1+R_2}$
- (ヲ) $I_3-I_1$
- (ワ) $E\left(\dfrac{1}{R_4}-\dfrac{R_3}{R_1R_2+R_2R_3+R_3R_1}\right)$
- (カ) $\dfrac{E}{R_4}$
- (ヨ) $I_1$

## 解答

- (1)：(カ) $\dfrac{E}{R_4}$
- (2)：(ヘ) $\dfrac{R_2R_3}{R_2+R_3}$
- (3)：(ロ) $I_1-I_3$
- (4)：(ハ) $-I_2-I_3$
- (5)：(イ) $E\left(-\dfrac{1}{R_4}-\dfrac{R_3}{R_1R_2+R_2R_3+R_3R_1}\right)$
