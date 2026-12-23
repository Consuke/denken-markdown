---
title: "2010年度 機械・制御 問3 三相IGBTインバータの電流波形と平均値"
year: 2010
examStage: "secondary"
subject: "machine-control"
questionNumber: 3
topics: ["inverters"]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_q02.pdf#page=7"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_a01.pdf#page=15"
sourceNote: "試験センター公開の問題PDF 7-8ページと公式標準解答PDF 15-16ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種二次試験，機械・制御の問3。三相IGBTインバータの電流波形と平均値の問題と公式標準解答。"
---

## 問題

図1に示すように，三相IGBTインバータで負荷に電流を供給する動作を考える。図2に直流中間点Eを基準としたa相の出力電圧$v_{\mathrm{a}}$，及び負荷電流$i_{\mathrm{a}}$の波形を示す。この図のように，インバータは1パルス運転でも負荷電流$i_{\mathrm{a}}$は正弦波とみなすことができるとする。このとき，次の問に答えよ。

![図1 三相インバータと負荷。中間点Eを接地した直流電源に，IGBTと逆並列ダイオードからなる三相ブリッジを接続し，負荷に電流を供給する。a相上アームのIGBTはQ1，ダイオードはD1で，ゲート信号GON，電流iQ，iD，出力電圧va，負荷電流iaを示す](/diagrams/questions/2010/2010-secondary-machine-control-q03-fig01.png)

![図2 直流中間点Eを基準としたa相の出力電圧va，及び負荷電流iaの波形（負荷電流は正弦波，遅れ力率角φの場合）。vaは0〜πで正，π〜2πで負の方形波，iaはφだけ遅れた正弦波](/diagrams/questions/2010/2010-secondary-machine-control-q03-fig02.png)

### (1)

負荷の力率（基本波力率，以下同じ）が遅れ0.866（$\cos\dfrac{\pi}{6}$）及び遅れ0（$\cos\dfrac{\pi}{2}$）の二つの場合を考える。図3に示すように，a相上アームのIGBT（$\mathrm{Q_1}$）に与えられるゲート信号$\mathrm{G_{ON}}$のオンのタイミングに合わせて，a相の負荷電流$i_{\mathrm{a(0.866)}}$及び$i_{\mathrm{a(0)}}$が流れる。このとき，図3と同じ図が答案用紙に印刷されているので，負荷力率が遅れ0.866及び遅れ0の場合に流れるIGBT（$\mathrm{Q_1}$）及びその逆並列ダイオード（$\mathrm{D_1}$）の電流$i_{\mathrm{Q(0.866)}}$，$i_{\mathrm{D(0.866)}}$，$i_{\mathrm{Q(0)}}$及び$i_{\mathrm{D(0)}}$の波形を太線で明確に描け。

![図3 a相上アームのIGBT（Q1）ゲート信号及び各部の電流波形。負荷の力率が遅れ0.866の場合と遅れ0の場合について，ゲート信号GONと負荷電流iaの波形を示し，iQとiDの波形を描き込む欄がある](/diagrams/questions/2010/2010-secondary-machine-control-q03-fig03.png)

### (2)

a相の負荷電流$i_{\mathrm{a}}$の実効値が100〔A〕であったとする。負荷の力率が遅れ0.866の場合におけるIGBT（$\mathrm{Q_1}$）電流の平均値$I_{\mathrm{Q(0.866)}}$〔A〕，及び負荷の力率が遅れ0の場合におけるダイオード（$\mathrm{D_1}$）電流の平均値$I_{\mathrm{D(0)}}$〔A〕を求めよ。

## 解答

### (1)

負荷の力率が遅れ0.866（$\cos\dfrac{\pi}{6}$）及び0（$\cos\dfrac{\pi}{2}$）の場合の波形は次のようになる。

![負荷の力率が遅れ0.866の場合の波形。iQはπ/6からπまで負荷電流iaと同じ波形で流れ，iDは0からπ/6まで（2πから次の周期も同様に）負荷電流の負の部分を反転した波形で流れる](/diagrams/questions/2010/2010-secondary-machine-control-q03-fig04.png)

![負荷の力率が遅れ0の場合の波形。iQはπ/2からπまで負荷電流iaと同じ波形で流れ，iDは0からπ/2まで（2πから次の周期も同様に）負荷電流の負の部分を反転した波形で流れる](/diagrams/questions/2010/2010-secondary-machine-control-q03-fig05.png)

### (2)

a相の負荷電流$i_{\mathrm{a}}$は，その実効値が100〔A〕であるので，力率角を$\varphi$〔rad〕とすれば，次のように表される。

$$
i_{\mathrm{a}}=100\sqrt{2}\sin(\omega t-\varphi)\ \text{〔A〕}
$$

このとき，IGBT電流の平均値$I_{\mathrm{Q}}$，及びダイオード電流の平均値$I_{\mathrm{D}}$は，$\omega t=\theta$と置き換えると，次式で表される。

$$
I_{\mathrm{Q}}=\frac{1}{2\pi}\int_{\varphi}^{\pi}i_{\mathrm{a}}\mathrm{d}\theta\ \text{〔A〕}
$$

$$
I_{\mathrm{D}}=\frac{1}{2\pi}\int_{0}^{\varphi}(-i_{\mathrm{a}})\mathrm{d}\theta\ \text{〔A〕}
$$

なお，ダイオード電流の平均値$I_{\mathrm{D}}$を求める計算で電流を$-i_{\mathrm{a}}$としているのは，負荷電流$i_{\mathrm{a}}$とダイオード電流$i_{\mathrm{D}}$の向きを逆向きとしているためである。

したがって，負荷の力率が遅れ0.866の場合のIGBT電流の平均値$I_{\mathrm{Q(0.866)}}$は，

$$
\begin{aligned}I_{\mathrm{Q(0.866)}}&=\frac{1}{2\pi}\int_{\frac{\pi}{6}}^{\pi}i_{\mathrm{a}}\mathrm{d}\theta=\frac{1}{2\pi}\times100\sqrt{2}\left[-\cos\left(\theta-\frac{\pi}{6}\right)\right]_{\frac{\pi}{6}}^{\pi}=-\frac{100\sqrt{2}}{2\pi}\left[\cos\frac{5\pi}{6}-\cos0\right]\\&=-\frac{100\sqrt{2}}{2\pi}\left[-\frac{\sqrt{3}}{2}-1\right]=\frac{100\sqrt{2}}{2\pi}\times\frac{\sqrt{3}+2}{2}=42.000\rightarrow42.0\ \text{〔A〕}\end{aligned}
$$

また，負荷の力率が遅れ0の場合のダイオード電流の平均値$I_{\mathrm{D(0)}}$は，

$$
\begin{aligned}I_{\mathrm{D(0)}}&=\frac{1}{2\pi}\int_{0}^{\frac{\pi}{2}}(-i_{\mathrm{a}})\mathrm{d}\theta=\frac{1}{2\pi}\times100\sqrt{2}\left[\cos\left(\theta-\frac{\pi}{2}\right)\right]_{0}^{\frac{\pi}{2}}=\frac{100\sqrt{2}}{2\pi}\left[\cos0-\cos\left(-\frac{\pi}{2}\right)\right]\\&=\frac{100\sqrt{2}}{2\pi}[1-0]=22.508\rightarrow22.5\ \text{〔A〕}\end{aligned}
$$

となる。
