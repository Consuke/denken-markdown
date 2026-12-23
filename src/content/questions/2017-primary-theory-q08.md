---
title: "2017年度 一次試験 理論 問8 演算増幅器を用いた回路の電圧利得"
year: 2017
examStage: primary
subject: theory
questionNumber: 8
topics: [electronics]
sourceName: "一般財団法人 電気技術者試験センター 平成29年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_q01.pdf#page=18"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 18〜19ページ（冊子15〜16ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2017年度の電験二種一次試験、理論の問8。演算増幅器を用いた回路の電圧利得に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題であり，問7又は問8のどちらかを選んで解答すること。両方解答すると採点されません。

次の文章は，演算増幅器を用いた回路に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。ただし，演算増幅器は理想的であるとする。

負帰還がかけられた演算増幅器の入力端子間の電位差は零となるため，A 点の電位は零となる。いま，回路に正の入力電圧 $V_{\mathrm{in}}$ が入力されるとすると，$R_1$ を流れる電流 $I_{\mathrm{R1}}$ は［(1)］となる。この電流は全て $R_2$ を流れるため，B 点の電位は［(2)］となる。このとき，$R_3$ には接地された端子から B 点に向かって［(3)］で表される電流 $I_{\mathrm{R3}}$ が流れる。$R_4$ を流れる電流は $I_{\mathrm{R1}}$ と $I_{\mathrm{R3}}$ の和になるため，$R_4$ の両端に現れる電圧の大きさは［(4)］となる。出力端子の電圧 $V_{\mathrm{out}}$ は B 点の電位から［(4)］だけ低い電位となるため，この回路の電圧利得 $\dfrac{V_{\mathrm{out}}}{V_{\mathrm{in}}}$ は［(5)］となる。

![演算増幅器の回路。入力電圧Vinが抵抗R1（電流IR1）を経てA点（反転入力端子）に接続され，A点とB点の間にR2，B点と出力端子の間にR4，B点と接地の間にR3（電流IR3はB点に向かう向き）が接続される。非反転入力端子は接地され，出力電圧がVout](/diagrams/questions/2017/2017-primary-theory-q08-fig01.png)

### 問8の解答群

- (イ) $-\dfrac{1}{R_1}\left[R_2-R_4\left(1+\dfrac{R_2}{R_3}\right)\right]$
- (ロ) $\dfrac{R_2}{R_1R_3}V_{\mathrm{in}}$
- (ハ) $-\dfrac{R_2}{R_1}V_{\mathrm{in}}$
- (ニ) $\dfrac{V_{\mathrm{out}}-V_{\mathrm{in}}}{R_1+R_2+R_4}$
- (ホ) $\dfrac{R_4}{R_1}\left(\dfrac{R_2}{R_3}+1\right)V_{\mathrm{in}}$
- (ヘ) $-\dfrac{1}{R_1}\left[R_2+R_4\left(1+\dfrac{R_2}{R_3}\right)\right]$
- (ト) $-\dfrac{R_2}{R_3}V_{\mathrm{in}}$
- (チ) $\dfrac{V_{\mathrm{in}}}{R_1+R_2+R_3}$
- (リ) $\dfrac{R_1}{R_2}+R_4\left(\dfrac{1}{R_3}+\dfrac{1}{R_1}\right)$
- (ヌ) $\dfrac{V_{\mathrm{in}}}{R_3}$
- (ル) $R_4\left(\dfrac{1}{R_3}+\dfrac{1}{R_1}\right)V_{\mathrm{in}}$
- (ヲ) $\dfrac{R_1}{R_2R_3}V_{\mathrm{in}}$
- (ワ) $\dfrac{R_1}{R_2}V_{\mathrm{in}}$
- (カ) $\dfrac{V_{\mathrm{in}}}{R_1}$
- (ヨ) $R_4\left(\dfrac{1}{R_1}+\dfrac{R_1}{R_2R_3}\right)V_{\mathrm{in}}$

## 解答

- (1)：(カ) $\dfrac{V_{\mathrm{in}}}{R_1}$
- (2)：(ハ) $-\dfrac{R_2}{R_1}V_{\mathrm{in}}$
- (3)：(ロ) $\dfrac{R_2}{R_1R_3}V_{\mathrm{in}}$
- (4)：(ホ) $\dfrac{R_4}{R_1}\left(\dfrac{R_2}{R_3}+1\right)V_{\mathrm{in}}$
- (5)：(ヘ) $-\dfrac{1}{R_1}\left[R_2+R_4\left(1+\dfrac{R_2}{R_3}\right)\right]$
