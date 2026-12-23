---
title: "2012年度 機械・制御 問4 補償器を含むフィードバック制御系の外乱応答と安定性"
year: 2012
examStage: "secondary"
subject: "machine-control"
questionNumber: 4
topics: ["control","feedback"]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_q02.pdf#page=9"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_a01.pdf#page=15"
sourceNote: "試験センター公開の問題PDF 9ページと公式標準解答PDF 15-17ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種二次試験，機械・制御の問4。補償器を含むフィードバック制御系の外乱応答と安定性の問題と公式標準解答。"
---

## 問題

図のフィードバック制御系について，次の問に答えよ。ただし，$R(s)$，$E(s)$，$U(s)$，$D(s)$及び$Y(s)$は，目標値$r(t)$，偏差$e(t)$，制御入力$u(t)$，外乱$d(t)$及び出力$y(t)$をそれぞれラプラス変換したものであり，$C(s)$は点線で囲んだ補償器内の補償要素の伝達関数を表す。

![フィードバック制御系のブロック線図。偏差E(s)が補償器に入力され，補償器はC(s)の出力U(s)を1/sを通して正帰還する構成。U(s)が制御対象1/(s(s+1))に入力され，その出力に外乱D(s)を加えてY(s)となり，負帰還される](/diagrams/questions/2012/2012-secondary-machine-control-q04-fig01.png)

### (1)

$D(s)=0$の場合，制御対象だけを取り出したとき，$u(t)$として単位ステップ入力を加えたときの出力応答$y(t)$を求めよ。

### (2)

点線で囲んだ補償器だけを取り出したとき，$E(s)$から$U(s)$までの伝達関数を求めよ。

### (3)

図のフィードバック制御系において，$R(s)=0$のとき，$D(s)$から$E(s)$までの伝達関数を求めよ。

### (4)

$R(s)=0$の場合，$C(s)$として，$C(s)=\dfrac{s}{Ts+1}$を選んだとき，外乱$d(t)$がランプ関数$d(t)=t$（$t\geqq0$）で与えられるときの定常速度偏差を求めよ。

### (5)

(4)の$C(s)$を選んだとき，外乱$d(t)$の影響が偏差$e(t)$に現れないようにするには，$C(s)$の時定数$T$をどのように選べばよいかを説明せよ。

### (6)

点線で囲んだ補償器を$K_1+\dfrac{K_2}{s}$に置き換えたときのフィードバック制御系が安定となる条件を求めよ。

## 解答

### (1)

制御対象のステップ応答

ラプラス変換域におけるステップ応答は，

$$
Y(s)=\frac{1}{s(s+1)}U(s)=\frac{1}{s(s+1)}\cdot\frac{1}{s}=\frac{1}{s^2(s+1)}\quad\cdots\ (1)
$$

で与えられる。この逆ラプラス変換を求めるために，部分分数展開すると，

$$
\begin{aligned}Y(s)&=\frac{a}{s^2}+\frac{b}{s}+\frac{c}{s+1}\\&=\frac{a(s+1)+bs(s+1)+cs^2}{s^2(s+1)}=\frac{(b+c)s^2+(a+b)s+a}{s^2(s+1)}\quad\cdots\ (2)\end{aligned}
$$

となり，(1)式と(2)式の分子を等しくする部分分数展開の各係数は，

$$
b+c=0,\quad a+b=0,\quad a=1
$$

を満たす。これから

$$
a=1,\quad b=-1,\quad c=1
$$

が得られる。したがって，$Y(s)$の逆ラプラス変換は，

$$
y(t)=\mathcal{L}^{-1}\left\{\frac{1}{s^2}-\frac{1}{s}+\frac{1}{s+1}\right\}=t-1+\mathrm{e}^{-t}\quad(t\geqq0)
$$

となる。

### (2)

補償器の伝達関数の計算

図の信号の関係から

$$
U(s)=C(s)\left[E(s)+\frac{1}{s}U(s)\right]
$$

が成り立つ。上式を整理すると，

$$
U(s)=\frac{sC(s)}{s-C(s)}E(s)
$$

となり，補償器の伝達関数は，

$$
\frac{sC(s)}{s-C(s)}\quad\cdots\ (3)
$$

で与えられる。

### (3)

伝達関数の計算

$D(s)$から$E(s)$までの伝達関数は，

$$
\begin{aligned}\frac{E(s)}{D(s)}&=-\frac{1}{1+\dfrac{sC(s)}{s-C(s)}\cdot\dfrac{1}{s(s+1)}}=-\frac{(s+1)[s-C(s)]}{(s+1)[s-C(s)]+C(s)}\\&=-\frac{(s+1)[s-C(s)]}{s[s-C(s)+1]}\quad\cdots\ (4)\end{aligned}
$$

で与えられる。

### (4)

定常速度偏差の計算

(4)式へ$C(s)=\dfrac{s}{Ts+1}$を代入すると

$$
\begin{aligned}\frac{E(s)}{D(s)}&=-\frac{(s+1)\left(s-\dfrac{s}{Ts+1}\right)}{s\left(s-\dfrac{s}{Ts+1}+1\right)}=-\frac{(s+1)\left(1-\dfrac{1}{Ts+1}\right)}{s+1-\dfrac{s}{Ts+1}}\\&=-\frac{Ts(s+1)}{Ts^2+Ts+1}\quad\cdots\ (5)\end{aligned}
$$

となる。ランプ関数の外乱$d(t)=t$に対する定常速度偏差は，

$$
e_{\mathrm{s}}=-\lim_{s\to0}s\cdot\frac{Ts(s+1)}{Ts^2+Ts+1}\cdot\frac{1}{s^2}=-T\quad\cdots\ (6)
$$

で与えられる。

### (5)

時定数の選び方

(5)式及び(6)式より，$C(s)$の時定数$T$を小さく選ぶことにより，偏差に対する外乱の影響を抑制することが可能となる。

### (6)

安定判別について

特性方程式は，次式

$$
1+\left(K_1+\frac{K_2}{s}\right)\cdot\frac{1}{s(s+1)}=0
$$

となり，

$$
s^3+s^2+K_1s+K_2=0
$$

で与えられる。ここで，ラウスの安定判別法を適用する。ラウス表は，

$$
\begin{array}{ccc}s^3&1&K_1\\s^2&1&K_2\\s^1&K_1-K_2&0\\s^0&K_2&\end{array}
$$

となり，安定条件は，特性方程式の係数がすべて正より，

$$
K_1>0,\quad K_2>0
$$

が得られ，ラウス列の係数がすべて正より，

$$
K_1>K_2,\quad K_2>0
$$

が得られる。以上をまとめると，安定条件は

$$
K_1>K_2>0
$$

で与えられる。
