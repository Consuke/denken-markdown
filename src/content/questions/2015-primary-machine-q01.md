---
title: "2015年度 一次試験 機械 問1 三脚鉄心を用いた三相リアクトル"
year: 2015
examStage: primary
subject: machine
questionNumber: 1
topics: [transformers, ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 平成27年度第二種電気主任技術者一次試験 機械科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_q03.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2015年度の電験二種一次試験、機械の問1。三脚鉄心を用いた三相リアクトルに関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，三相リアクトルに関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。

図 1～図 3 は，三脚鉄心を用いた三相リアクトルである。鉄心の各脚(継鉄部を含む)の磁気抵抗は等しく線形とし，各相の巻線の巻数は等しく，巻線抵抗は無視できるものとする。図 1 のように a 相の巻線にだけ角周波数 $\omega$ の電流 $\dot{I}_{\mathrm{a}}$ を流すと，a 相の巻線には，

$$
\dot{V}_{\mathrm{a}}=\mathrm{j}\omega(L+L_{\mathrm{l}})\dot{I}_{\mathrm{a}}
$$

の電圧が誘起する。ただし，$L_{\mathrm{l}}$ は漏れインダクタンスであり，$L+L_{\mathrm{l}}$ が自己インダクタンスとなる。b 相及び c 相の脚を通る磁束と a 相の脚に生じる磁束との間の位相角は［(1)］である。したがって，b 相及び c 相の巻線には，相互誘導によって，

$$
\dot{V}_{\mathrm{b}}=\dot{V}_{\mathrm{c}}=-\mathrm{j}\omega\frac{L}{2}\dot{I}_{\mathrm{a}}
$$

の電圧が誘起する。

図 2 のように，角周波数 $\omega$ の三相電源を接続し，電流 $\dot{I}_{\mathrm{a}}$，$\dot{I}_{\mathrm{b}}$ 及び $\dot{I}_{\mathrm{c}}$ を流した場合，a 相の巻線には，

$$
\dot{V}_{\mathrm{a}}=\mathrm{j}\omega(L+L_{\mathrm{l}})\dot{I}_{\mathrm{a}}-\mathrm{j}\omega\frac{L}{2}\dot{I}_{\mathrm{b}}-\mathrm{j}\omega\frac{L}{2}\dot{I}_{\mathrm{c}}
$$

の電圧が誘起する。$\dot{I}_{\mathrm{a}}$，$\dot{I}_{\mathrm{b}}$ 及び $\dot{I}_{\mathrm{c}}$ が対称三相交流電流であれば，

［(2)］

であるので，a 相の巻線の電圧は，

$$
\dot{V}_{\mathrm{a}}=\text{［(3)］}
$$

となる。

図 3 のように，三相巻線を直列に接続して $\dot{I}_{\mathrm{a}}$ を流した場合，

$$
\dot{V}=\dot{V}_{\mathrm{a}}+\dot{V}_{\mathrm{b}}+\dot{V}_{\mathrm{c}}=\text{［(4)］}
$$

の電圧が誘起する。したがって，三脚鉄心を用いた三相リアクトルは，零相電流に対して［(5)］となる。

![図1 a相の巻線だけに電流を流した三脚鉄心の三相リアクトル。図2 各相に三相電源を接続した三相リアクトル。図3 三相の巻線を直列に接続して電流を流した三相リアクトル](/diagrams/questions/2015/2015-primary-machine-q01-fig01.png)

### 問1の解答群

- (イ) $\dot{V}_{\mathrm{a}}=\dot{V}_{\mathrm{b}}=\dot{V}_{\mathrm{c}}$
- (ロ) 高抵抗
- (ハ) $\mathrm{j}\omega\left(\dfrac{1}{2}L+L_{\mathrm{l}}\right)\dot{I}_{\mathrm{a}}$
- (ニ) 高インピーダンス
- (ホ) 90°
- (ヘ) $\dot{I}_{\mathrm{a}}+\dot{I}_{\mathrm{b}}+\dot{I}_{\mathrm{c}}=0$
- (ト) $\mathrm{j}3\omega L_{\mathrm{l}}\dot{I}_{\mathrm{a}}$
- (チ) 120°
- (リ) 低インピーダンス
- (ヌ) $\mathrm{j}\omega\left(\dfrac{3}{2}L+L_{\mathrm{l}}\right)\dot{I}_{\mathrm{a}}$
- (ル) $\dot{I}_{\mathrm{a}}=\dot{I}_{\mathrm{b}}=\dot{I}_{\mathrm{c}}$
- (ヲ) $\mathrm{j}\omega\left(-\dfrac{1}{2}L+L_{\mathrm{l}}\right)\dot{I}_{\mathrm{a}}$
- (ワ) $\mathrm{j}\omega L_{\mathrm{l}}\dot{I}_{\mathrm{a}}$
- (カ) 180°
- (ヨ) $\mathrm{j}3\omega(L+L_{\mathrm{l}})\dot{I}_{\mathrm{a}}$

## 解答

- (1)：(カ) 180°
- (2)：(ヘ) $\dot{I}_{\mathrm{a}}+\dot{I}_{\mathrm{b}}+\dot{I}_{\mathrm{c}}=0$
- (3)：(ヌ) $\mathrm{j}\omega\left(\dfrac{3}{2}L+L_{\mathrm{l}}\right)\dot{I}_{\mathrm{a}}$
- (4)：(ト) $\mathrm{j}3\omega L_{\mathrm{l}}\dot{I}_{\mathrm{a}}$
- (5)：(リ) 低インピーダンス
