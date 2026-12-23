---
title: "2012年度 一次試験 理論 問7 オシロスコープのプローブの等価回路"
year: 2012
examStage: primary
subject: theory
questionNumber: 7
topics: [measurement]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20120908_ch_second_q01.pdf#page=16"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20120908_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 16〜17ページ（冊子13〜14ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種一次試験、理論の問7。オシロスコープのプローブの等価回路に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，オシロスコープのプローブの等価回路に関する記述である。文中の［　］に当てはまるものを解答群の中から選びなさい。

図において，$\dot{V}_1$ はプローブ先端の被測定電圧，$\dot{V}_2$ はオシロスコープの入力電圧，$C_1$ 及び $R_1$ はプローブの静電容量及び抵抗，$C_2$ 及び $R_2$ はオシロスコープの入力静電容量及び抵抗，$C_3$ はプローブ補正用の可変静電容量であるとする。ただし，被測定電圧の角周波数は $\omega\ (=2\pi f$，$f$ は周波数)であり，ケーブルの静電容量は無視できるものとする。

いま，簡単のために静電容量 $C_1$，$C_2$ 及び $C_3$ を無視し，$R_2$ を 1〔MΩ〕，プローブの減衰率 $\dfrac{\dot{V}_2}{\dot{V}_1}$ を $\dfrac{1}{10}$ とすれば，$R_1$ は［(1)］〔MΩ〕となる。

次に，$C_1$，$C_2$ 及び $C_3$ を考慮すれば，オシロスコープの入力電圧 $\dot{V}_2$ は［(2)］ $\times\dot{V}_1$ で表される。したがって，$(C_2+C_3)R_2=$［(3)］となるように $C_3$ を調整すれば，［(2)］の $\omega$ の項は消滅し，$\dot{V}_2$ は［(4)］ $\times\dot{V}_1$ となる。この場合において，$R_2$ を 1〔MΩ〕，$C_1$ を 10〔pF〕，$C_2$ を 20〔pF〕，プローブの減衰率 $\dfrac{\dot{V}_2}{\dot{V}_1}$ を $\dfrac{1}{10}$ とすれば，$C_3$ は［(5)］〔pF〕となる。

![オシロスコープのプローブの等価回路。被測定電圧V1がプローブのR1とC1の並列回路とケーブルを経て，可変静電容量C3と，オシロスコープのC2，R2の並列回路（電圧V2）に接続される](/diagrams/questions/2012/2012-primary-theory-q07-fig01.png)

### 問7の解答群

- (イ) $\dfrac{R_2}{R_1+R_2}$
- (ロ) $10C_1R_1$
- (ハ) $\dfrac{R_2}{R_2+R_1\left[\dfrac{1+\mathrm{j}\omega C_1R_1}{1+\mathrm{j}\omega(C_2+C_3)R_2}\right]}$
- (ニ) 9
- (ホ) $\dfrac{R_2}{R_1}$
- (ヘ) $\dfrac{R_1}{R_2+R_1\left[\dfrac{1+\mathrm{j}\omega C_1R_1}{1+\mathrm{j}\omega(C_2+C_3)R_2}\right]}$
- (ト) 19
- (チ) 170
- (リ) 80
- (ヌ) $C_1R_1$
- (ル) 10
- (ヲ) 70
- (ワ) $\dfrac{R_1}{R_1+R_2}$
- (カ) $2C_1R_1$
- (ヨ) $\dfrac{R_2}{R_2+R_1\left[\dfrac{1+\mathrm{j}\omega(C_2+C_3)R_2}{1+\mathrm{j}\omega C_1R_1}\right]}$

## 解答

- (1)：(ニ) 9
- (2)：(ヨ) $\dfrac{R_2}{R_2+R_1\left[\dfrac{1+\mathrm{j}\omega(C_2+C_3)R_2}{1+\mathrm{j}\omega C_1R_1}\right]}$
- (3)：(ヌ) $C_1R_1$
- (4)：(イ) $\dfrac{R_2}{R_1+R_2}$
- (5)：(ヲ) 70
