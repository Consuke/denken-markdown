---
title: "2014年度 一次試験 理論 問8 演算増幅器を用いた発振回路"
year: 2014
examStage: primary
subject: theory
questionNumber: 8
topics: [electronics]
sourceName: "一般財団法人 電気技術者試験センター 平成26年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20140906_ch_second_q01.pdf#page=18"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20140906_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 18〜19ページ（冊子15〜16ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2014年度の電験二種一次試験、理論の問8。演算増幅器を用いた発振回路に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題であり，問7又は問8のどちらかを選んで解答すること。なお，両方解答すると採点されません。

次の文章は，図 1 に示す発振回路に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。ただし，演算増幅器には正の値の直流電圧源 $V_{\mathrm{DD}}$ と負の値の直流電圧源 $-V_{\mathrm{SS}}$ が接続されており，演算増幅器の特性は図 2 に示すとおり，$V_1-V_2$ が正のとき演算増幅器の出力電圧 $V_{\mathrm{out}}$ は $V_{\mathrm{DD}}$ に等しく，$V_1-V_2$ が負のとき $-V_{\mathrm{SS}}$ に等しいとする。

図 1 の回路において，初期状態として $V_{\mathrm{out}}$ が $V_{\mathrm{DD}}$ に等しく，$V_2$ が 0 V である場合を考える。このとき，抵抗 $R$ を介してコンデンサ $C$ が充電され，$V_2$ が増加する。$V_2$ が［(1)］を超えると，$V_{\mathrm{out}}$ は［(2)］となる。このため，今度は抵抗 $R$ を介してコンデンサ $C$ が放電され，$V_2$ が減少する。やがて $V_2$ が［(3)］を下回ると，$V_{\mathrm{out}}$ が［(4)］に等しくなる。この動作が繰り返され，図 1 の回路は発振する。図 1 の回路が安定して発振している状態における $V_2$ の時間的変化を表す図は［(5)］である。

![図1 演算増幅器を用いた発振回路。出力Voutから抵抗RbとRaで非反転入力V1に正帰還し，抵抗RとコンデンサCで反転入力V2に接続する。図2 演算増幅器の入出力特性。V1−V2が正のときVoutはVDD，負のとき−VSS](/diagrams/questions/2014/2014-primary-theory-q08-fig01.png)

### 問8の解答群

- (イ) $-2V_{\mathrm{SS}}$
- (ロ) $\dfrac{-R_{\mathrm{a}}}{R_{\mathrm{a}}+R_{\mathrm{b}}}V_{\mathrm{SS}}$
- (ハ) $\dfrac{-R_{\mathrm{a}}}{R_{\mathrm{a}}+R_{\mathrm{b}}}(V_{\mathrm{DD}}+V_{\mathrm{SS}})$
- (ニ) $V_{\mathrm{DD}}$
- (ホ) $-V_{\mathrm{SS}}$
- (ヘ) $-V_{\mathrm{DD}}$
- (ト) $\dfrac{R_{\mathrm{b}}}{R_{\mathrm{a}}+R_{\mathrm{b}}}(V_{\mathrm{DD}}-V_{\mathrm{SS}})$
- (チ) $\dfrac{-R_{\mathrm{b}}}{R_{\mathrm{a}}+R_{\mathrm{b}}}V_{\mathrm{SS}}$
- (リ) $2V_{\mathrm{DD}}$
- (ヌ) $\dfrac{R_{\mathrm{b}}}{R_{\mathrm{a}}+R_{\mathrm{b}}}V_{\mathrm{DD}}$
- (ル) $\dfrac{R_{\mathrm{a}}}{R_{\mathrm{a}}+R_{\mathrm{b}}}V_{\mathrm{DD}}$
- (ヲ) $V_{\mathrm{SS}}$
- (ワ) 下図 ![解答群(ワ)のグラフ。V2の時間変化が，負から正へ直線的に増加して急に負へ戻ることを繰り返すのこぎり波](/diagrams/questions/2014/2014-primary-theory-q08-fig02.png)
- (カ) 下図 ![解答群(カ)のグラフ。V2の時間変化が，正と負の一定値を交互に繰り返す方形波](/diagrams/questions/2014/2014-primary-theory-q08-fig03.png)
- (ヨ) 下図 ![解答群(ヨ)のグラフ。V2の時間変化が，指数関数的な曲線で正の最大値まで上昇し負の最小値まで下降することを繰り返す波形](/diagrams/questions/2014/2014-primary-theory-q08-fig04.png)

## 解答

- (1)：(ル) $\dfrac{R_{\mathrm{a}}}{R_{\mathrm{a}}+R_{\mathrm{b}}}V_{\mathrm{DD}}$
- (2)：(ホ) $-V_{\mathrm{SS}}$
- (3)：(ロ) $\dfrac{-R_{\mathrm{a}}}{R_{\mathrm{a}}+R_{\mathrm{b}}}V_{\mathrm{SS}}$
- (4)：(ニ) $V_{\mathrm{DD}}$
- (5)：(ヨ) 下図 ![解答群(ヨ)のグラフ。V2の時間変化が，指数関数的な曲線で正の最大値まで上昇し負の最小値まで下降することを繰り返す波形](/diagrams/questions/2014/2014-primary-theory-q08-fig04.png)
