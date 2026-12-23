---
title: "2019年度 一次試験 機械 問1 三相誘導電動機と単相誘導電動機の磁束密度分布"
year: 2019
examStage: primary
subject: machine
questionNumber: 1
topics: [induction-machines]
sourceName: "一般財団法人 電気技術者試験センター 令和元年度第二種電気主任技術者一次試験 機械科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_q03.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2019年度の電験二種一次試験、機械の問1。三相誘導電動機と単相誘導電動機の磁束密度分布に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，誘導電動機に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

三相誘導電動機の一次巻線に三相交流電源を接続すると回転磁界が発生する。回転磁界と回転子の回転速度に差があると，回転子の二次巻線に［(1)］が流れ，回転磁界との間でトルクが生じる。このとき，発生するトルクは，回転磁界と回転子の回転速度の差を［(2)］方向に働く。

二極機のギャップに生じる磁束密度分布を正弦波状と仮定し，回転角速度を $\omega$ とすると，任意の位置 $\theta$ で観測される磁束密度は，

$$
B(\theta,t)=B_{\mathrm{m}}\cos(\theta-\omega t)\quad\cdots\cdots\text{\textcircled{1}}
$$

と表すことができる。ただし，$B_{\mathrm{m}}$ は最大磁束密度である。①式は，$\theta=$［(3)］の位置に最大磁束密度 $B_{\mathrm{m}}$ が現れることを示している。

一方，二極の純単相誘導電動機の磁束密度分布は，

$$
B'(\theta,t)=B'_{\mathrm{m}}\cos(\theta)\cos(\omega t)\quad\cdots\cdots\text{\textcircled{2}}
$$

と表せる。この場合，$\theta=$［(4)］の位置で最大値となる正弦波状 $\cos(\theta)$ の磁束密度分布となり，その大きさは $\cos(\omega t)$ で変化する。このような磁束は，回転磁界に対して，交番磁界と呼ばれる。②式を書き換えると，磁束密度分布は，

$$
B'(\theta,t)=\frac{B'_{\mathrm{m}}}{2}\cos(\theta-\omega t)+\text{［(5)］}\quad\cdots\cdots\text{\textcircled{3}}
$$

と二つの成分の和で表すことができる。③式の第 1 項は①式と同じ方向に回転する回転磁界であり，第 2 項はそれとは逆方向に回転する回転磁界である。

### 問1の解答群

- (イ) 減少させる
- (ロ) 維持する
- (ハ) $0$
- (ニ) $\dfrac{B'_{\mathrm{m}}}{2}\cos(\theta+\omega t)$
- (ホ) $\dfrac{B'_{\mathrm{m}}}{2}\sin(\theta+\omega t)$
- (ヘ) $\dfrac{2\pi}{3}$
- (ト) 漏れ電流
- (チ) $\dfrac{\pi}{2}$
- (リ) $-\omega t$
- (ヌ) $\omega t$
- (ル) $2\omega t$
- (ヲ) 励磁電流
- (ワ) 誘導電流
- (カ) 増加させる
- (ヨ) $\left[-\dfrac{B'_{\mathrm{m}}}{2}\cos(\theta+\omega t)\right]$

## 解答

- (1)：(ワ) 誘導電流
- (2)：(イ) 減少させる
- (3)：(ヌ) $\omega t$
- (4)：(ハ) $0$
- (5)：(ニ) $\dfrac{B'_{\mathrm{m}}}{2}\cos(\theta+\omega t)$
