---
title: "2025年度 一次試験 理論 問1 影像法による電線と大地間の静電容量"
year: 2025
examStage: primary
subject: theory
questionNumber: 1
topics: [electrostatics]
sourceName: "一般財団法人 電気技術者試験センター 令和7年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20250831_ch_second_q01.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20250831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-11-28"
updatedAt: "2026-12-14"
reviewStatus: published
sample: false
description: "2025年度の電験二種一次試験、理論の問1。影像法による電線と大地間の静電容量に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，影像法を用いた静電容量の解析に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。なお，空気の誘電率は $\varepsilon_0$，大地は完全導体として計算せよ。

図に示すように，大地面から高さ $h$ の位置に大地面と平行に張られた直線状の電線を考える。電線は無限長であり，半径 $a$ は $h$ よりも十分小さい ($a\ll h$)。影像法を用いる場合，大地面から深さ $h$ の位置に半径 $a$ で無限長の影像電線を考え，電線に単位長さ当たり $+\lambda$ の電荷を与えると，影像電線の単位長さ当たりの電荷は［(1)］となる。このとき，電線から大地に向かう垂線上で電線の中心軸から距離 $x\,(\geqq a)$ の位置に電線の電荷 $+\lambda$ がつくる電界の強さは $E_1(x)=$［(2)］，影像電線の電荷がつくる電界の強さは $E_2(x)=$［(3)］となり，電線の中心軸から距離 $x$ の位置の電界の強さは $E(x)=E_1(x)+E_2(x)$ と求まる。

$E(x)$ を $a\leqq x\leqq h$ の範囲で積分すると，電線と大地面との間の電位差 $V$ は［(4)］と求まる。これにより，電線と大地面との間の単位長さ当たりの静電容量は［(5)］と求まる。

![大地面から高さhにある半径aの電線（電荷+λ）と，大地面から深さhにある半径aの影像電線。電線の中心軸から大地に向かう垂線上の距離xの位置を示す](/diagrams/questions/2025/2025-primary-theory-q01-fig01.png)

### 問1の解答群

- (イ) $0$
- (ロ) $\dfrac{\lambda}{2\pi\varepsilon_0(x-h)}$
- (ハ) $\dfrac{\lambda}{2\pi\varepsilon_0x}$
- (ニ) $\dfrac{\lambda}{2\pi\varepsilon_0(x-a)}$
- (ホ) $\dfrac{\lambda}{2\pi\varepsilon_0(h-x)}$
- (ヘ) $\dfrac{4\pi\varepsilon_0}{\ln\left(\dfrac{2h-a}{a}\right)}$
- (ト) $\dfrac{\lambda}{\pi\varepsilon_0}\ln\left(\dfrac{2h-a}{a}\right)$
- (チ) $\dfrac{2\pi\varepsilon_0}{\ln\left(\dfrac{2h-a}{a}\right)}$
- (リ) $\dfrac{\lambda}{\pi\varepsilon_0}\ln\left(\dfrac{h-a}{a}\right)$
- (ヌ) $\dfrac{\lambda}{2\pi\varepsilon_0(h+x)}$
- (ル) $\dfrac{\lambda}{2\pi\varepsilon_0}\ln\left(\dfrac{2h-a}{a}\right)$
- (ヲ) $-\lambda$
- (ワ) $+\lambda$
- (カ) $\dfrac{\lambda}{2\pi\varepsilon_0(2h-x)}$
- (ヨ) $\dfrac{\pi\varepsilon_0}{\ln\left(\dfrac{2h-a}{a}\right)}$

## 解答

- (1)：(ヲ) $-\lambda$
- (2)：(ハ) $\dfrac{\lambda}{2\pi\varepsilon_0x}$
- (3)：(カ) $\dfrac{\lambda}{2\pi\varepsilon_0(2h-x)}$
- (4)：(ル) $\dfrac{\lambda}{2\pi\varepsilon_0}\ln\left(\dfrac{2h-a}{a}\right)$
- (5)：(チ) $\dfrac{2\pi\varepsilon_0}{\ln\left(\dfrac{2h-a}{a}\right)}$

## 独自解説

### この問題のポイント

大地（完全導体）の上にある電線は、「大地を取り去り、大地面に対して鏡写しの位置に逆符号の電荷を置いた」状態と同じ電界をつくります。これが影像法です。あとは無限長直線電荷の電界 $E=\dfrac{\lambda}{2\pi\varepsilon_0 r}$ を2本分足し、電線表面から大地面まで積分すれば電位差が出ます。

### 解き方

**(1) 影像電線の電荷**

大地面の電位を $0$ に保つには、鏡写しの位置に大きさが同じで符号が逆の電荷を置きます。影像電線の電荷は $-\lambda$ で、答えは (ヲ) です。

**(2) 電線の電荷がつくる電界**

無限長の直線電荷 $\lambda$ から距離 $r$ の点の電界は、ガウスの法則から $E=\dfrac{\lambda}{2\pi\varepsilon_0 r}$ です。電線の中心軸からの距離は $x$ なので

$$
E_1(x)=\frac{\lambda}{2\pi\varepsilon_0x}
$$

となり、答えは (ハ) です。

**(3) 影像電線の電荷がつくる電界**

電線と影像電線の中心軸どうしの距離は $2h$ です。電線から大地に向かって $x$ 進んだ点は、影像電線から $2h-x$ の距離にあります。

$$
E_2(x)=\frac{\lambda}{2\pi\varepsilon_0(2h-x)}
$$

答えは (カ) です。向きを確認すると、$E_1$ は正電荷から遠ざかる向き（下向き）、$E_2$ は負電荷に近づく向き（これも下向き）なので、2つの電界は同じ向きに足し合わされます。

**(4) 電線と大地面の電位差**

電線の表面（$x=a$）から大地面（$x=h$）まで $E(x)$ を積分します。

$$
V=\int_a^h\frac{\lambda}{2\pi\varepsilon_0}\left(\frac{1}{x}+\frac{1}{2h-x}\right)dx
=\frac{\lambda}{2\pi\varepsilon_0}\left[\ln x-\ln(2h-x)\right]_a^h
$$

$$
=\frac{\lambda}{2\pi\varepsilon_0}\left(\ln\frac{h}{h}-\ln\frac{a}{2h-a}\right)
=\frac{\lambda}{2\pi\varepsilon_0}\ln\left(\frac{2h-a}{a}\right)
$$

答えは (ル) です。

**(5) 単位長さ当たりの静電容量**

$C=\dfrac{\lambda}{V}$ より

$$
C=\frac{2\pi\varepsilon_0}{\ln\left(\dfrac{2h-a}{a}\right)}
$$

答えは (チ) です。

### 間違えやすいところ

- (3) で影像電線からの距離を $h+x$ としてしまう。影像電線は大地面からさらに $h$ 下にあるので、電線との距離は $2h$、注目点との距離は $2h-x$ です。
- 積分の上限を $2h-a$（影像電線の表面）にすると、電線と影像電線の間の電位差になり、答えが2倍の (ト) になります。問われているのは電線と**大地面**の電位差なので、上限は $x=h$ です。
- $\dfrac{1}{2h-x}$ を積分すると $-\ln(2h-x)$ になる（マイナスが付く）点に注意しましょう。

## 関連知識

- [コンデンサとは？](/articles/capacitor-basics/)
- [電位と電圧って何が違う？](/articles/potential-vs-voltage/)
- [微分積分は怖くない！](/articles/calculus-basics/)
