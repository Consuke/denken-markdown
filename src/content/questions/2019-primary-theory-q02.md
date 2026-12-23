---
title: "2019年度 一次試験 理論 問2 直流と交流が混在する回路の電流と電圧"
year: 2019
examStage: primary
subject: theory
questionNumber: 2
topics: [ac-circuits, dc-circuits]
sourceName: "一般財団法人 電気技術者試験センター 令和元年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_q01.pdf#page=6"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 6〜7ページ（冊子3〜4ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2019年度の電験二種一次試験、理論の問2。直流と交流が混在する回路の電流と電圧に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，直流と交流が混在する回路の電流と電圧に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図のように，直流と角周波数 $\omega$ の正弦波交流からなる理想電圧源 $e_{\mathrm{s}}(t)=E+\sqrt{2}E\cos\omega t$ と理想電流源 $i_{\mathrm{s}}(t)=I+\sqrt{2}I\cos\omega t$ が接続された回路を考える。定常状態での図の電流 $i(t)=I_0+i_1(t)$ と電圧 $v(t)=V_0+v_2(t)$ を求めたい。ただし，$I_0$ と $V_0$ は直流成分を，$i_1(t)$ と $v_2(t)$ は交流成分を表し，$E>0$，$I>0$ とする。

回路の直流解析を行うと，重ねの理により $I_0=$［(1)］，$V_0=$［(2)］となる。

次に実効値を用いて，$e_{\mathrm{s}}(t)$，$i_{\mathrm{s}}(t)$ の交流成分の複素表示及び $i_1(t)$，$v_2(t)$ の複素表示を，それぞれ $\dot{E}$，$\dot{I}$ 及び $\dot{I}_1$，$\dot{V}_2$ とすると，回路の交流解析の結果は，

$$
\begin{bmatrix}\dot{E}\\ \dot{I}\end{bmatrix}=\begin{bmatrix}\text{［(3)］}&1\\ -1&\text{［(4)］}\end{bmatrix}\begin{bmatrix}\dot{I}_1\\ \dot{V}_2\end{bmatrix}\quad\cdots\cdots\text{\textcircled{1}}
$$

となる。この表現は 2 端子対回路の H パラメータ表現に他ならない。ここで，$\dot{E}=R\dot{I}$，$R=\omega L$，$\dfrac{1}{R}=\omega C$ と仮定し，①式を解くと，

$$
\begin{bmatrix}\dot{I}_1\\ \dot{V}_2\end{bmatrix}=\frac{1}{(1+\mathrm{j})^2+1}\begin{bmatrix}\text{［(4)］}&-1\\ 1&\text{［(3)］}\end{bmatrix}\begin{bmatrix}\dot{E}\\ \dot{I}\end{bmatrix}=\frac{1}{1+\mathrm{j}2}\begin{bmatrix}\mathrm{j}\dot{I}\\ (2+\mathrm{j})\dot{E}\end{bmatrix}\quad\cdots\cdots\text{\textcircled{2}}
$$

を得る。②式の結果を利用すると，交流電圧 $v_2(t)$ は $v_2(t)=$［(5)］となる。

![直流と交流が混在する回路。電圧源es(t)=E+√2E cosωtから抵抗RとインダクタLを電流i(t)=I0+i1(t)が流れ，キャパシタC（電圧v(t)=V0+v2(t)），抵抗R，電流源is(t)=I+√2I cosωtの並列部分に接続される](/diagrams/questions/2019/2019-primary-theory-q02-fig01.png)

### 問2の解答群

- (イ) $\sqrt{2}E\cos\left(\omega t-\tan^{-1}\dfrac{3}{4}\right)$
- (ロ) $\dfrac{1}{R}+\mathrm{j}\omega C$
- (ハ) $E\cos\left(\omega t-\tan^{-1}\dfrac{4}{3}\right)$
- (ニ) $\dfrac{E}{2}-\dfrac{RI}{2}$
- (ホ) $\dfrac{E}{2R}+\dfrac{I}{2}$
- (ヘ) $\mathrm{j}\omega L+\dfrac{1}{\mathrm{j}\omega C}$
- (ト) $\dfrac{RI}{2}$
- (チ) $\dfrac{R}{1+\mathrm{j}\omega CL}$
- (リ) $R+\mathrm{j}\omega L$
- (ヌ) $\mathrm{j}\omega C+\dfrac{1}{\mathrm{j}\omega L}$
- (ル) $\dfrac{E}{2}+\dfrac{RI}{2}$
- (ヲ) $\sqrt{2}E\cos\left(\omega t+\tan^{-1}\dfrac{4}{3}\right)$
- (ワ) $\dfrac{E}{2R}-\dfrac{I}{2}$
- (カ) $\dfrac{E}{2R}$
- (ヨ) $\dfrac{1}{R+\mathrm{j}\omega L}$

## 解答

- (1)：(ワ) $\dfrac{E}{2R}-\dfrac{I}{2}$
- (2)：(ル) $\dfrac{E}{2}+\dfrac{RI}{2}$
- (3)：(リ) $R+\mathrm{j}\omega L$
- (4)：(ロ) $\dfrac{1}{R}+\mathrm{j}\omega C$
- (5)：(イ) $\sqrt{2}E\cos\left(\omega t-\tan^{-1}\dfrac{3}{4}\right)$
