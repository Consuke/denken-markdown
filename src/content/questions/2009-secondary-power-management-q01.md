---
title: "2009年度 電力・管理 問1 水車の有効落差と出力の関係"
year: 2009
examStage: "secondary"
subject: "power-management"
questionNumber: 1
topics: ["hydro-generation"]
sourceName: "一般財団法人 電気技術者試験センター 平成21年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20091129_ch_second_q01.pdf#page=3"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20091129_ch_second_a01.pdf#page=1"
sourceNote: "試験センター公開の問題PDF 3ページと公式標準解答PDF 1ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2009年度の電験二種二次試験，電力・管理の問1。水車の有効落差と出力の関係の問題と公式標準解答。"
---

## 問題

水車の案内羽根開度及び効率を一定とした場合に，次の問に答えよ。

### (1)

水車の出力$P$〔kW〕は有効落差$H$〔m〕の関数として表されるが，その関係を次に示す諸量を表す記号を用いて式で表せ。

水車効率を$\eta$〔％〕，水圧管の断面積を$A$〔$\mathrm{m^2}$〕，重力加速度を$g$〔$\mathrm{m/s^2}$〕，管路損失等による流速の低下を考慮した流速係数を$k$として用いること。

### (2)

(1)を用いて，有効落差100〔m〕，最大出力8 000〔kW〕の水力発電所が水位変化によって有効落差が81〔m〕に低下したときの最大出力を求めよ。

## 解答

### (1)

水車の出力と有効落差の関係

- 流水の速度$v$は

$$
v=k\sqrt{2gH}\ \text{〔m/s〕}
$$

- 水車の流量$Q$は

$$
Q=A\times v=A\times k\sqrt{2gH}\ \text{〔}\mathrm{m^3/s}\text{〕}
$$

- 水車の出力$P$は

$$
P=g\times Q\times H\times\frac{\eta}{100}\ \text{〔kW〕}
$$

- 上式に$Q$を代入すると

$$
\begin{aligned}P&=g\times Q\times H\times\frac{\eta}{100}=g\times A\times k\sqrt{2gH}\times H\times\frac{\eta}{100}\\&=\sqrt{2}\times A\times k\times\frac{\eta}{100}\times\sqrt{g}\times g\times\sqrt{H}\times H\\&=\sqrt{2}\times A\times k\times\frac{\eta}{100}\times g^{3/2}\times H^{3/2}\ \text{〔kW〕}\end{aligned}
$$

### (2)

(1)より水位変化前後の有効落差，最大出力を$H_1$，$P_1$及び$H_2$，$P_2$とすれば

$$
\frac{P_1}{P_2}=\left(\frac{H_1}{H_2}\right)^{3/2}
$$

であるから

$$
P_2=P_1\times\left(\frac{H_2}{H_1}\right)^{3/2}
$$

より

$$
P_2=8\,000\times\left(\frac{81}{100}\right)^{3/2}=5\,832\fallingdotseq5\,830\ \text{〔kW〕}
$$
