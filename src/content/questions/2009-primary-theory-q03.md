---
title: "2009年度 一次試験 理論 問3 RC並列回路の電流と平均電力"
year: 2009
examStage: primary
subject: theory
questionNumber: 3
topics: [ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 平成21年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20090905_ch_second_q01.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20090905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2009年度の電験二種一次試験、理論の問3。RC並列回路の電流と平均電力に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，回路の電力に関する記述である。文中の［　　］に当てはまる式又は数値を解答群の中から選び，その記号をマークシートに記入しなさい。

図に示す回路において，抵抗 $R$ に流れる電流と回路で消費する平均電力を次のようにして求める。

まず，端子 a－b から右をみた回路の複素アドミタンス $\dot{Y}$ は［(1)］となる。次に，電流源の実効値を $I$ とし，$\dot{I}=I\angle0$ を基準とすれば端子 a－b 間の複素電圧 $\dot{V}$ は［(2)］となる。したがって，抵抗 $R$ に流れる複素電流 $\dot{I}_R$ は［(3)］となる。

以上の結果をもとに，電流源の最大値 $I_m=10\sqrt{2}$〔A〕，角周波数 $\omega=100$〔rad/s〕，抵抗 $R=100$〔Ω〕，静電容量 $C=10^{-4}$〔F〕の場合，抵抗 $R$ の瞬時電流は，$i_R(t)=$［(4)］〔A〕となる。一方，回路の消費電力は［(5)］〔W〕となる。

![電流源Imcosωtに，端子a，bを介して抵抗R（電流iR(t)）とコンデンサCが並列に接続された回路](/diagrams/questions/2009/2009-primary-theory-q03-fig01.png)

### 問3の解答群

- (イ) $\dfrac{1+\mathrm{j}\omega CR}{\mathrm{j}\omega C}$
- (ロ) $\dfrac{\mathrm{j}\omega CI}{1+\mathrm{j}\omega CR}$
- (ハ) $\dfrac{I}{1+\mathrm{j}\omega CR}$
- (ニ) $10\cos(100t)$
- (ホ) 5 000
- (ヘ) $R+\mathrm{j}\omega C$
- (ト) $\dfrac{I}{R+\mathrm{j}\omega C}$
- (チ) $\dfrac{1+\mathrm{j}\omega CR}{R}$
- (リ) $\dfrac{\mathrm{j} I}{1+\mathrm{j}\omega CR}$
- (ヌ) $10\cos\left(100t+\dfrac{\pi}{4}\right)$
- (ル) $\dfrac{RI}{1+\mathrm{j}\omega CR}$
- (ヲ) $\dfrac{RI}{R+\mathrm{j}\omega CR}$
- (ワ) $10\cos\left(100t-\dfrac{\pi}{4}\right)$
- (カ) 4 000
- (ヨ) 3 000

## 解答

- (1)：(チ) $\dfrac{1+\mathrm{j}\omega CR}{R}$
- (2)：(ル) $\dfrac{RI}{1+\mathrm{j}\omega CR}$
- (3)：(ハ) $\dfrac{I}{1+\mathrm{j}\omega CR}$
- (4)：(ワ) $10\cos\left(100t-\dfrac{\pi}{4}\right)$
- (5)：(ホ) 5 000
