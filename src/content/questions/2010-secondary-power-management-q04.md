---
title: "2010年度 電力・管理 問4 誘導発電機の系統連系時の瞬時電圧低下"
year: 2010
examStage: "secondary"
subject: "power-management"
questionNumber: 4
topics: ["induction-machines","power-systems"]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_q01.pdf#page=7"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_a01.pdf#page=8"
sourceNote: "試験センター公開の問題PDF 7-8ページと公式標準解答PDF 8-9ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種二次試験，電力・管理の問4。誘導発電機の系統連系時の瞬時電圧低下の問題と公式標準解答。"
---

## 問題

図のような高圧配電系統で，誘導発電機を連系した際，次の問に答えよ。ただし，基準容量10〔MV・A〕におけるアルミ電線240〔$\mathrm{mm^2}$〕の％インピーダンスは1〔km〕当たり$2.9+\mathrm{j}7.1$〔％/km〕，アルミ電線120〔$\mathrm{mm^2}$〕の％インピーダンスは1〔km〕当たり$5.9+\mathrm{j}7.9$〔％/km〕とする。

![高圧配電系統図。配電用変電所の変圧器からアルミ電線240mm2×1.5km，アルミ電線120mm2×2.0kmの高圧配電線を経て，連系点に誘導発電機Gが接続されている。上位系統の％インピーダンスは2.5％，変圧器の％インピーダンスは7.5％（いずれもリアクタンス成分のみ，基準容量10MV・Aベース）。誘導発電機は400kW，力率0.8（系統からみて遅れ），拘束リアクタンスの％インピーダンスは20％（リアクタンス成分のみ，機器容量ベース）](/diagrams/questions/2010/2010-secondary-power-management-q04-fig01.png)

### (1)

基準容量10〔MV・A〕において，配電系統との連系点からみた系統側の％インピーダンスを$R_0+\mathrm{j} X_0$〔％〕とした場合，$R_0$，$X_0$の値をそれぞれ求めよ。

### (2)

基準容量10〔MV・A〕において，誘導発電機の拘束インピーダンスはリアクタンス成分のみとし，これを$X$〔％〕とした場合，$X$の値を求めよ。

### (3)

誘導発電機の連系によって発生する，配電系統との連系点における瞬時電圧低下率を求めよ。なお，配電系統との連系点から誘導発電機端までのインピーダンス及び誘導発電機の抵抗成分は無視する。

## 解答

### (1)

基準容量10〔MV・A〕にてインピーダンスを求めると

a．配電用変電所変圧器より上位側　$\mathrm{j}2.5$〔％〕

b．配電用変電所変圧器　$\mathrm{j}7.5$〔％〕

c．高圧配電線　アルミ240〔$\mathrm{mm^2}$〕×1.5〔km〕　$4.35+\mathrm{j}10.65$〔％〕

d．高圧配電線　アルミ120〔$\mathrm{mm^2}$〕×2.0〔km〕　$11.8+\mathrm{j}15.8$〔％〕

発電設備設置点から系統側の全インピーダンスはa～dの総和であり

$$
R_0+\mathrm{j} X_0=16.15+\mathrm{j}36.45
$$

すなわち　$R_0=16.2$〔％〕　$X_0=36.5$〔％〕

### (2)

誘導発電機の拘束リアクタンス$X$は

$$
X=20\times\frac{10\,000}{\dfrac{400}{0.8}}=400\ \text{〔％〕}
$$

### (3)

上位系統インピーダンスの背後電圧を$\dot{V}_{\mathrm{s}}$，誘導発電機連系前の端子点の電圧を$\dot{V}_{\mathrm{r}}$，連系後の端子点の電圧を$\dot{V}_{\mathrm{r}}'$，誘導発電機並列時の瞬時電圧変動分を$\varDelta  V$，連系後に系統に流れる電流を$\dot{I}$，誘導発電機の端子点からの系統側の全インピーダンスを$R_0+\mathrm{j} X_0$〔％〕とし，誘導発電機の拘束リアクタンスを$X$〔％〕とする。

以下の計算は記号はそのままp.u.値に置き換えて行う。

連系後の送り出し点の電圧$\dot{V}_{\mathrm{s}}$は次式で表される。

$$
\dot{V}_{\mathrm{s}}=\dot{I}(R_0+\mathrm{j} X_0)+\dot{I}\mathrm{j} X
$$

よって，

$$
\left|\dot{V}_{\mathrm{s}}\right|=\left|\dot{I}\right|\sqrt{R_0{}^2+(X_0+X)^2}
$$

連系による電圧変動分$\varDelta  V$は

$$
\varDelta  V=\left|\dot{V}_{\mathrm{r}}\right|-\left|\dot{V}_{\mathrm{r}}'\right|\quad\cdots\ (1)
$$

ここで連系前は

$$
\left|\dot{V}_{\mathrm{r}}\right|=\left|\dot{V}_{\mathrm{s}}\right|\quad\cdots\ (2)
$$

連系後は

$$
\left|\dot{V}_{\mathrm{r}}'\right|=\left|\dot{I}\right|X\quad\cdots\ (3)
$$

発電機並列時の発電設備設置点の電圧低下率$\varepsilon$は，(1)，(2)，(3)式より

$$
\begin{aligned}\varepsilon&=\frac{\varDelta  V}{\left|\dot{V}_{\mathrm{r}}\right|}\times100=\frac{\left|\dot{V}_{\mathrm{s}}\right|-\left|\dot{V}_{\mathrm{r}}'\right|}{\left|\dot{V}_{\mathrm{s}}\right|}\times100\\&=\frac{\left|\dot{I}\right|\sqrt{R_0^2+(X_0+X)^2}-\left|\dot{I}\right|X}{\left|\dot{I}\right|\sqrt{R_0^2+(X_0+X)^2}}\times100\\&=\frac{\sqrt{R_0^2+(X_0+X)^2}-X}{\sqrt{R_0^2+(X_0+X)^2}}\times100\\&=\frac{\sqrt{0.1615^2+(0.3645+4)^2}-4}{\sqrt{0.1615^2+(0.3645+4)^2}}\times100\\&=8.414\rightarrow8.41\ \text{〔％〕}\end{aligned}
$$
