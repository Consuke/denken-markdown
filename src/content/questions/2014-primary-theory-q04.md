---
title: "2014年度 一次試験 理論 問4 直流電圧源に接続されたRLC回路の過渡現象"
year: 2014
examStage: primary
subject: theory
questionNumber: 4
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成26年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20140906_ch_second_q01.pdf#page=10"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20140906_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 10〜11ページ（冊子7〜8ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2014年度の電験二種一次試験、理論の問4。直流電圧源に接続されたRLC回路の過渡現象に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，回路の過渡現象に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。

図のように直流電圧源 $E$ に接続された $RLC$ 回路を考える。ただし，時間 $t<0$ ではスイッチ $\mathrm{S_1}$ と $\mathrm{S_2}$ は開いており，コンデンサの電荷は零とする。

時刻 $t=0$ でスイッチ $\mathrm{S_1}$ を閉じ，次に回路が定常状態になる前の時刻 $t=t_0\ (>0)$ でスイッチ $\mathrm{S_2}$ を閉じた。$t\geqq t_0$ では回路は左右の二つの独立な回路に分けて考えることができる。$v_c(t_0)$ と $i_2(t_0)$ を使うと，$t\geqq t_0$ における抵抗 $R_1$ の電流 $i_1(t)$ と抵抗 $R_2$ の電流 $i_2(t)$ は

$$
i_1(t)=\text{［(1)］}\ \mathrm{e}^{-\text{［(2)］}(t-t_0)}\quad\cdots\cdots\text{\textcircled{1}}
$$

$$
i_2(t)=i_2(t_0)\mathrm{e}^{-\text{［(3)］}(t-t_0)}\quad\cdots\cdots\text{\textcircled{2}}
$$

と表すことができる。ここで，スイッチ $\mathrm{S_2}$ が開いている間は $i_1(t)=i_2(t)$ であるが，$t=t_0$ でスイッチ $\mathrm{S_2}$ を閉じたときは $i_1(t_0)=i_2(t_0)$ であるとは限らない。ただし，$v_c(t_0)$ と $i_2(t_0)$ が等式［(4)］を満たすときは，①式と②式より $i_1(t_0)=i_2(t_0)$ となる。また，$v_c(t_0)$ が等式［(5)］を満たすときは，$t=t_0$ でスイッチ $\mathrm{S_2}$ を閉じると電流 $i_1(t)$ は $t\geqq t_0$ で零(一定)となる。

![直流電圧源EにスイッチS1（t=0で閉），コンデンサC（電圧vc(t)），抵抗R1（電流i1(t)），抵抗R2（電流i2(t)），コイルLが直列に接続され，R1とR2の接続点と電源の負側の間にスイッチS2（t=t0で閉）が接続された回路](/diagrams/questions/2014/2014-primary-theory-q04-fig01.png)

### 問4の解答群

- (イ) $v_c(t_0)=0$
- (ロ) $\dfrac{v_c(t_0)}{R_1}=i_2(t_0)$
- (ハ) $\dfrac{v_c(t_0)}{R_1}$
- (ニ) $\dfrac{E+v_c(t_0)}{R_1}=i_2(t_0)$
- (ホ) $\dfrac{E+v_c(t_0)}{R_1}$
- (ヘ) $\dfrac{E-v_c(t_0)}{R_1}$
- (ト) $\dfrac{1}{R_2L}$
- (チ) $\dfrac{R_1}{C}$
- (リ) $\dfrac{C}{R_1}$
- (ヌ) $\dfrac{L}{R_2}$
- (ル) $\dfrac{E-v_c(t_0)}{R_1}=i_2(t_0)$
- (ヲ) $\dfrac{R_2}{L}$
- (ワ) $v_c(t_0)=-E$
- (カ) $\dfrac{1}{CR_1}$
- (ヨ) $v_c(t_0)=E$

## 解答

- (1)：(ヘ) $\dfrac{E-v_c(t_0)}{R_1}$
- (2)：(カ) $\dfrac{1}{CR_1}$
- (3)：(ヲ) $\dfrac{R_2}{L}$
- (4)：(ル) $\dfrac{E-v_c(t_0)}{R_1}=i_2(t_0)$
- (5)：(ヨ) $v_c(t_0)=E$
