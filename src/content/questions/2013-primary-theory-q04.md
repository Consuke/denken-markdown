---
title: "2013年度 一次試験 理論 問4 二つの直流電圧源に接続されたRC回路の過渡現象"
year: 2013
examStage: primary
subject: theory
questionNumber: 4
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成25年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20130831_ch_second_q01.pdf#page=10"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20130831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 10〜11ページ（冊子7〜8ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2013年度の電験二種一次試験、理論の問4。二つの直流電圧源に接続されたRC回路の過渡現象に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，$RC$ 回路の過渡現象に関する記述である。文中の［　］に当てはまるものを解答群の中から選びなさい。

図に示す二つの直流電圧源 $E_1$ と $E_2$ に接続された $RC$ 回路を考える。ただし，$E_1>E_2$ かつ静電容量 $C$ のコンデンサの初期電荷は零とする。$t=0$〔s〕でスイッチ $\mathrm{S_1}$ 及び $\mathrm{S_2}$ を閉じた。コンデンサの電流 $i_{\mathrm{C}}(t)=C\dfrac{\mathrm{d}}{\mathrm{d}t}v_{\mathrm{C}}(t)$ に着目すると，キルヒホッフの電流則により

$$
C\frac{\mathrm{d}}{\mathrm{d}t}v_{\mathrm{C}}(t)=\frac{E_1-v_{\mathrm{C}}(t)}{R_1}+\frac{E_2-v_{\mathrm{C}}(t)}{R_2}
$$

となる。

コンデンサの初期電荷は零の仮定により，$v_{\mathrm{C}}(t)$ の初期値は 0〔V〕である。$t\rightarrow+\infty$ で $v_{\mathrm{C}}(t)\rightarrow V_{\mathrm{C}}$ とおくと，

$$
v_{\mathrm{C}}(t)=V_{\mathrm{C}}(1-e^{-\text{［(1)］}\times t})
$$

となる。

抵抗 $R_1$ と $R_2$ を流れる電流 $i_1(t)$ と $i_2(t)$ の表式は，$t\rightarrow+\infty$ で $\begin{bmatrix}i_1(t)\\i_2(t)\end{bmatrix}\rightarrow\begin{bmatrix}I_1\\I_2\end{bmatrix}$ とおくと，

$$
\begin{bmatrix}i_1(t)\\i_2(t)\end{bmatrix}=\begin{bmatrix}i_1(0)\\i_2(0)\end{bmatrix}e^{-\text{［(1)］}\times t}+\begin{bmatrix}I_1\\I_2\end{bmatrix}(1-e^{-\text{［(1)］}\times t})
$$

となる。

このとき，$i_1(0)+i_2(0)=$［(2)］，$I_1=-I_2=$［(3)］である。

$E_1>E_2$ の仮定により，ある時刻 $t_0\ (t_0>0)$ を境にして，$0<t<t_0$ では，$i_{\mathrm{C}}(t)>i_1(t)$ であったのが，$t_0<t$ では $i_{\mathrm{C}}(t)<i_1(t)$ に変化する。その変化の瞬間の時刻 $t_0$ では $i_{\mathrm{C}}(t_0)=$［(4)］である。また，時刻 $t_0$ から $t=+\infty$ までのコンデンサの電荷の増加量は［(5)］となる。

![直流電圧源E1がスイッチS1（t=0で閉）と抵抗R1（電流i1(t)）を介して，直流電圧源E2がスイッチS2（t=0で閉）と抵抗R2（電流i2(t)）を介して，コンデンサC（電流iC(t)，電圧vC(t)）に接続された回路](/diagrams/questions/2013/2013-primary-theory-q04-fig01.png)

### 問4の解答群

- (イ) $\dfrac{E_1-E_2}{R_1+R_2}$
- (ロ) $\dfrac{E_1}{R_1}+\dfrac{E_2}{R_2}$
- (ハ) $C\left(\dfrac{E_1-E_2}{2}\right)\dfrac{R_2}{R_1}$
- (ニ) $\dfrac{E_1}{R_1+R_2}$
- (ホ) $\dfrac{CR_2(E_1-E_2)}{R_1+R_2}$
- (ヘ) $\dfrac{E_1}{R_2}$
- (ト) $\dfrac{E_1}{R_1}$
- (チ) $\dfrac{1}{C}\left(\dfrac{1}{R_1+R_2}\right)$
- (リ) $C\left(\dfrac{E_1+E_2}{2}\right)\dfrac{R_1}{R_2}$
- (ヌ) $-\dfrac{E_2}{R_2}$
- (ル) $-\dfrac{E_1}{R_1+R_2}$
- (ヲ) $\dfrac{E_1-E_2}{R_1}$
- (ワ) $-\dfrac{E_2}{R_1}$
- (カ) $\dfrac{1}{C}\left(\dfrac{R_1R_2}{R_1+R_2}\right)$
- (ヨ) $\dfrac{1}{C}\left(\dfrac{1}{R_1}+\dfrac{1}{R_2}\right)$

## 解答

- (1)：(ヨ) $\dfrac{1}{C}\left(\dfrac{1}{R_1}+\dfrac{1}{R_2}\right)$
- (2)：(ロ) $\dfrac{E_1}{R_1}+\dfrac{E_2}{R_2}$
- (3)：(イ) $\dfrac{E_1-E_2}{R_1+R_2}$
- (4)：(ヲ) $\dfrac{E_1-E_2}{R_1}$
- (5)：(ホ) $\dfrac{CR_2(E_1-E_2)}{R_1+R_2}$
