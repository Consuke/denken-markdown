---
title: "2015年度 一次試験 理論 問3 片側矩形波電流源とRL回路の過渡現象"
year: 2015
examStage: primary
subject: theory
questionNumber: 3
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成27年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_q01.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2015年度の電験二種一次試験、理論の問3。片側矩形波電流源とRL回路の過渡現象に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，回路の過渡現象に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。

図 1 のように，片側矩形波電流を供給する電流源 $i_{\mathrm{s}}(t)$ と並列内部抵抗 $R$ で表される電源に，インダクタンス $L$ のコイルとスイッチ S を接続し，$t=0$ でスイッチ S を閉じた。スイッチを閉じる前のコイルの磁束は零とする。電流源 $i_{\mathrm{s}}(t)$ の波形は図 2 のように $t>T$ で周期的であり，$0<I<I_0$ である。

$0<t<T$ でコイルの電流 $i(t)$ が満たす微分方程式は，

$$
L\frac{\mathrm{d}}{\mathrm{d}t}i(t)=\text{［(1)］}
$$

である。よって次式が得られる。

$$
i(T)=I_0\times\text{［(2)］}\quad\cdots\cdots\text{\textcircled{1}}
$$

次に $T<t<2T$ では，$i_{\mathrm{s}}(t)=0$ であることから，

$$
i(2T)=i(T)\times\text{［(3)］}\quad\cdots\cdots\text{\textcircled{2}}
$$

同様に，電流源 $i_{\mathrm{s}}(t)$ の波形に注意すれば，

$$
i(3T)=i(2T)\times\text{［(3)］}+I\times\text{［(2)］}\quad\cdots\cdots\text{\textcircled{3}}
$$

$$
i(4T)=i(3T)\times\text{［(3)］}\quad\cdots\cdots\text{\textcircled{4}}
$$

が得られる。

$i(T)+i(2T)=I$ が成立するとき，②式と③式の左辺の和を，各式の右辺の和で表すと

$$
i(2T)+i(3T)=[i(T)+i(2T)]\times\text{［(3)］}+I\times\text{［(2)］}=\text{［(4)］}
$$

となる。この結果を利用すると，③式と④式の左辺の和に対しても

$$
i(3T)+i(4T)=\text{［(4)］}
$$

が成立する。このときコイルの電流 $i(t)$ は，$i_{\mathrm{s}}(t)$ と同じように $t>T$ で周期 $2T$ の電流となる。$i(T)+i(2T)=I$ が成立するのは，①式と②式より，$I$ と $I_0$ の関係が［(5)］のときである。

![図1 電流源is(t)と並列内部抵抗Rからなる電源に，スイッチSを介してインダクタンスLのコイル（電流i(t)）が接続された回路](/diagrams/questions/2015/2015-primary-theory-q03-fig01.png)

図 1

![図2 電流源is(t)の波形。0からTまでI0，以降は2T〜3T，4T〜5T，6T〜7T，8T〜9TでI，その他の期間で0の矩形波](/diagrams/questions/2015/2015-primary-theory-q03-fig02.png)

図 2

### 問3の解答群

- (イ) $R[i(t)-I_0]$
- (ロ) $\left(\mathrm{e}^{-\frac{R}{L}T}-1\right)$
- (ハ) $\left(1-\mathrm{e}^{-\frac{L}{R}T}\right)$
- (ニ) $I=I_0\left(1-\mathrm{e}^{-\frac{R}{L}T}\right)$
- (ホ) $I=I_0\mathrm{e}^{-\frac{R}{L}T}$
- (ヘ) $R[I_0-i(t)]$
- (ト) $I\mathrm{e}^{-\frac{R}{L}T}$
- (チ) $I=I_0\left(1-\mathrm{e}^{-\frac{2R}{L}T}\right)$
- (リ) $\mathrm{e}^{-\frac{2R}{L}T}$
- (ヌ) $R[I_0+i(t)]$
- (ル) $\mathrm{e}^{-\frac{L}{R}T}$
- (ヲ) $\mathrm{e}^{-\frac{R}{L}T}$
- (ワ) $I\mathrm{e}^{-\frac{2R}{L}T}$
- (カ) $I$
- (ヨ) $\left(1-\mathrm{e}^{-\frac{R}{L}T}\right)$

## 解答

- (1)：(ヘ) $R[I_0-i(t)]$
- (2)：(ヨ) $\left(1-\mathrm{e}^{-\frac{R}{L}T}\right)$
- (3)：(ヲ) $\mathrm{e}^{-\frac{R}{L}T}$
- (4)：(カ) $I$
- (5)：(チ) $I=I_0\left(1-\mathrm{e}^{-\frac{2R}{L}T}\right)$
