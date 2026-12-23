---
title: "2012年度 一次試験 理論 問3 RLC回路の過渡現象とエネルギー"
year: 2012
examStage: primary
subject: theory
questionNumber: 3
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20120908_ch_second_q01.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20120908_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種一次試験、理論の問3。RLC回路の過渡現象とエネルギーに関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，$RLC$ 回路の過渡現象とエネルギーに関する記述である。文中の［　］に当てはまるものを解答群の中から選びなさい。

図に示す $RLC$ 直列回路を考える。ただし，$t<0$ では $i(t)=0$，$v(t)=0$ とする。$t=0$ でスイッチを閉じた。$t\geqq0$ での回路の電流 $i(t)$ と電圧 $v(t)$ の関係式は

$$
Ri(t)=E-\left[\text{［(1)］}+v(t)\right]\quad\cdots\cdots\text{\textcircled{1}}
$$

$$
i(t)=\text{［(2)］}\times\frac{\mathrm{d}}{\mathrm{d}t}v(t)\quad\cdots\cdots\text{\textcircled{2}}
$$

となる。時刻 $t\ (t>0)$ までに抵抗が消費するエネルギーを $J_{\mathrm{R}}(t)$ で表すと

$$
J_{\mathrm{R}}(t)=\int_0^ti(\tau)Ri(\tau)\mathrm{d}\tau\quad\cdots\cdots\text{\textcircled{3}}
$$

となる。$J_{\mathrm{R}}(t)$ は電流 $i(t)$ が零になるまで増加を続ける。①，②式を利用すると，

$$
J_{\mathrm{R}}(t)=\int_0^ti(\tau)Ri(\tau)\mathrm{d}\tau=\text{［(3)］}\times v(t)-\frac{1}{2}Li(t)^2-\frac{1}{2}Cv(t)^2\quad\cdots\cdots\text{\textcircled{4}}
$$

となる。ただし，積分計算において微分の性質 $\dfrac{1}{2}\cdot\dfrac{\mathrm{d}}{\mathrm{d}t}\left[x(t)^2\right]=x(t)\dfrac{\mathrm{d}}{\mathrm{d}t}x(t)$ を利用している。④式の右辺でインダクタンスに蓄積されるエネルギーの引き算を省略した式を考えると，不等式

$$
J_{\mathrm{R}}(t)\leqq\text{［(3)］}\times v(t)-\frac{1}{2}Cv(t)^2\quad\cdots\cdots\text{\textcircled{5}}
$$

が成立する。⑤式の右辺は上に凸な $v(t)$ の二次関数である。$J_{\mathrm{R}}(t)>0$ であることと⑤式により，この回路の過渡現象について次のことがいえる。電圧 $v(t)$ は絶対に［(4)］ $\times E$ 以上になることはない。また負になることもない。④式に定常状態 $(t=\infty)$ での回路の電流 $i(\infty)$ と電圧 $v(\infty)$ の値を代入すると，$J_{\mathrm{R}}(\infty)=$［(5)］となる。$t=\infty$ では⑤式の両辺は等号で結ばれる。

![直流電源E，スイッチ（t=0で閉），抵抗R，インダクタンスL（電流i(t)），コンデンサC（電圧v(t)）を直列に接続した回路](/diagrams/questions/2012/2012-primary-theory-q03-fig01.png)

### 問3の解答群

- (イ) 2
- (ロ) $CE^2$
- (ハ) $R$
- (ニ) $L\dfrac{\mathrm{d}}{\mathrm{d}t}i(t)$
- (ホ) $L$
- (ヘ) $\dfrac{1}{2}CE$
- (ト) $C$
- (チ) $\dfrac{1}{2}$
- (リ) $2CE^2$
- (ヌ) 1
- (ル) $\dfrac{1}{2}CE^2$
- (ヲ) $RC\dfrac{\mathrm{d}}{\mathrm{d}t}v(t)$
- (ワ) $CE$
- (カ) $\dfrac{1}{C}\int_0^ti(t)\mathrm{d}t$
- (ヨ) $2CE$

## 解答

- (1)：(ニ) $L\dfrac{\mathrm{d}}{\mathrm{d}t}i(t)$
- (2)：(ト) $C$
- (3)：(ワ) $CE$
- (4)：(イ) 2
- (5)：(ル) $\dfrac{1}{2}CE^2$
