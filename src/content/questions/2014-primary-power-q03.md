---
title: "2014年度 一次試験 電力 問3 長距離送電線と変圧器が直列に接続された送電系統の四端子定数"
year: 2014
examStage: primary
subject: power
questionNumber: 3
topics: [transmission, transformers]
sourceName: "一般財団法人 電気技術者試験センター 平成26年度第二種電気主任技術者一次試験 電力科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20140906_ch_second_q02.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20140906_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2014年度の電験二種一次試験、電力の問3。長距離送電線と変圧器が直列に接続された送電系統の四端子定数に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，図に示す長距離送電線と変圧器が直列に接続された送電系統の四端子定数に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。

長距離送電線の四端子定数は［(1)］モデルから求められる。長距離送電線の［(2)］を $\dot{Z}_{\mathrm{c}}$，［(3)］を $\dot{\gamma}$，送電線路の長さを $l$ とし，変圧器は変圧比を $1:n$，励磁インピーダンスを $\dot{Z}_0$，漏れインピーダンスを $\dot{Z}_1$ とする。また，$\dot{E}_{\mathrm{s}}$ 及び $\dot{I}_{\mathrm{s}}$，$\dot{E}_{\mathrm{m}}$ 及び $\dot{I}_{\mathrm{m}}$，$\dot{E}_{\mathrm{r}}$ 及び $\dot{I}_{\mathrm{r}}$ はそれぞれ端子 s，m，r の相電圧及び電流であり，

$$
\begin{bmatrix}\dot{E}_{\mathrm{s}}\\\dot{I}_{\mathrm{s}}\end{bmatrix}=\begin{bmatrix}\dot{A}_1&\dot{B}_1\\\dot{C}_1&\dot{D}_1\end{bmatrix}\begin{bmatrix}\dot{E}_{\mathrm{m}}\\\dot{I}_{\mathrm{m}}\end{bmatrix},\ \begin{bmatrix}\dot{E}_{\mathrm{m}}\\\dot{I}_{\mathrm{m}}\end{bmatrix}=\begin{bmatrix}\dot{A}_2&\dot{B}_2\\\dot{C}_2&\dot{D}_2\end{bmatrix}\begin{bmatrix}\dot{E}_{\mathrm{r}}\\\dot{I}_{\mathrm{r}}\end{bmatrix},\ \begin{bmatrix}\dot{E}_{\mathrm{s}}\\\dot{I}_{\mathrm{s}}\end{bmatrix}=\begin{bmatrix}\dot{A}&\dot{B}\\\dot{C}&\dot{D}\end{bmatrix}\begin{bmatrix}\dot{E}_{\mathrm{r}}\\\dot{I}_{\mathrm{r}}\end{bmatrix}
$$

である。

長距離送電線の四端子定数のうち $\dot{A}_1$，$\dot{B}_1$ は

$$
\dot{A}_1=\cosh\dot{\gamma}l,\ \dot{B}_1=\text{［(4)］}
$$

となる。次に変圧器の四端子定数のうち $\dot{B}_2$，$\dot{D}_2$ は

$$
\dot{B}_2=\frac{\dot{Z}_1}{n},\ \dot{D}_2=\text{［(5)］}
$$

となる。次に送電系統全体の四端子定数のうち $\dot{C}$ は

$$
\dot{C}=\frac{\sinh\dot{\gamma}l}{n\times\dot{Z}_{\mathrm{c}}}+\frac{n\times\cosh\dot{\gamma}l}{\dot{Z}_0}
$$

となる。

![長距離送電線と変圧器が直列に接続された送電系統。端子sとmの間が特性Zc，γの長距離送電線，端子mとrの間が変圧比1:n，励磁インピーダンスZ0，漏れインピーダンスZ1の変圧器](/diagrams/questions/2014/2014-primary-power-q03-fig01.png)

### 問3の解答群

- (イ) $\dfrac{1}{n}\left(1+\dfrac{\dot{Z}_0}{\dot{Z}_1}\right)$
- (ロ) 分布定数
- (ハ) $-\dot{Z}_{\mathrm{c}}\cosh\dot{\gamma}l$
- (ニ) $n\left(1+\dfrac{\dot{Z}_1}{\dot{Z}_0}\right)$
- (ホ) 線路インピーダンス
- (ヘ) 伝搬定数
- (ト) 特性インピーダンス
- (チ) $\dot{Z}_{\mathrm{c}}\sinh\dot{\gamma}l$
- (リ) $n\left(1+\dfrac{\dot{Z}_0}{\dot{Z}_1}\right)$
- (ヌ) $\dot{Z}_{\mathrm{c}}\cosh\dot{\gamma}l$
- (ル) 伝達インピーダンス
- (ヲ) 位相速度
- (ワ) 伝搬速度
- (カ) 集中定数
- (ヨ) 非線形

## 解答

- (1)：(ロ) 分布定数
- (2)：(ト) 特性インピーダンス
- (3)：(ヘ) 伝搬定数
- (4)：(チ) $\dot{Z}_{\mathrm{c}}\sinh\dot{\gamma}l$
- (5)：(ニ) $n\left(1+\dfrac{\dot{Z}_1}{\dot{Z}_0}\right)$
