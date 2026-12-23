---
title: "2010年度 電力・管理 問3 2台の変圧器の並行運転と全日効率"
year: 2010
examStage: "secondary"
subject: "power-management"
questionNumber: 3
topics: ["transformers","parallel-operation"]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_q01.pdf#page=5"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_a01.pdf#page=5"
sourceNote: "試験センター公開の問題PDF 5-6ページと公式標準解答PDF 5-7ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。公式標準解答(1)の変圧器A・Bの短絡インピーダンスの式の分子は「P_B」と印刷されています（文意からは「P_S」）。原本の表記のまま転記しています。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種二次試験，電力・管理の問3。2台の変圧器の並行運転と全日効率の問題と公式標準解答。"
---

## 問題

表1に示す定格をもつ2台の変圧器を有する変電所がある。この変電所の全負荷$P$〔MW〕が表2に示すとおり変化するとき，次の問に答えよ。なお，負荷の力率は0.8で一定とする。

表1

| 項目 | 容量〔MV・A〕 | 電圧〔kV〕 | 短絡インピーダンス〔％〕 | 無負荷損〔kW〕 | 定格負荷時の負荷損〔kW〕 |
| --- | :---: | :---: | :---: | :---: | :---: |
| 変圧器A | 45 | 77/22 | 10（定格容量ベース） | 40 | 216 |
| 変圧器B | 30 | 77/22 | 10（定格容量ベース） | 30 | 144 |

表2

| No. | 時間帯 | 全負荷$P$〔MW〕 |
| :---: | :---: | :---: |
| ① | 0時から8時 | 12 |
| ② | 8時から12時 | 18 |
| ③ | 12時から20時 | 25 |
| ④ | 20時から24時 | 10 |

### (1)

2台の変圧器を並行運転した場合に，変圧器A及び変圧器Bがそれぞれ分担する負荷を$P_{\mathrm{A}}$〔MW〕，$P_{\mathrm{B}}$〔MW〕とする。$P_{\mathrm{A}}$，$P_{\mathrm{B}}$をそれぞれ変電所の全負荷$P$を用いて表せ。

### (2)

変圧器Aを1台運転したときの全損失を$P_{\mathrm{LA}}$〔kW〕，変圧器Bを1台運転したときの全損失を$P_{\mathrm{LB}}$〔kW〕，2台の変圧器を並行運転したときの全損失を$P_{\mathrm{LAB}}$〔kW〕とする。$P_{\mathrm{LA}}$，$P_{\mathrm{LB}}$，$P_{\mathrm{LAB}}$をそれぞれ変電所の全負荷$P$を用いて表せ。

### (3)

表2の①から④の各時間帯において，変電所の効率が最大となる変圧器の運転台数を求めよ。なお，1台運転となる場合は，運転対象の変圧器（A又はB）を示すこと。

### (4)

上記(3)で求めた方法で運転した場合について，変電所の全日効率$\eta_{\mathrm{d}}$〔％〕を求めよ。

## 解答

### (1)

基準容量を$P_{\mathrm{S}}=45$〔MV・A〕として，各変圧器の短絡インピーダンスを基準容量ベースに換算したものを$Z_{\mathrm{A}}$，$Z_{\mathrm{B}}$とすると，

$$
\begin{aligned}Z_{\mathrm{A}}&=\frac{P_{\mathrm{B}}}{45}\times10=\frac{45}{45}\times10=10\ \text{〔％〕}\\Z_{\mathrm{B}}&=\frac{P_{\mathrm{B}}}{30}\times10=\frac{45}{30}\times10=15\ \text{〔％〕}\end{aligned}
$$

したがって，$P_{\mathrm{A}}$，$P_{\mathrm{B}}$は以下のとおりとなる。

$$
\begin{aligned}P_{\mathrm{A}}&=\frac{Z_{\mathrm{B}}}{Z_{\mathrm{A}}+Z_{\mathrm{B}}}\times P=\frac{15}{10+15}\times P=0.6P\ \text{〔MW〕}\\P_{\mathrm{B}}&=\frac{Z_{\mathrm{A}}}{Z_{\mathrm{A}}+Z_{\mathrm{B}}}\times P=\frac{10}{10+15}\times P=0.4P\ \text{〔MW〕}\end{aligned}
$$

### (2)

