---
title: "2012年度 電力・管理 問1 揚水発電所の諸元計算"
year: 2012
examStage: "secondary"
subject: "power-management"
questionNumber: 1
topics: ["hydro-generation"]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_q01.pdf#page=3"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_a01.pdf#page=1"
sourceNote: "試験センター公開の問題PDF 3ページと公式標準解答PDF 1ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種二次試験，電力・管理の問1。揚水発電所の諸元計算の問題と公式標準解答。"
---

## 問題

1台のポンプ水車と発電電動機による揚水発電所について，次の問に答えよ。ただし，諸元は次のとおりとし，貯水池水位の変動に伴う有効落差の変化はないものとする。

| 項目 | 記号 | 数値 | 単位 |
| --- | :---: | ---: | :---: |
| 有効貯水池容量 | $V$ | $2\times10^6$ | 〔$\mathrm{m^3}$〕 |
| 満水時静落差 | $H$ | 150 | 〔m〕 |
| 発電時水路損失 | $H_{\mathrm{L}}$ | 10 | 〔m〕 |
| 重力加速度 | $g$ | 9.8 | 〔$\mathrm{m/s^2}$〕 |
| 水の密度 | $\rho$ | 1 000 | 〔$\mathrm{kg/m^3}$〕 |
| 主変圧器容量 | $T$ | 150 | 〔MV・A〕 |

| 項目 | 記号 | 数値 |
| --- | :---: | ---: |
| 電動機効率 | $\eta_{\mathrm{M}}$ | 0.97 |
| 発電機効率 | $\eta_{\mathrm{G}}$ | 0.95 |
| ポンプ効率 | $\eta_{\mathrm{P}}$ | 0.88 |
| 水車効率 | $\eta_{\mathrm{T}}$ | 0.90 |
| 電動機力率 | $\phi_{\mathrm{M}}$ | 1.00 |
| 発電機力率 | $\phi_{\mathrm{G}}$ | 0.80 |

### (1)

電動機の最大皮相電力を$S_{\mathrm{M}}$〔MV・A〕，電動機出力（ポンプ入力）を機械最大出力$P_{\mathrm{M}}$〔MW〕，電動機入力を$P_{\mathrm{Mi}}$〔MW〕，発電機容量を$S_{\mathrm{G}}$〔MV・A〕，発電機の最大出力を$P_{\mathrm{G}}$〔MW〕とした場合，次の関係式の$\boxed{\ \quad\ }$に当てはまる記号を答えよ。

- $P_{\mathrm{M}}=P_{\mathrm{Mi}}\times\boxed{\ \mathrm{A}\ }$
- $P_{\mathrm{Mi}}=\boxed{\ \mathrm{B}\ }\times\boxed{\ \mathrm{C}\ }$
- $P_{\mathrm{G}}=\boxed{\ \mathrm{D}\ }\times\boxed{\ \mathrm{E}\ }$

### (2)

さらに，発電機容量$S_{\mathrm{G}}$〔MV・A〕が電動機の最大皮相電力$S_{\mathrm{M}}$〔MV・A〕と同じとした場合，発電使用水量$Q_{\mathrm{G}}$〔$\mathrm{m^3/s}$〕を$P_{\mathrm{M}}$など与えられた記号を用いて表せ。

### (3)

(2)の条件において，$P_{\mathrm{M}}=100$〔MW〕の場合の発電使用水量$Q_{\mathrm{G}}$を計算せよ。

### (4)

(3)の条件において，有効貯水池容量をすべて使用するときの発電時間を計算せよ。

## 解答

### (1)

電動機出力（ポンプ入力）＝電動機入力×電動機効率　なので，

A

$$
P_{\mathrm{M}}=P_{\mathrm{Mi}}\times\boxed{\ \eta_{\mathrm{M}}\ }\quad\cdots\ (1)
$$

B又はC

$$
P_{\mathrm{Mi}}=\boxed{\ S_{\mathrm{M}}\ }\times\boxed{\ \phi_{\mathrm{M}}\ }\quad\cdots\ (2)
$$

D又はE

$$
P_{\mathrm{G}}=\boxed{\ S_{\mathrm{G}}\ }\times\boxed{\ \phi_{\mathrm{G}}\ }\quad\cdots\ (3)
$$

### (2)

$S_{\mathrm{G}}=S_{\mathrm{M}}$なので，上記3式から，$P_{\mathrm{G}}=\dfrac{\phi_{\mathrm{G}}P_{\mathrm{M}}}{\phi_{\mathrm{M}}\eta_{\mathrm{M}}}$

発電機出力と発電使用水量の関係から，

$$
P_{\mathrm{G}}=\eta_{\mathrm{T}}\eta_{\mathrm{G}}g\rho Q_{\mathrm{G}}(H-H_{\mathrm{L}})\times10^{-6}
$$

なので，

$$
Q_{\mathrm{G}}=\frac{\phi_{\mathrm{G}}P_{\mathrm{M}}\times10^6}{\eta_{\mathrm{T}}\eta_{\mathrm{G}}g\rho(H-H_{\mathrm{L}})\phi_{\mathrm{M}}\eta_{\mathrm{M}}}\quad\cdots\ (4)
$$

### (3)

(4)式で$P_{\mathrm{M}}=100$〔MW〕とすると，

$$
\begin{aligned}Q_{\mathrm{G}}&=\frac{0.8\times100\times10^6}{0.9\times0.95\times9.8\times1\,000\times(150-10)\times1.0\times0.97}\\&=70.3069\rightarrow70.3\ \text{〔}\mathrm{m^3/s}\text{〕}\end{aligned}
$$

### (4)

$$
\frac{V}{Q_{\mathrm{G}}}=\frac{2\,000\,000}{70.3}=28\,449\ \text{〔s〕}\rightarrow\text{約}28\,400\ \text{〔s〕}\quad\text{（又は約7時間54分）}
$$

なお，(4)は(1)～(3)の条件において計算することから，答は主変圧器容量$T$〔MV・A〕にはよらない。
