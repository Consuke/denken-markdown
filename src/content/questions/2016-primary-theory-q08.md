---
title: "2016年度 一次試験 理論 問8 交流ブリッジによる周波数の測定"
year: 2016
examStage: primary
subject: theory
questionNumber: 8
topics: [measurement, ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 平成28年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_q01.pdf#page=18"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 18〜19ページ（冊子15〜16ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2016年度の電験二種一次試験、理論の問8。交流ブリッジによる周波数の測定に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題であり，問7又は問8のどちらかを選んで解答すること。両方解答すると採点されません。

次の文章は，周波数の測定に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図に示す交流ブリッジ回路において，交流電源の電圧を $\dot{V}$，その角周波数を $\omega$ ($\omega=2\pi f$，$f$ は周波数)，$R_1$～$R_4$ を抵抗，$C_1$ 及び $C_2$ を静電容量，D を検出器とする。

いま，検出器の指示が零となりブリッジが平衡したとすると，以下の関係が成立する。

$$
R_3\left(\frac{R_1}{\text{［(1)］}}\right)=R_4\left(\frac{1+\mathrm{j}\omega C_2R_2}{\mathrm{j}\omega C_2}\right)\quad\cdots\cdots\text{\textcircled{1}}
$$

①式の虚数部より $C_1=$［(2)］ $C_2$ となる。また，実数部より［(3)］ $=1$ となるから，交流電源の周波数 $f$ は，$f=\dfrac{1}{2\pi\sqrt{\text{［(4)］}}}$ で表される。

このような交流ブリッジは一般に［(5)］ブリッジと呼ばれ，ブリッジの平衡条件に周波数が関係するため，周波数の測定に利用することができる。

![交流ブリッジ回路。R1とC1の並列回路，R2とC2の直列回路，R3，R4を四辺とし，検出器Dと交流電源V̇が接続される](/diagrams/questions/2016/2016-primary-theory-q08-fig01.png)

### 問8の解答群

- (イ) $1-\mathrm{j}\omega C_1R_1$
- (ロ) ケルビンダブル
- (ハ) $1+\mathrm{j}\omega C_1R_1$
- (ニ) $C_1C_2R_1R_2$
- (ホ) $C_1C_2R_1R_4$
- (ヘ) $\omega^2C_1C_2R_1R_4$
- (ト) ホイートストン
- (チ) $\dfrac{R_1R_3}{R_4}$
- (リ) $\mathrm{j}\omega C_1$
- (ヌ) ウィーン
- (ル) $C_1C_2R_2R_4$
- (ヲ) $\dfrac{R_1R_3-R_2R_4}{R_1R_4}$
- (ワ) $\dfrac{R_2R_4-R_1R_3}{R_2R_3}$
- (カ) $\omega^2C_1C_2R_2R_4$
- (ヨ) $\omega^2C_1C_2R_1R_2$

## 解答

- (1)：(ハ) $1+\mathrm{j}\omega C_1R_1$
- (2)：(ヲ) $\dfrac{R_1R_3-R_2R_4}{R_1R_4}$
- (3)：(ヨ) $\omega^2C_1C_2R_1R_2$
- (4)：(ニ) $C_1C_2R_1R_2$
- (5)：(ヌ) ウィーン
