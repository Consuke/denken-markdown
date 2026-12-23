---
title: "2016年度 一次試験 理論 問6 RC・RL並列回路の電圧と位相関係"
year: 2016
examStage: primary
subject: theory
questionNumber: 6
topics: [ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 平成28年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_q01.pdf#page=14"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 14〜15ページ（冊子11〜12ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2016年度の電験二種一次試験、理論の問6。RC・RL並列回路の電圧と位相関係に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，交流回路に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図の回路において交流電圧源 $\dot{E}$ の角周波数は $\omega$ とする。それぞれの素子の両端の電圧と，素子に流れる電流を求めたい。

抵抗 $r$ に流れる電流 $\dot{I}$ は，

$$
\dot{I}=\text{［(1)］}
$$

インダクタンス $L$ のコイルの両端の電圧 $\dot{V}_{\mathrm{L}}$ は，

$$
\dot{V}_{\mathrm{L}}=\text{［(2)］}
$$

静電容量 $C$ のコンデンサの両端の電圧 $\dot{V}_{\mathrm{C}}$ は，

$$
\dot{V}_{\mathrm{C}}=\text{［(3)］}
$$

となる。

各素子の値が［(4)］の関係にあるとき，$\omega$ の値に関係なく $\dot{V}_{\mathrm{C}}=\dot{V}_{\mathrm{r}}$ となる。このとき，$\dot{V}_{\mathrm{C}}$ の位相は $\dot{V}_{\mathrm{L}}$ に対して，［(5)］。

![交流電圧源Ėに，抵抗RとコンデンサC（電圧V̇C）の直列回路と，抵抗r（電圧V̇r）とコイルL（電圧V̇L）の直列回路（電流İ）が並列に接続された回路](/diagrams/questions/2016/2016-primary-theory-q06-fig01.png)

### 問6の解答群

- (イ) $\dfrac{\mathrm{j}\omega L}{r+\mathrm{j}\omega L}\dot{E}$
- (ロ) $\dfrac{1}{\mathrm{j}\omega L}\dot{E}$
- (ハ) $Rr=\sqrt{LC}$
- (ニ) $\dfrac{\mathrm{j}\omega L}{r}\dot{E}$
- (ホ) $\dfrac{R}{1+\mathrm{j}\omega CR}\dot{E}$
- (ヘ) $\dfrac{\mathrm{j}\omega CR}{1+\mathrm{j}\omega CR}\dot{E}$
- (ト) $\dfrac{1}{r+\mathrm{j}\omega L}\dot{E}$
- (チ) $\dfrac{1}{1+\mathrm{j}\omega CR}\dot{E}$
- (リ) $\dfrac{r}{r+\mathrm{j}\omega L}\dot{E}$
- (ヌ) $Rr=\dfrac{C}{L}$
- (ル) $\dfrac{1}{r}\dot{E}$
- (ヲ) $Rr=\dfrac{L}{C}$
- (ワ) 同相である
- (カ) 90° 遅れている
- (ヨ) 90° 進んでいる

## 解答

- (1)：(ト) $\dfrac{1}{r+\mathrm{j}\omega L}\dot{E}$
- (2)：(イ) $\dfrac{\mathrm{j}\omega L}{r+\mathrm{j}\omega L}\dot{E}$
- (3)：(チ) $\dfrac{1}{1+\mathrm{j}\omega CR}\dot{E}$
- (4)：(ヲ) $Rr=\dfrac{L}{C}$
- (5)：(カ) 90° 遅れている
