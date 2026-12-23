---
title: "2011年度 一次試験 理論 問1 同軸円筒導体中の電界"
year: 2011
examStage: primary
subject: theory
questionNumber: 1
topics: [electrostatics]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_q01.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種一次試験、理論の問1。同軸円筒導体中の電界に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，同軸円筒導体中の電界に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。

図のような同軸円筒導体を想定し，内部導体の外半径を $a$，外部導体の内半径を $b$，内外導体間の誘電体の誘電率を $\varepsilon$ とする。外部導体を接地し，内部導体に電圧 $V$ を印加する場合を考える。このとき，誘電体内の最大電界を最小にする内部導体の外半径 $a$ の条件を求めたい。

まず，単位長さ当たりに内部導体に蓄えられている電荷 $q$ を求めることを考える。このとき，半径 $r$ の位置における電界の強さ $E_{\mathrm{r}}$ と $q$ との関係を求めると，次式のように表される。

$$
E_{\mathrm{r}}=\text{［(1)］}\quad\cdots\cdots\text{\textcircled{1}}
$$

これを $r$ について $a$ から $b$ まで積分した値が，円筒間の電位差 $V$ に等しい。これにより $V$ と $q$ の関係が得られるため，内部導体に単位長さ当たりに蓄えられている電荷 $q$ は次式のように求められる。

$$
q=\text{［(2)］}\quad\cdots\cdots\text{\textcircled{2}}
$$

①及び②式から，内外導体間の電界の強さ $E_{\mathrm{r}}$ の最大値 $E_{\mathrm{max}}$ は次式のように表される。

$$
E_{\mathrm{max}}=\text{［(3)］}
$$

次に，$b$ を一定としたときに，$E_{\mathrm{max}}$ を最小にする内部導体の外半径 $a$ を求める。$E_{\mathrm{max}}$ を最小にするには，この場合，［(3)］の分母を最大にする $a$ を求めればよい。すなわち，［(3)］の分母を $a$ で微分して，次式が成り立つ $a$ を求めればよい。

$$
\text{［(4)］}=0
$$

よって，求める $a$ の値は，次式で与えられる。ここで，自然対数の底を $\mathrm{e}=2.718$ とする。

$$
a=\text{［(5)］}
$$

![内部導体の外半径a，外部導体の内半径bの同軸円筒導体。導体間に誘電体があり，内部導体に電圧Vの直流電源が接続され，外部導体は接地されている。半径rの位置を破線で示す](/diagrams/questions/2011/2011-primary-theory-q01-fig01.png)

### 問1の解答群

- (イ) $\dfrac{V}{b\ln\dfrac{b}{a}}$
- (ロ) $\dfrac{q}{2\pi\varepsilon r^2}$
- (ハ) $b\ln\dfrac{b}{a}+\dfrac{a^2}{b}$
- (ニ) $0.368b$
- (ホ) $\dfrac{2\pi\varepsilon Va^2b^2}{b^2-a^2}$
- (ヘ) $\ln\dfrac{b}{a}-1$
- (ト) $\dfrac{q}{2\pi\varepsilon r}$
- (チ) $\dfrac{4\pi\varepsilon Vab}{b-a}$
- (リ) $\dfrac{Vb}{a(b-a)}$
- (ヌ) $0.5b$
- (ル) $\dfrac{2\pi\varepsilon V}{\ln\dfrac{b}{a}}$
- (ヲ) $b^{0.368}$
- (ワ) $\dfrac{V}{a\ln\dfrac{b}{a}}$
- (カ) $b-2a$
- (ヨ) $\dfrac{q}{4\pi\varepsilon r^2}$

## 解答

- (1)：(ト) $\dfrac{q}{2\pi\varepsilon r}$
- (2)：(ル) $\dfrac{2\pi\varepsilon V}{\ln\dfrac{b}{a}}$
- (3)：(ワ) $\dfrac{V}{a\ln\dfrac{b}{a}}$
- (4)：(ヘ) $\ln\dfrac{b}{a}-1$
- (5)：(ニ) $0.368b$
