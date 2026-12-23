---
title: "2009年度 一次試験 理論 問4 RC回路の過渡現象"
year: 2009
examStage: primary
subject: theory
questionNumber: 4
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成21年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20090905_ch_second_q01.pdf#page=10"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20090905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 10〜11ページ（冊子7〜8ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2009年度の電験二種一次試験、理論の問4。RC回路の過渡現象に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，回路の過渡現象に関する記述である。文中の［　　］に当てはまる式，数値又は図を解答群の中から選び，その記号をマークシートに記入しなさい。

図のように，抵抗 $R$，静電容量 $C$，電圧源 $E$ 及びスイッチ S を接続した回路がある。

時間 $t<0$ においてスイッチ S は a 側にあり，回路は定常状態であるとする。時刻 $t=0$ においてスイッチ S を a 側から b 側に切り替えた。時間 $t>0$ における静電容量 $C$ の両端の電圧 $v$ の時間的変化を表す式は，

$$
v=E\times\left(\text{［(1)］}-\text{［(2)］}\right)\quad\cdots\cdots\text{\textcircled{1}}
$$

となり，その様子を表す図は［(3)］である。

$v$ が $\dfrac{2}{3}E$ となるまでの時間 $T$ は，

$$
T=\text{［(4)］}\quad\cdots\cdots\text{\textcircled{2}}
$$

である。静電容量 $C$ が $C_1$，$C_2$ の場合について時間 $T$ を測定すると，$C_1$ のとき $T=T_1$，$C_2$ のとき $T=T_2$ であった。したがって，

$$
C_2=C_1\times\text{［(5)］}\quad\cdots\cdots\text{\textcircled{3}}
$$

となり，$C_2$ を $C_1$，$T_1$，$T_2$ を用いて表すことができる。

![直流電圧源Eと，スイッチS（a側は短絡，b側は電源），抵抗R，コンデンサC（電圧v）からなる回路](/diagrams/questions/2009/2009-primary-theory-q04-fig01.png)

### 問4の解答群

- (イ) $\mathrm{e}^{-\frac{t}{CR}}$
- (ロ) $CR\log_{\mathrm{e}}3$
- (ハ) $\dfrac{T_1}{T_2}$
- (ニ) $\mathrm{e}^{-CRt}$
- (ホ) $\dfrac{T_2}{T_1}\log_{\mathrm{e}}3$
- (ヘ) $\dfrac{1}{3}$
- (ト) 0
- (チ) $\mathrm{e}^{\frac{t}{CR}}$
- (リ) 1
- (ヌ) $\dfrac{T_2}{T_1}$
- (ル) $\dfrac{1}{3}\mathrm{e}^{CR}$
- (ヲ) $\dfrac{1}{CR}\log_{\mathrm{e}}3$
- (ワ) 下図 ![選択肢(ワ)のグラフ。横軸は時間t，縦軸は電圧v。正の初期値から減少して一定値に漸近する](/diagrams/questions/2009/2009-primary-theory-q04-fig02.png)
- (カ) 下図 ![選択肢(カ)のグラフ。横軸は時間t，縦軸は電圧v。0から増加し，傾きが次第に大きくなる](/diagrams/questions/2009/2009-primary-theory-q04-fig03.png)
- (ヨ) 下図 ![選択肢(ヨ)のグラフ。横軸は時間t，縦軸は電圧v。0から増加して一定値に漸近する](/diagrams/questions/2009/2009-primary-theory-q04-fig04.png)

## 解答

- (1)：(リ) 1
- (2)：(イ) $\mathrm{e}^{-\frac{t}{CR}}$
- (3)：(ヨ) 下図 ![選択肢(ヨ)のグラフ。横軸は時間t，縦軸は電圧v。0から増加して一定値に漸近する](/diagrams/questions/2009/2009-primary-theory-q04-fig04.png)
- (4)：(ロ) $CR\log_{\mathrm{e}}3$
- (5)：(ヌ) $\dfrac{T_2}{T_1}$
