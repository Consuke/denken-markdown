---
title: "2011年度 電力・管理 問5 電力系統の周波数変動"
year: 2011
examStage: "secondary"
subject: "power-management"
questionNumber: 5
topics: ["power-systems"]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_q01.pdf#page=7"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_a01.pdf#page=7"
sourceNote: "試験センター公開の問題PDF 7-8ページと公式標準解答PDF 7-8ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種二次試験，電力・管理の問5。電力系統の周波数変動の問題と公式標準解答。"
---

## 問題

電力系統の周波数変動に関し，次の問に答えなさい。

### (1)

文中のA，B，C及びDの記号を付した空欄に当てはまる適切な語句を答案用紙に記入しなさい。

電力系統の周波数変動は，同期発電機における回転子の速度変動によって生じるが，回転子の速度は，原動機からの機械入力エネルギーと系統負荷への電気出力エネルギーとの不均衡によって変動する。例えば，入力エネルギーが出力エネルギーを上回った場合，発電機の回転子は$\boxed{\ \mathrm{A}\ }$され，これにより系統周波数は$\boxed{\ \mathrm{B}\ }$する。

電力系統の発電機は，回転速度が変動すると，$\boxed{\ \mathrm{C}\ }$の働きにより原動機の機械入力を調節し，回転速度の変動を抑制しようとする機能がある。

一方，系統負荷は，周波数が上昇すると消費電力が$\boxed{\ \mathrm{D}\ }$する性質がある。

この，双方の作用により発電機の回転子のエネルギー不均衡は解消されて，電力系統の周波数は定常状態になる。

### (2)

周波数変動$\varDelta  f$に対して，系統の発電電力が$\varDelta  P_{\mathrm{G}}$だけ調整されて定常状態になるとすれば，$\varDelta  f$と$\varDelta  P_{\mathrm{G}}$は(1)式の直線特性で表される。

$$
\varDelta  P_{\mathrm{G}}=-K_{\mathrm{G}}\cdot\varDelta  f\quad\cdots\ (1)
$$

ここで，$K_{\mathrm{G}}$を発電機の周波数特性定数といい，電力変化量を並列発電機の定格容量の和に対する百分率〔％〕で表した$\%K_{\mathrm{G}}$の値は，わが国の電力系統では0.7～1.2〔% MW/0.1Hz〕程度である。

周波数が$\varDelta  f$変動すると，系統負荷の消費電力が$\varDelta  P_{\mathrm{L}}$変動するものとすれば，$\varDelta  f$と$\varDelta  P_{\mathrm{L}}$は(2)式の直線特性で近似的に表される。

$$
\varDelta  P_{\mathrm{L}}=K_{\mathrm{L}}\cdot\varDelta  f\quad\cdots\ (2)
$$

ここで，$K_{\mathrm{L}}$を負荷の周波数特性定数といい，電力変化量を系統の総負荷容量に対する百分率〔％〕で表した$\%K_{\mathrm{L}}$の値は，わが国の電力系統では0.2～0.4〔% MW/0.1Hz〕程度である。

ある電力系統において，並列発電機の$\%K_{\mathrm{G}}$が1.0〔% MW/0.1Hz〕であり，系統負荷の$\%K_{\mathrm{L}}$が0.2〔% MW/0.1Hz〕であるとする。この系統の総発電容量の5〔％〕の発電機が脱落した場合，残りの発電機で出力調整し，負荷電力が変動して安定状態になったときの系統周波数〔Hz〕を求めなさい。ただし，脱落前の系統周波数を50.0〔Hz〕とし，答の数値は小数点以下第3位までを求めることとする。

## 解答

### (1)

A：加速

B：上昇

C：ガバナ（調速機）

D：増加

### (2)

図のように，電源と発電機の総発電電力$P_{\mathrm{G}}+\varDelta  P$と，負荷電力$P_{\mathrm{L}}$とが均衡している状態から，$\varDelta  P$が脱落して周波数が$\varDelta  f$低下したことにより，電源の発電電力が$P_{\mathrm{G}}+K_{\mathrm{G}}\cdot\varDelta  f$に増加し，負荷電力が$P_{\mathrm{L}}-K_{\mathrm{L}}\cdot\varDelta  f$に減少して，発電電力と負荷電力が均衡したとする。

発電機脱落前

![発電機脱落前の系統図。電源の発電電力PGと発電機Gの出力ΔPが負荷PLに供給される](/diagrams/questions/2011/2011-secondary-power-management-q05-fig01.png)

発電機脱落後

![発電機脱落後の系統図。スイッチSWが開いて発電機GのΔPが脱落し，電源の発電電力PG+KG・Δfが負荷PL−KL・Δfに供給される](/diagrams/questions/2011/2011-secondary-power-management-q05-fig02.png)

上記条件より，

$$
P_{\mathrm{G}}+\varDelta  P=P_{\mathrm{L}}\quad\cdots\ (1)
$$

$$
P_{\mathrm{G}}+K_{\mathrm{G}}\cdot\varDelta  f=P_{\mathrm{L}}-K_{\mathrm{L}}\cdot\varDelta  f\quad\cdots\ (2)
$$

(1)式を(2)式に代入して，

$$
K_{\mathrm{G}}\cdot\varDelta  f=\varDelta  P-K_{\mathrm{L}}\cdot\varDelta  f
$$

$$
\varDelta  f=\frac{\varDelta  P}{(K_{\mathrm{G}}+K_{\mathrm{L}})}\quad\cdots\ (3)
$$

(3)式に$\varDelta  P=5$〔% MW〕，$K_{\mathrm{G}}=1.0$〔% MW/0.1Hz〕，$K_{\mathrm{L}}=0.2$〔% MW/0.1Hz〕を代入して，

$$
\begin{aligned}\varDelta  f&=\frac{5}{(1.0+0.2)}=4.166\ \text{〔}\times0.1\mathrm{Hz}\text{〕}\\&=0.417\ \text{〔Hz〕}\end{aligned}
$$

脱落後，発電電力と負荷電力が均衡する周波数は，

$$
\begin{aligned}50.0-\varDelta  f&=50.0-0.417\\&=49.583\ \text{〔Hz〕}\end{aligned}
$$

【参考】電源と負荷の周波数特性

![電源と負荷の周波数特性。横軸は電力P，縦軸は周波数f。右下がりの電源特性が電源脱落によりΔPだけ左に移動し，右上がりの負荷特性との均衡点が周波数f0からΔf低下する。このとき電源はKG・Δf増加し，負荷はKL・Δf減少する](/diagrams/questions/2011/2011-secondary-power-management-q05-fig03.png)
