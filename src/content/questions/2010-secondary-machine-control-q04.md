---
title: "2010年度 機械・制御 問4 フィードバック制御系の安定限界と位相進み補償器"
year: 2010
examStage: "secondary"
subject: "machine-control"
questionNumber: 4
topics: ["control","feedback"]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_q02.pdf#page=9"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_a01.pdf#page=17"
sourceNote: "試験センター公開の問題PDF 9-10ページと公式標準解答PDF 17-19ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種二次試験，機械・制御の問4。フィードバック制御系の安定限界と位相進み補償器の問題と公式標準解答。"
---

## 問題

図1のようなフィードバック制御系について，次の問に答えよ。ただし，$R(s)$は目標値，$Y(s)$は出力，$E(s)$は偏差であり，時間信号$r(t)$，$y(t)$，$e(t)$をそれぞれラプラス変換したものである。

![図1 フィードバック制御系のブロック線図。目標値R(s)と出力Y(s)の差である偏差E(s)が補償器C(s)と制御対象100/(s(s+1)(s+40))を経て出力Y(s)となる単一負帰還系](/diagrams/questions/2010/2010-secondary-machine-control-q04-fig01.png)

### (1)

補償器を$C(s)=K_1$に選ぶとき，図1のフィードバック系の安定限界を与える$K_1$の値とそのときの持続振動の角周波数$\omega_1$を求めよ。ただし，答は平方根を含む形でよい。

### (2)

図1において，$C(s)=K_1$に選び，$K_1=1$とおく。目標値$r(t)$が振幅1，角周波数1〔rad/s〕の正弦波信号のとき，十分に時間が経過したときの偏差$e(t)$の振幅を求めよ。

### (3)

補償器を$C(s)=K_2\dfrac{s+1}{s+10}$に選ぶとき，この補償器の名称を答えよ。

### (4)

上記(3)において，$K_2=10$のとき，補償器のゲイン（利得）特性の概形を折れ線近似で図示せよ。図2を答案用紙に書き写して答えよ。

![図2 ゲイン特性を描き込む図。縦軸はゲイン〔dB〕（−20，0，20），横軸は角周波数ω〔rad/s〕の対数目盛（0.1，1，10）](/diagrams/questions/2010/2010-secondary-machine-control-q04-fig02.png)

### (5)

一般に，上記(3)の補償器により改善できるフィードバック制御系の代表的な性能を述べよ。

## 解答

### (1)

安定解析

$C(s)=K_1$のときの図1のフィードバック制御系の特性方程式は

$$
1+\frac{100K_1}{s(s+1)(s+40)}=0\quad\cdots\ (1)
$$

となり，$s$のべき乗形へ変形すると

$$
s^3+41s^2+40s+100K_1=0\quad\cdots\ (2)
$$

が得られる。ここで，ラウスの安定判別法を適用するために，ラウス表を作成すると

$$
\begin{array}{ccc}s^3&1&40\\[1ex]s^2&41&100K_1\\[1ex]s^1&\dfrac{1\,640-100K_1}{41}&0\\[2ex]s^0&100K_1&\end{array}
$$

となり，安定条件は，

$$
0<K_1<16.4\quad\text{（答）}\quad\cdots\ (3)
$$

で与えられるので，安定限界を与える$K_1$は$K_1=16.4$となる。

また，$K_1=16.4$（安定限界）のときの持続振動の角周波数$\omega_1$は，$s=\mathrm{j}\omega_1$及び$K_1=16.4$を(2)式へ代入することにより

$$
\begin{aligned}&(\mathrm{j}\omega_1)^3+41(\mathrm{j}\omega_1)^2+40\mathrm{j}\omega_1+1\,640=0\\&\Rightarrow(-41\omega_1{}^2+1\,640)+\mathrm{j}\omega_1(40-\omega_1{}^2)=0\\&\Rightarrow\omega_1=\sqrt{40}=2\sqrt{10}\ \text{〔rad/s〕}\quad\text{（答）}\quad\cdots\ (4)\end{aligned}
$$

が得られる。

### (2)

偏差の計算

$K_1=1$のとき，目標値$r(t)$から偏差$e(t)$までの伝達関数は

$$
\frac{E(s)}{R(s)}=\frac{1}{1+\dfrac{100}{s(s+1)(s+40)}}=\frac{s(s+1)(s+40)}{s(s+1)(s+40)+100}\quad\cdots\ (5)
$$

となる。ここで，$\omega=1$のときの周波数伝達関数の絶対値を求めるために，$s=\mathrm{j}\omega=\mathrm{j}$を(5)式に代入して計算すると

$$
\begin{aligned}\left|\frac{E(\mathrm{j})}{R(\mathrm{j})}\right|&=\left|\frac{\mathrm{j}(\mathrm{j}+1)(\mathrm{j}+40)}{\mathrm{j}(\mathrm{j}+1)(\mathrm{j}+40)+100}\right|=\left|\frac{\mathrm{j}(\mathrm{j}+1)(\mathrm{j}+40)}{59+39\mathrm{j}}\right|=\frac{\sqrt{2}\sqrt{1+40^2}}{\sqrt{59^2+39^2}}\\&=\frac{\sqrt{3\,202}}{\sqrt{3\,481+1\,521}}=\frac{\sqrt{3\,202}}{\sqrt{5\,002}}=0.80009\quad\cdots\ (6)\end{aligned}
$$

となり，偏差の振幅は0.800となる。

### (3)

補償器の名称

位相進み補償器

### (4)

補償器のゲイン特性の折れ線近似

$$
C(s)=10\times\frac{s+1}{s+10}=\frac{s+1}{\dfrac{s}{10}+1}
$$

の伝達関数より，次の周波数伝達関数

$$
C(\mathrm{j}\omega)=\frac{\mathrm{j}\omega+1}{\dfrac{\mathrm{j}\omega}{10}+1}
$$

のゲイン特性$20\log|C(\mathrm{j}\omega)|$を折れ線近似で求める。

分子については，$\omega=1$が折れ点周波数であり，$\omega<1$の範囲ではゲインは0〔dB〕，$\omega>1$の範囲では20〔dB/decade〕の勾配をもつ直線に近似できる。（図aを参照）

一方，分母については，$\omega=10$が折れ点周波数であり，$\omega<10$の範囲ではゲインは0〔dB〕，$\omega>10$の範囲では$-20$〔dB/decade〕の勾配をもつ直線に近似できる。（図aを参照）

![図a 分子と分母のゲイン特性の折れ線近似。分子はω=1まで0dB，以降は+20dB/decadeで上昇しω=10で20dB。分母はω=10まで0dB，以降は−20dB/decadeで低下しω=100で−20dB](/diagrams/questions/2010/2010-secondary-machine-control-q04-fig03.png)

$C(\mathrm{j}\omega)$のゲイン特性は，この二つの折れ線を合成したもので近似できるので，図bのように与えられる。

![図b 補償器のゲイン特性の折れ線近似。ω=1まで0dB，ω=1から10まで+20dB/decadeで上昇し，ω=10以上で20dB一定](/diagrams/questions/2010/2010-secondary-machine-control-q04-fig04.png)

### (5)

最も大きな特徴は，上記(4)のゲイン特性に示すように，一巡伝達特性（開ループ特性）の高周波域のゲインを高め，ゲイン交さ周波数を高周波域へシフトさせることにより，安定性を補償しつつ，速応性を改善できる。
