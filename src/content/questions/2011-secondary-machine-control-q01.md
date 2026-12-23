---
title: "2011年度 機械・制御 問1 三相かご形誘導電動機のトルクと逆相制動"
year: 2011
examStage: "secondary"
subject: "machine-control"
questionNumber: 1
topics: ["induction-machines"]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_q02.pdf#page=3"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_a01.pdf#page=10"
sourceNote: "試験センター公開の問題PDF 3ページと公式標準解答PDF 10-11ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種二次試験，機械・制御の問1。三相かご形誘導電動機のトルクと逆相制動の問題と公式標準解答。"
---

## 問題

定格電圧200〔V〕，定格周波数50〔Hz〕，4極の三相かご形誘導電動機がある。L形等価回路の一次巻線抵抗$r_1=0.1$〔Ω〕，一次漏れリアクタンス$x_1=0.3$〔Ω〕，二次巻線抵抗の一次側換算値$r_2'=0.15$〔Ω〕，二次漏れリアクタンスの一次側換算値$x_2'=0.4$〔Ω〕である。誘導電動機を定格電圧，定格周波数の三相交流電源に接続して運転するとき，次の問に答えよ。ただし，励磁電流による電圧降下と鉄損は無視できるものとする。

### (1)

滑りが$s=0.05$のときのトルク$T$〔N・m〕を求めよ。

### (2)

最大トルクが得られる滑り$s_{\mathrm{max}}$を求めよ。

### (3)

誘導電動機が同期速度で回転しているものとする。三相交流電源のうち2線を入れ替えて逆相制動を行うとき，静止するまでの間で制動トルクが最大となる回転速度を求めよ。

### (4)

上記(3)で2線を入れ替えた直後の制動トルクを求めよ。

## 解答

### (1)

二次電流の一次側換算値は，

$$
\begin{aligned}I_2'&=\frac{V_1}{\sqrt{\left(r_1+\dfrac{r_2'}{s}\right)^2+(x_1+x_2')^2}}=\frac{\dfrac{200}{\sqrt{3}}}{\sqrt{\left(0.1+\dfrac{0.15}{0.05}\right)^2+(0.3+0.4)^2}}\\&=\frac{115.47}{\sqrt{3.1^2+0.7^2}}=36.333\ \text{〔A〕}\end{aligned}
$$

である。ここで，$V_1$は相電圧実効値とする。

これより，トルクは

$$
T=\frac{P_{\mathrm{m}}}{\omega_{\mathrm{m}}}=\frac{3}{\dfrac{2\pi f}{p}}I_2'^2\frac{r_2'}{s}=\frac{3}{50\pi}\times36.333^2\times\frac{0.15}{0.05}=75.673\rightarrow75.7\ \text{〔N・m〕}
$$

となる。ここで，$p$は極対数とする。

### (2)

トルクは，

$$
T=\frac{3}{\dfrac{2\pi f}{p}}I_2'^2\frac{r_2'}{s}=\frac{3}{\dfrac{2\pi f}{p}}\frac{V_1{}^2}{\left(r_1+\dfrac{r_2'}{s}\right)^2+(x_1+x_2')^2}\frac{r_2'}{s}
$$

であるので，最大トルクを得るには，$\dfrac{\partial T}{\partial s}=0$となる滑り$s$を求めればよく，

$$
\begin{aligned}&\frac{\partial}{\partial s}\left[\frac{3}{\dfrac{2\pi f}{p}}\frac{V_1{}^2}{\left(r_1+\dfrac{r_2'}{s}\right)^2+(x_1+x_2')^2}\frac{r_2'}{s}\right]\\&=-\frac{3r_2'V_1{}^2}{\dfrac{2\pi f}{p}}\frac{r_1{}^2+(x_1+x_2')^2-\left(\dfrac{r_2'}{s}\right)^2}{\left[s\left(r_1+\dfrac{r_2'}{s}\right)^2+s(x_1+x_2')^2\right]^2}=0\end{aligned}
$$

したがって，

$$
r_1{}^2+(x_1+x_2')^2=\left(\frac{r_2'}{s}\right)^2
$$

$$
s_{\mathrm{max}}=\frac{r_2'}{\sqrt{r_1{}^2+(x_1+x_2')^2}}=\frac{0.15}{\sqrt{0.1^2+(0.3+0.4)^2}}=0.21213\rightarrow0.212
$$

### (3)

逆相制動を開始する前の回転速度（同期速度）は，1 500〔$\mathrm{min^{-1}}$〕であり，徐々に減速して0〔$\mathrm{min^{-1}}$〕になる。2線を入れ替えた場合，回転磁界の回転方向と回転子の回転方向は逆であるので，このときの滑りは，

$$
s=\frac{n_0-n_2}{n_0}=\frac{1\,500-(-1\,500)}{1\,500}=2
$$

であり，0〔$\mathrm{min^{-1}}$〕のときは，$s=1$となる。

上記(2)より，最大トルクが得られる滑りは，$s_{\mathrm{max}}=0.212$であるが，このとき回転子は既に逆回転していることになる。滑りが1～2の範囲で最大のトルクが得られるのは，$s=1$であり，回転子の回転速度が0〔$\mathrm{min^{-1}}$〕のときに制動トルクが最大になる。

### (4)

同期速度で回転しているとき，滑りは$s=2$であるので二次電流の一次側換算値は，

$$
\begin{aligned}I_2'&=\frac{V_1}{\sqrt{\left(r_1+\dfrac{r_2'}{s}\right)^2+(x_1+x_2')^2}}=\frac{\dfrac{200}{\sqrt{3}}}{\sqrt{\left(0.1+\dfrac{0.15}{2}\right)^2+(0.3+0.4)^2}}\\&=\frac{115.47}{\sqrt{0.175^2+0.7^2}}=160.03\ \text{〔A〕}\end{aligned}
$$

であり，このときのトルクは，

$$
T=\frac{P_{\mathrm{m}}}{\omega_{\mathrm{m}}}=\frac{3}{\dfrac{2\pi f}{p}}I_2'^2\frac{r_2'}{s}=\frac{3}{50\pi}\times160.03^2\times\frac{0.15}{2}=36.701\rightarrow36.7\ \text{〔N・m〕}
$$
