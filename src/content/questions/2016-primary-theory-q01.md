---
title: "2016年度 一次試験 理論 問1 同軸線路の自己インダクタンス"
year: 2016
examStage: primary
subject: theory
questionNumber: 1
topics: [magnetism]
sourceName: "一般財団法人 電気技術者試験センター 平成28年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_q01.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2016年度の電験二種一次試験、理論の問1。同軸線路の自己インダクタンスに関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，同軸線路の自己インダクタンスに関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。なお，同軸線路を構成する導体間の隙間は空気で満たされており，その透磁率は $\mu_0$ である。

図のように，中心軸を同じくする半径 $a$ の無限に長い円筒状導体(内側導体)と半径 $b$ の無限に長い円筒状導体(外側導体)がある。なお，$a<b$ であり，それぞれの円筒状導体の厚みは無限に小さいとしてよい。このような回路の単位長さ当たりの自己インダクタンスを，鎖交する磁束を用いる方法と，蓄積される磁気エネルギーを用いる方法の二通りの方法で求める。

同軸線路には，図に示す方向に同じ大きさの電流 $I$ が流れている。この電流が作り出す磁束密度の大きさ $B$ は，内側導体の内部及び外側導体の外部では零，内側導体及び外側導体に挟まれた領域では $B=$［(1)］となるため，単位長さ当たりの鎖交磁束 $\Phi$ は，

$$
\Phi=\int_a^b B\mathrm{d}r=\text{［(2)］}
$$

となり，$\Phi$ と単位長さ当たりの自己インダクタンス $L$ との関係式 $\Phi=$［(3)］を用いて，$L$ が求まる。

一方，単位長さ当たりに蓄積される磁気エネルギー $W$ は，

$$
W=2\pi\int_a^b\frac{B^2}{2\mu_0}r\mathrm{d}r=\text{［(4)］}
$$

となり，蓄積エネルギーと自己インダクタンスの関係式 $W=$［(5)］を用いると同様に単位長さ当たりの自己インダクタンスが求まり，両者が一致することが分かる。

![同軸線路の断面図と側面図。半径aの内側導体と半径bの外側導体が同軸に配置され，外側導体と内側導体に互いに逆向きの電流Iが流れている。rは中心からの距離](/diagrams/questions/2016/2016-primary-theory-q01-fig01.png)

### 問1の解答群

- (イ) $\dfrac{I}{L}$
- (ロ) $\dfrac{\mu_0I}{4\pi}\left(\dfrac{1}{a}-\dfrac{1}{b}\right)$
- (ハ) $L\dfrac{\mathrm{d}I}{\mathrm{d}t}$
- (ニ) $\dfrac{\mu_0I^2}{8\pi}\left(\dfrac{1}{a}-\dfrac{1}{b}\right)$
- (ホ) $\dfrac{\mu_0I^2}{4\pi}\ln\dfrac{b}{a}$
- (ヘ) $\dfrac{\mu_0I}{2\pi r}$
- (ト) $\dfrac{\mu_0I}{4\pi r^3}$
- (チ) $\dfrac{\mu_0I}{8\pi}\left(\dfrac{1}{a^2}-\dfrac{1}{b^2}\right)$
- (リ) $\dfrac{L^2I}{2}$
- (ヌ) $\dfrac{\mu_0I}{2\pi}\ln\dfrac{b}{a}$
- (ル) $\dfrac{LI^2}{2}$
- (ヲ) $\dfrac{\mu_0I^2}{16\pi}\left(\dfrac{1}{a^2}-\dfrac{1}{b^2}\right)$
- (ワ) $\dfrac{\mu_0I}{4\pi r^2}$
- (カ) $\dfrac{I^2}{L}$
- (ヨ) $LI$

## 解答

- (1)：(ヘ) $\dfrac{\mu_0I}{2\pi r}$
- (2)：(ヌ) $\dfrac{\mu_0I}{2\pi}\ln\dfrac{b}{a}$
- (3)：(ヨ) $LI$
- (4)：(ホ) $\dfrac{\mu_0I^2}{4\pi}\ln\dfrac{b}{a}$
- (5)：(ル) $\dfrac{LI^2}{2}$
