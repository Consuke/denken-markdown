---
title: "2018年度 一次試験 理論 問3 コンデンサとコイルを含む並列回路の過渡現象"
year: 2018
examStage: primary
subject: theory
questionNumber: 3
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成30年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_q01.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2018年度の電験二種一次試験、理論の問3。コンデンサとコイルを含む並列回路の過渡現象に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，回路の過渡現象に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図に示す，コンデンサ，抵抗，コイル，直流電圧源からなる回路を考える。時刻 $t<0$ でスイッチ S は開いており，各素子の電圧，電流は零とする。

$t=0$ でスイッチ S を閉じると，$t\geqq0$ でコンデンサの電圧は，$v_{\mathrm{C}}(t)=E\times($［(1)］$)=E-v_1(t)$，コイルの電流は $i_2(t)=\dfrac{E}{R}\times($［(2)］$)$ となる。これらより，$t\geqq0$ で直流電圧源 $E$ を流れる電流は，

$$
i(t)=i_1(t)+i_2(t)=\frac{v_1(t)}{R}+i_2(t)=\frac{E}{R}\times\left(\text{［(3)］}\right)
$$

となる。特に $\dfrac{1}{CR}=\dfrac{R}{L}$ のときは［(3)］は一定であり，$t\geqq0$ で，

$$
i_1(t)+i_2(t)=\frac{E}{R}\ \text{(一定値)}\quad\cdots\cdots\text{\textcircled{1}}
$$

が成立する。

次に $\dfrac{1}{CR}=\dfrac{R}{L}$ のときに $i_1(t)=i_2(t)$ となる時刻 $t$ を $T$ ($>0$)で表すと，$i_1(T)=\dfrac{E}{R}\times$［(4)］及び①式より $i_1(T)=i_2(T)=\dfrac{E}{2R}$ であるから，［(4)］ $=\dfrac{1}{2}$ となる。両辺の対数をとると，$T=$［(5)］が求められる。

![直流電圧源EとスイッチS（電流i(t)）に，コンデンサC（電圧vC(t)）と抵抗R（電圧v1(t)）の直列回路（電流i1(t)）と，コイルLと抵抗R（電圧v2(t)）の直列回路（電流i2(t)）が並列に接続された回路](/diagrams/questions/2018/2018-primary-theory-q03-fig01.png)

### 問3の解答群

- (イ) $1-\mathrm{e}^{-\frac{1}{CR}t}$
- (ロ) $1+\mathrm{e}^{-\frac{1}{CR}t}$
- (ハ) $2-\mathrm{e}^{-\left(\frac{1}{CR}-\frac{R}{L}\right)t}$
- (ニ) $\mathrm{e}^{-\frac{1}{CR}T}$
- (ホ) $2-\mathrm{e}^{\left(\frac{1}{CR}-\frac{R}{L}\right)t}$
- (ヘ) $1+\mathrm{e}^{-\frac{R}{L}t}$
- (ト) $\mathrm{e}^{-\frac{1}{2CR}T}$
- (チ) $\mathrm{e}^{-\frac{R}{L}t}-2$
- (リ) $\ln CR$
- (ヌ) $1-\mathrm{e}^{-\frac{R}{L}t}$
- (ル) $1+\mathrm{e}^{-\frac{1}{CR}t}-\mathrm{e}^{-\frac{R}{L}t}$
- (ヲ) $CR\ln2$
- (ワ) $\mathrm{e}^{-\frac{1}{CR}t}-2$
- (カ) $2\ln CR$
- (ヨ) $\mathrm{e}^{-\frac{2}{CR}T}$

## 解答

- (1)：(イ) $1-\mathrm{e}^{-\frac{1}{CR}t}$
- (2)：(ヌ) $1-\mathrm{e}^{-\frac{R}{L}t}$
- (3)：(ル) $1+\mathrm{e}^{-\frac{1}{CR}t}-\mathrm{e}^{-\frac{R}{L}t}$
- (4)：(ニ) $\mathrm{e}^{-\frac{1}{CR}T}$
- (5)：(ヲ) $CR\ln2$
