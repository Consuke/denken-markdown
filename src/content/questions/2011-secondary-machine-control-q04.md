---
title: "2011年度 機械・制御 問4 2自由度制御系とPID補償器の安定条件"
year: 2011
examStage: "secondary"
subject: "machine-control"
questionNumber: 4
topics: ["control","feedback"]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_q02.pdf#page=7"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_a01.pdf#page=16"
sourceNote: "試験センター公開の問題PDF 7ページと公式標準解答PDF 16-19ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種二次試験，機械・制御の問4。2自由度制御系とPID補償器の安定条件の問題と公式標準解答。"
---

## 問題

図のフィードバック制御系について，次の問に答えよ。ただし，$R(s)$，$U(s)$，$D(s)$，$Y(s)$は，それぞれ目標値$r(t)$，操作量$u(t)$，外乱$d(t)$，出力$y(t)$のラプラス変換を表す。また，$G(s)$は制御対象の伝達関数，$F(s)$及び$K(s)$は補償器の伝達関数を表す。

### (1)

$R(s)=0$のとき，$D(s)$から$Y(s)$までの伝達関数を求めよ。

### (2)

$D(s)=0$のとき，$R(s)$から$Y(s)$までの伝達関数を求めよ。

### (3)

図において，$G(s)=\dfrac{1}{s^2}$，$F(s)=\dfrac{c}{s^2+as+b}$，$K(s)=K_{\mathrm{P}}\left(1+\dfrac{1}{T_{\mathrm{I}}s}+T_{\mathrm{D}}s\right)$とおく。$D(s)=0$のとき，$R(s)$から$Y(s)$までの応答特性として，単位ステップ関数の目標値$r(t)=1$に対して出力$y(t)$の定常値が1となり，かつ，減衰定数が0.8，固有角周波数が10〔rad/s〕を満たす2次系の補償器$F(s)$の係数$a$，$b$，$c$を求めよ。

### (4)

上記(3)の補償器$K(s)$の名称を答えよ。また，各係数$K_{\mathrm{P}}$，$T_{\mathrm{I}}$，$T_{\mathrm{D}}$の名称についても答えよ。

### (5)

上記(3)において，$F(s)$は安定な補償器であり，図の制御系全体の安定性は$F(s)$にはよらない。制御系全体が安定となるために補償器$K(s)$の係数$K_{\mathrm{P}}$，$T_{\mathrm{I}}$，$T_{\mathrm{D}}$が満たさなければならない条件を求めよ。ただし，$K_{\mathrm{P}}>0$，$T_{\mathrm{I}}>0$，$T_{\mathrm{D}}>0$とする。

![フィードバック制御系のブロック線図。目標値R(s)がF(s)/G(s)とF(s)に入力され，F(s)の出力からY(s)を引いた信号がK(s)を経てF(s)/G(s)の出力に加算されて操作量U(s)となり，G(s)の出力に外乱D(s)を加えて出力Y(s)となる](/diagrams/questions/2011/2011-secondary-machine-control-q04-fig01.png)

## 解答

### (1)

$D(s)$から$Y(s)$までの伝達関数

図より，$R(s)=0$のとき

$$
U(s)=-K(s)Y(s)\quad\cdots\ (1)
$$

$$
Y(s)=G(s)U(s)+D(s)\quad\cdots\ (2)
$$

が成り立つ。(1)式を(2)式へ代入し，整理すると

$$
Y(s)=-G(s)K(s)Y(s)+D(s)
$$

となり，整理すると，答は

$$
Y(s)=\frac{1}{1+G(s)K(s)}D(s)\quad\cdots\ (3)
$$

で与えられる。

### (2)

$R(s)$から$Y(s)$までの伝達関数

図より，$D(s)=0$のとき

$$
U(s)=\frac{F(s)}{G(s)}R(s)+K(s)[F(s)R(s)-Y(s)]\quad\cdots\ (4)
$$