$P_{\mathrm{LA}}$，$P_{\mathrm{LB}}$，$P_{\mathrm{LAB}}$は以下のとおりとなる。

$$
P_{\mathrm{LA}}=40+\left(\frac{P\times10^3}{45\times10^3\times0.8}\right)^2\times216=40+\frac{P^2\times216}{36^2}=40+\frac{P^2}{6}\ \text{〔kW〕}
$$

$$
P_{\mathrm{LB}}=30+\left(\frac{P\times10^3}{30\times10^3\times0.8}\right)^2\times144=30+\frac{P^2\times144}{24^2}=30+\frac{P^2}{4}\ \text{〔kW〕}
$$

$$
\begin{aligned}P_{\mathrm{LAB}}&=40+30+\left(\frac{P_{\mathrm{A}}\times10^3}{45\times10^3\times0.8}\right)^2\times216+\left(\frac{P_{\mathrm{B}}\times10^3}{30\times10^3\times0.8}\right)^2\times144\\&=70+\frac{(0.6P)^2}{6}+\frac{(0.4P)^2}{4}=70+\frac{3P^2}{50}+\frac{P^2}{25}\\&=70+\frac{P^2}{10}\ \text{〔kW〕}\end{aligned}
$$

### (3)

時間帯①の場合，$P=12$〔MW〕より，

$$
\begin{aligned}P_{\mathrm{LA}}&=40+\frac{12^2}{6}=64\ \text{〔kW〕}\\P_{\mathrm{LB}}&=30+\frac{12^2}{4}=66\ \text{〔kW〕}\\P_{\mathrm{LAB}}&=70+\frac{12^2}{10}=84.4\ \text{〔kW〕}\end{aligned}
$$

となり，$P_{\mathrm{LA}}$が最小となる。

時間帯②の場合，$P=18$〔MW〕より，

$$
\begin{aligned}P_{\mathrm{LA}}&=40+\frac{18^2}{6}=94\ \text{〔kW〕}\\P_{\mathrm{LB}}&=30+\frac{18^2}{4}=111\ \text{〔kW〕}\\P_{\mathrm{LAB}}&=70+\frac{18^2}{10}=102.4\ \text{〔kW〕}\end{aligned}
$$

となり，$P_{\mathrm{LA}}$が最小となる。

時間帯③の場合，$P=25$〔MW〕より，

$$
\begin{aligned}P_{\mathrm{LA}}&=40+\frac{25^2}{6}=144.167\ \text{〔kW〕}\\P_{\mathrm{LB}}&=30+\frac{25^2}{4}=186.25\ \text{〔kW〕}\end{aligned}
$$

（参考：この場合，変圧器Bは過負荷となるので，通常，変圧器B 1台運転は行わない。）

$$
P_{\mathrm{LAB}}=70+\frac{25^2}{10}=132.5\ \text{〔kW〕}
$$

となり，$P_{\mathrm{LAB}}$が最小となる。

時間帯④の場合，$P=10$〔MW〕より，

$$
\begin{aligned}P_{\mathrm{LA}}&=40+\frac{10^2}{6}=56.667\ \text{〔kW〕}\\P_{\mathrm{LB}}&=30+\frac{10^2}{4}=55\ \text{〔kW〕}\\P_{\mathrm{LAB}}&=70+\frac{10^2}{10}=80\ \text{〔kW〕}\end{aligned}
$$

となり，$P_{\mathrm{LB}}$が最小となる。

したがって，

- 時間帯①（0時から8時）は変圧器Aの1台運転
- 時間帯②（8時から12時）は変圧器Aの1台運転
- 時間帯③（12時から20時）は2台並行運転
- 時間帯④（20時から24時）は変圧器Bの1台運転

### (4)

変電所の全日効率$\eta_{\mathrm{d}}$〔％〕は，

$$
\begin{aligned}\eta_{\mathrm{d}}&=\frac{12\,000\times8+18\,000\times4+25\,000\times8+10\,000\times4}{12\,000\times8+18\,000\times4+25\,000\times8+10\,000\times4+64\times8+94\times4+132.5\times8+55\times4}\times100\\&=\frac{408\,000}{408\,000+512+376+1\,060+220}\times100=99.471\rightarrow99.5\ \text{〔％〕}\end{aligned}
$$
