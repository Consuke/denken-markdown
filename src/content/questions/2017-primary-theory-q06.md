---
title: "2017年度 一次試験 理論 問6 内部抵抗を持つ電源とRL負荷の過渡現象"
year: 2017
examStage: primary
subject: theory
questionNumber: 6
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成29年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_q01.pdf#page=14"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 14〜15ページ（冊子11〜12ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2017年度の電験二種一次試験、理論の問6。内部抵抗を持つ電源とRL負荷の過渡現象に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，電気回路の過渡現象に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図のように，電圧が $E$ の電圧源と内部抵抗 $r$ との直列接続で表される電源が，スイッチ S を介してインダクタンス $L$ のコイルと抵抗 $R$ からなる負荷に接続されている。ただし，$R>r$ であるとする。最初にスイッチ S は開いており，回路のどこにも電流は流れていなかった。時刻 $t=0$ でスイッチを閉じた。

$t\geqq0$ における電流を $i(t)$ とするとき，コイルの端子電圧 $v_{\mathrm{L}}(t)$ は［(1)］となるので，$i(t)=$［(2)］と計算できる。また，電源，抵抗，コイルの各端子電圧，$v_{\mathrm{S}}(t)$，$v_{\mathrm{R}}(t)$，$v_{\mathrm{L}}(t)$ の時間的変化を表す図はそれぞれ［(3)］，［(4)］，［(5)］である。

![電圧源Eと内部抵抗rの直列接続からなる電源（端子電圧vS(t)）が，スイッチSを介してコイルL（電圧vL(t)）と抵抗R（電圧vR(t)）の直列負荷に接続された回路。電流i(t)](/diagrams/questions/2017/2017-primary-theory-q06-fig01.png)

### 問6の解答群

- (イ) $Li(t)$
- (ロ) $\dfrac{1}{L}\displaystyle\int_0^t i(\tau)\mathrm{d}\tau$
- (ハ) $\dfrac{E(R+r)}{Rr}\left(1-\mathrm{e}^{-\frac{Rr}{L(R+r)}t}\right)$
- (ニ) $\dfrac{E}{R}\left(1-\mathrm{e}^{-\frac{R}{L}t}\right)$
- (ホ) $L\dfrac{\mathrm{d}i(t)}{\mathrm{d}t}$
- (ヘ) $\dfrac{E}{R+r}\left(1-\mathrm{e}^{-\frac{R+r}{L}t}\right)$
- (ト) 下図 ![解答群(ト)のグラフ。t=0でRE/(R+r)から始まり，時間とともに増加してEに近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig02.png)
- (チ) 下図 ![解答群(チ)のグラフ。t=0で0から始まり，時間とともに増加してRE/(R+r)に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig03.png)
- (リ) 下図 ![解答群(リ)のグラフ。時間によらずEで一定の直線](/diagrams/questions/2017/2017-primary-theory-q06-fig04.png)
- (ヌ) 下図 ![解答群(ヌ)のグラフ。t=0でRE/(R+r)から始まり，時間とともに減少して0に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig05.png)
- (ル) 下図 ![解答群(ル)のグラフ。t=0でEから始まり，時間とともに減少してRE/(R+r)に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig06.png)
- (ヲ) 下図 ![解答群(ヲ)のグラフ。t=0で0から始まり，時間とともに増加してEに近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig07.png)
- (ワ) 下図 ![解答群(ワ)のグラフ。t=0で0から始まり，時間とともに増加してrE/(R+r)に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig08.png)
- (カ) 下図 ![解答群(カ)のグラフ。t=0でrE/(R+r)から始まり，時間とともに減少して0に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig09.png)
- (ヨ) 下図 ![解答群(ヨ)のグラフ。t=0でEから始まり，時間とともに減少して0に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig10.png)

## 解答

- (1)：(ホ) $L\dfrac{\mathrm{d}i(t)}{\mathrm{d}t}$
- (2)：(ヘ) $\dfrac{E}{R+r}\left(1-\mathrm{e}^{-\frac{R+r}{L}t}\right)$
- (3)：(ル) 下図 ![解答群(ル)のグラフ。t=0でEから始まり，時間とともに減少してRE/(R+r)に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig06.png)
- (4)：(チ) 下図 ![解答群(チ)のグラフ。t=0で0から始まり，時間とともに増加してRE/(R+r)に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig03.png)
- (5)：(ヨ) 下図 ![解答群(ヨ)のグラフ。t=0でEから始まり，時間とともに減少して0に近づく曲線](/diagrams/questions/2017/2017-primary-theory-q06-fig10.png)
