---
title: "2015年度 一次試験 理論 問1 誘電体又は導電体に満たされた同軸円筒導体"
year: 2015
examStage: primary
subject: theory
questionNumber: 1
topics: [electrostatics]
sourceName: "一般財団法人 電気技術者試験センター 平成27年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_q01.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2015年度の電験二種一次試験、理論の問1。誘電体又は導電体に満たされた同軸円筒導体に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，誘電体又は導電体に満たされた同軸円筒導体に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。

無限に長い同軸円筒導体を想定し，図に示した断面のように，内部導体の外半径を $a$，外部導体の内半径を $b$ とする。この同軸円筒導体の外部導体を接地し，内部導体に電圧 $V$ を印加したときの半径 $r$ の位置における電界の強さを $E(r)$ とする。

まず，内外導体間($a<r<b$)を誘電率 $\varepsilon$ で導電率零の誘電体で満たす。このとき，単位長さ当たりの内部導体に蓄えられている電荷を $Q$ とし，半径 $r$ の位置における電束密度の大きさ $D(r)$ と $Q$ との関係を求めると，①式のようになる。

$$
D(r)=\text{［(1)］}\quad\cdots\cdots\text{\textcircled{1}}
$$

また，$E(r)$ と $D(r)$ との間には②式の関係がある。

$$
D(r)=\varepsilon E(r)\quad\cdots\cdots\text{\textcircled{2}}
$$

$E(r)$ を $r$ について $a$ から $b$ まで積分した値が円筒間の電位差 $V$ に等しいことから，$V$ と $Q$ の関係が得られる。よって，この同軸円筒導体の単位長さ当たりの静電容量 $C$ は③式のようになる。

$$
C=\text{［(2)］}\quad\cdots\cdots\text{\textcircled{3}}
$$

次に，誘電体を除去したのち，内外導体間を誘電率 $\varepsilon_0$ (真空と同じ)で導電率 $\sigma$ の導電体で満たす。内外導体間に流れる単位長さ当たりの定常電流を $I$ とすると，半径 $r$ の位置において電流密度の大きさ $J(r)$ は一様であり，④式で表される。

$$
J(r)=\text{［(3)］}\quad\cdots\cdots\text{\textcircled{4}}
$$

$J(r)$ と $E(r)$ との間に成り立つオームの法則は，⑤式で表される。

$$
J(r)=\text{［(4)］}\quad\cdots\cdots\text{\textcircled{5}}
$$

①式と④式，②式と⑤式とを比べると，導電体における $I$，$J(r)$，$\sigma$ は，誘電体における $Q$，$D(r)$，$\varepsilon$ と対応させられる。このようなアナロジーを利用して，③式から導電体で満たされた同軸円筒導体の単位長さ当たりのコンダクタンス $G$ は⑥式のように求められる。

$$
G=\text{［(5)］}\quad\cdots\cdots\text{\textcircled{6}}
$$

![同軸円筒導体の断面図。外半径aの内部導体に直流電圧Vが印加され，内半径bの外部導体が接地されている。半径rの位置が破線で示される](/diagrams/questions/2015/2015-primary-theory-q01-fig01.png)

### 問1の解答群

- (イ) $\dfrac{Q}{4\pi r^2}$
- (ロ) $\dfrac{2\pi\varepsilon a^2b^2}{3(b^2-a^2)}$
- (ハ) $\varepsilon_0\sigma E(r)$
- (ニ) $\dfrac{2\pi\sigma a^2b^2}{3(b^2-a^2)}$
- (ホ) $\dfrac{I}{2\pi r}$
- (ヘ) $\sigma E(r)$
- (ト) $\dfrac{E(r)}{\sigma}$
- (チ) $\dfrac{3I}{4\pi r^3}$
- (リ) $\dfrac{Q}{2\pi r}$
- (ヌ) $\dfrac{2\pi\varepsilon}{\ln\dfrac{b}{a}}$
- (ル) $\dfrac{2\pi\sigma}{\ln\dfrac{b}{a}}$
- (ヲ) $\dfrac{4\pi\sigma ab}{b-a}$
- (ワ) $\dfrac{I}{4\pi r^2}$
- (カ) $\dfrac{4\pi\varepsilon ab}{b-a}$
- (ヨ) $\dfrac{3Q}{4\pi r^3}$

## 解答

- (1)：(リ) $\dfrac{Q}{2\pi r}$
- (2)：(ヌ) $\dfrac{2\pi\varepsilon}{\ln\dfrac{b}{a}}$
- (3)：(ホ) $\dfrac{I}{2\pi r}$
- (4)：(ヘ) $\sigma E(r)$
- (5)：(ル) $\dfrac{2\pi\sigma}{\ln\dfrac{b}{a}}$