$$
Y(s)=G(s)U(s)\quad\cdots\ (5)
$$

が成り立つ。(4)式を(5)式へ代入すると

$$
\begin{aligned}Y(s)&=F(s)R(s)+G(s)K(s)[F(s)R(s)-Y(s)]\\&=[F(s)+G(s)K(s)F(s)]R(s)-G(s)K(s)Y(s)\end{aligned}
$$

となる。上式を整理すると，答は

$$
Y(s)=\frac{F(s)+G(s)K(s)F(s)}{1+G(s)K(s)}R(s)=\frac{[1+G(s)K(s)]F(s)}{1+G(s)K(s)}R(s)=F(s)R(s)\quad\cdots\ (6)
$$

で与えられる。

〔(2)の別解〕

ブロック線図の変形によっても求めることができる。$D(s)=0$のとき，

![ブロック線図の変形。F/GとFの並列経路をF/G+FKにまとめ，GとKの負帰還ループをG/(1+KG)に置き換え，F(1+KG)/GとG/(1+KG)の直列からFのみの伝達関数に至る5段階の図](/diagrams/questions/2011/2011-secondary-machine-control-q04-fig02.png)

### (3)

$F(s)$の係数の計算

定常ゲインが1となり，減衰定数を$\zeta$，固有角周波数を$\omega_{\mathrm{n}}$とする2次系の伝達関数は，

$$
F(s)=\frac{\omega_{\mathrm{n}}{}^2}{s^2+2\zeta\omega_{\mathrm{n}}s+\omega_{\mathrm{n}}{}^2}
$$

で与えられるので，求めるべき望ましい補償器$F(s)$は

$$
F(s)=\frac{100}{s^2+16s+100}
$$

となるので，答は

$$
a=16,\quad b=100,\quad c=100
$$

で与えられる。

### (4)

補償器の名称など

補償器の名称は，PID補償器（又は，PID調節計，PIDコントローラなど）である。また，各係数については，$K_{\mathrm{P}}$は比例ゲイン，$T_{\mathrm{I}}$は積分時間（リセットタイム），$T_{\mathrm{D}}$は微分時間（レートタイム）という。

### (5)

安定条件

特性方程式を求めると

$$
1+\frac{K_{\mathrm{P}}}{s^3}\left(s+\frac{1}{T_{\mathrm{I}}}+T_{\mathrm{D}}s^2\right)=0
$$

となる。これを整理すると

$$
s^3+K_{\mathrm{P}}T_{\mathrm{D}}s^2+K_{\mathrm{P}}s+\frac{K_{\mathrm{P}}}{T_{\mathrm{I}}}=0\quad\cdots\ (7)
$$

仮定より，係数はすべて正，次にラウス表を作成すると

$$
\begin{array}{ccc}s^3&1&K_{\mathrm{P}}\\[1ex]s^2&K_{\mathrm{P}}T_{\mathrm{D}}&\dfrac{K_{\mathrm{P}}}{T_{\mathrm{I}}}\\[2ex]s^1&\dfrac{K_{\mathrm{P}}{}^2T_{\mathrm{D}}-\dfrac{K_{\mathrm{P}}}{T_{\mathrm{I}}}}{K_{\mathrm{P}}T_{\mathrm{D}}}&0\\[3ex]s^0&\dfrac{K_{\mathrm{P}}}{T_{\mathrm{I}}}&\end{array}
$$

となり，これより，$K_{\mathrm{P}}T_{\mathrm{D}}-\dfrac{1}{T_{\mathrm{I}}}>0$，すなわち，答は

$$
K_{\mathrm{P}}T_{\mathrm{I}}T_{\mathrm{D}}>1\quad\cdots\ (8)
$$

で与えられる。$K_{\mathrm{P}}T_{\mathrm{I}}T_{\mathrm{D}}=1$のとき，安定限界となる。
