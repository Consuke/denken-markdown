---
title: "2011年度 電力・管理 問6 送電端負荷率と損失係数"
year: 2011
examStage: "secondary"
subject: "power-management"
questionNumber: 6
topics: ["transmission","load-characteristics"]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_q01.pdf#page=9"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_a01.pdf#page=9"
sourceNote: "試験センター公開の問題PDF 9ページと公式標準解答PDF 9ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種二次試験，電力・管理の問6。送電端負荷率と損失係数の問題と公式標準解答。"
---

## 問題

ある負荷に電力を供給している送電線の送電端電力のパターンが図のとおりであるとする（電力，時間は基準化してある）。この送電線の単位電力当たりの送電損失を$R$とするとき，次の問に答えなさい。

ただし，送電損失は抵抗分のみとし，送電端電圧，送電端力率は一定とする。

![送電端電力のパターンを示す棒グラフ。時間1，2，3，4，5に対して電力はそれぞれ1，3，5，4，2](/diagrams/questions/2011/2011-secondary-power-management-q06-fig01.png)

### (1)

次の各値を求めよ。

a．送電端負荷率

b．損失係数

### (2)

一般に，kWh損失率（ある期間の送電損失率）とkW損失率（その期間の最大電力時の送電損失率）の比は，損失係数と送電端負荷率の比に等しいことを示せ。

## 解答

### (1)

a．

$$
\text{送電端負荷率}=\frac{\text{平均送電端電力}}{\text{最大送電端電力}}=\frac{\dfrac{(1+3+5+4+2)}{5}}{5}=0.6
$$

b．

$$
\text{損失係数}=\frac{\text{平均損失電力}}{\text{最大損失電力}}=\frac{\dfrac{(1^2+3^2+5^2+4^2+2^2)R}{5}}{5^2R}=\frac{11R}{25R}=0.44
$$

### (2)

$$
\begin{aligned}\frac{\text{kWh損失率}}{\text{kW損失率}}&=\frac{\text{損失電力量}/\text{送電端電力量}}{\text{最大損失電力}/\text{最大送電端電力}}\\&=\frac{\text{平均損失電力}/\text{平均送電端電力}}{\text{最大損失電力}/\text{最大送電端電力}}\\&=\frac{\text{平均損失電力}/\text{最大損失電力}}{\text{平均送電端電力}/\text{最大送電端電力}}\\&=\frac{\text{損失係数}}{\text{送電端負荷率}}\end{aligned}
$$
