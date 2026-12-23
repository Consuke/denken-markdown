---
title: "2017年度 一次試験 理論 問3 抵抗終端リアクタンス回路の電圧比"
year: 2017
examStage: primary
subject: theory
questionNumber: 3
topics: [ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 平成29年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_q01.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2017年度の電験二種一次試験、理論の問3。抵抗終端リアクタンス回路の電圧比に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，正弦波交流電圧源に接続された，抵抗終端リアクタンス回路に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図のように，抵抗 $R$ で終端した 2 端子対リアクタンス回路に正弦波交流電圧源 $\dot{E}$ を接続すると，回路の端子対で等式 $\dfrac{\dot{V}_0}{\dot{I}_0}=\dfrac{\dot{V}_1}{\dot{I}_1}=R$ が成立した。$\dfrac{\dot{V}_0}{\dot{I}_0}=\dfrac{\dot{V}_1}{\dot{I}_1}=R$ を満たす素子値 $X_1$，$X_2$，$R$ の組み合わせは，$X_1\neq X_2$ の場合も含めて無数に存在する。このとき，図の $-\mathrm{j} X_2$ に現れる電圧を $\dot{V}'_1$ とおくと，電圧の比 $\dfrac{\dot{V}'_1}{\dot{V}_0}$，$\dfrac{\dot{V}_1}{\dot{V}'_1}$ はインピーダンスの比により，

$$
\frac{\dot{V}'_1}{\dot{V}_0}=\frac{\text{［(1)］}}{R},\quad\frac{\dot{V}_1}{\dot{V}'_1}=\frac{R}{\text{［(2)］}}\quad\cdots\cdots\text{\textcircled{1}}
$$

で与えられる。

もし，リアクタンス回路の素子値が $X_1=X_2=\sqrt{3}\ \Omega$ なら，$\dfrac{\dot{V}_0}{\dot{I}_0}=\dfrac{\dot{V}_1}{\dot{I}_1}=R$ より $R=$［(3)］ $\Omega$ であり，電圧の比 $\dfrac{\dot{V}_1}{\dot{V}_0}$ は

$$
\frac{\dot{V}_1}{\dot{V}_0}=\frac{\text{［(1)］}}{\text{［(2)］}}=\mathrm{e}^{\mathrm{j}\text{［(4)］}}\quad\cdots\cdots\text{\textcircled{2}}
$$

となる。電圧 $\dot{V}_0$，$\dot{V}'_1$，$\dot{V}_1$ の大きさの関係は，①，②式より［(5)］となる。

![抵抗終端リアクタンス回路。交流電圧源Ė（電流İ0，電圧V̇0）から，jX1，並列の−jX2（電圧V̇′1），jX1のT形回路を経て抵抗R（電流İ1，電圧V̇1）に接続される。V̇0/İ0=V̇1/İ1=R](/diagrams/questions/2017/2017-primary-theory-q03-fig01.png)

### 問3の解答群

- (イ) $|\dot{V}_0|=|\dot{V}_1|=|\dot{V}'_1|$
- (ロ) $-\dfrac{\pi}{4}$
- (ハ) $R-\mathrm{j} X_2$
- (ニ) $\dfrac{\pi}{3}$
- (ホ) $R+\mathrm{j}(X_2-X_1)$
- (ヘ) $|\dot{V}_0|=|\dot{V}_1|>|\dot{V}'_1|$
- (ト) $1$
- (チ) $R-\mathrm{j} X_1$
- (リ) $R+\mathrm{j}(X_1-X_2)$
- (ヌ) $|\dot{V}_0|=|\dot{V}_1|<|\dot{V}'_1|$
- (ル) $2$
- (ヲ) $R+\mathrm{j} X_1$
- (ワ) $R+\mathrm{j} X_2$
- (カ) $-\dfrac{\pi}{2}$
- (ヨ) $\sqrt{3}$

## 解答

- (1)：(チ) $R-\mathrm{j} X_1$
- (2)：(ヲ) $R+\mathrm{j} X_1$
- (3)：(ヨ) $\sqrt{3}$
- (4)：(カ) $-\dfrac{\pi}{2}$
- (5)：(ヌ) $|\dot{V}_0|=|\dot{V}_1|<|\dot{V}'_1|$
