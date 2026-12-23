---
title: "2012年度 機械・制御 問3 単相PWM制御電圧形インバータの系統連系"
year: 2012
examStage: "secondary"
subject: "machine-control"
questionNumber: 3
topics: ["inverters"]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_q02.pdf#page=7"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_a01.pdf#page=14"
sourceNote: "試験センター公開の問題PDF 7-8ページと公式標準解答PDF 14ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種二次試験，機械・制御の問3。単相PWM制御電圧形インバータの系統連系の問題と公式標準解答。"
---

## 問題

図1に示す単相PWM制御電圧形インバータは，定格交流電流30〔A〕，直流電圧$E_{\mathrm{d}}=150$〔V〕であり，リアクタンス$X=0.4$〔Ω〕のリアクトル（抵抗は，無視できるものとする。）を介して電圧$V_{\mathrm{L}}=100$〔V〕の交流電源に連系している。このインバータに次の信号$s$

$$
s=K\sin(\omega t+\phi)
$$

を入力したとき，インバータにおける出力交流電圧の基本波瞬時値$v_{\mathrm{v}}$は，次になるものとする。

$$
v_{\mathrm{v}}=E_{\mathrm{d}}\cdot K\sin(\omega t+\phi)\ \text{〔V〕}
$$

ここで，

- $K$：変調率（$0\leqq K\leqq1$）（1まで可能なものとする。）
- $\omega$：交流電源の角周波数
- $\phi$：交流電源電圧の位相を基準とした$v_{\mathrm{v}}$の位相角

![図1 単相PWM制御電圧形インバータ。直流電圧Edの単相ブリッジインバータの出力vvが，リアクトルXを介して出力端子から交流電源vL=√2VLsinωtに接続され，信号s=Ksin(ωt+φ)をPWM回路に入力してゲート信号を得る](/diagrams/questions/2012/2012-secondary-machine-control-q03-fig01.png)

このインバータで交流電流$i$を出力したときの動作について次の問に答えよ。ただし，高調波は考えないものとする。

### (1)

フェーザで表したインバータ出力電流$\dot{I}$，交流電源電圧$V_{\mathrm{L}}$（位相の基準としているので実数で表示）及び$X$を用いて，インバータ出力電圧$\dot{V}_{\mathrm{v}}$を求める式を示せ。

### (2)

このインバータが図1に示す出力端子において3〔kW〕の有効電力を力率1で出力している。このとき，次の値を求めよ。

a．$\dot{V}_{\mathrm{v}}$の大きさ$V_{\mathrm{v}}$〔V〕（実効値）

b．$K$

c．$\tan\phi$

### (3)

このインバータを力率1以外でも運転するものとする。出力電流$\dot{I}$を実数分$I_{\mathrm{P}}$と虚数分$I_{\mathrm{Q}}$とに分けて$\dot{I}=I_{\mathrm{P}}+\mathrm{j} I_{\mathrm{Q}}$と表す。$I_{\mathrm{P}}$，$I_{\mathrm{Q}}$，$V_{\mathrm{L}}$及び$X$を用いて$V_{\mathrm{v}}$〔V〕の値を求める式を示せ（絶対値の記号を付けただけでは不可。その値を求める式とする。）。

### (4)

$I_{\mathrm{P}}$及び$I_{\mathrm{Q}}$の出力可能な範囲は，図2の網掛け範囲となる。$\dot{I}$の大きさ（実効値）$I$〔A〕は，定格電流である30〔A〕に制限される。$I_{\mathrm{P}}$は，インバータとして正の範囲（零を含む）に限定している。このほか，上記(3)の$V_{\mathrm{v}}$の値を求める式で，$V_{\mathrm{v}}$が$K=1$のときの値$\dfrac{E_{\mathrm{d}}}{\sqrt{2}}$〔V〕に制限されることによっても電流の範囲が制限される。$I_{\mathrm{P}}=0$〔A〕における$I_{\mathrm{Q}}$の最小値$I_{\mathrm{Qmin}}$〔A〕の値を求めよ。

![図2 横軸IP，縦軸IQの電流の出力可能範囲。半径30Aの右半円のうち，縦軸上のIQminを通るほぼ水平な曲線より上側が網掛けされている](/diagrams/questions/2012/2012-secondary-machine-control-q03-fig02.png)

## 解答

### (1)

次の式となる。

$$
\dot{V}_{\mathrm{v}}=V_{\mathrm{L}}+\mathrm{j} X\cdot\dot{I}
$$

### (2)

出力電力3〔kW〕，$V_{\mathrm{L}}=100$〔V〕，力率1なので，$\dot{I}$は大きさ30〔A〕で位相角0〔°〕である。

したがって

$$
\dot{V}_{\mathrm{v}}=V_{\mathrm{L}}+\mathrm{j} X\cdot\dot{I}=100+\mathrm{j}0.4\times30=100+\mathrm{j}12
$$

a．$V_{\mathrm{v}}=\sqrt{100^2+12^2}=100.71\rightarrow101$〔V〕

b．$K=V_{\mathrm{v}}\dfrac{\sqrt{2}}{E_{\mathrm{d}}}=100.71\times\dfrac{1.4142}{150}=0.94949\rightarrow0.949$

c．$\tan\phi=\dfrac{12}{100}=0.120$

### (3)

上記(1)で得られた式に$\dot{I}=I_{\mathrm{P}}+\mathrm{j} I_{\mathrm{Q}}$を代入し

$$
\dot{V}_{\mathrm{v}}=V_{\mathrm{L}}+\mathrm{j} X(I_{\mathrm{P}}+\mathrm{j} I_{\mathrm{Q}})=V_{\mathrm{L}}-X\cdot I_{\mathrm{Q}}+\mathrm{j} X\cdot I_{\mathrm{P}}
$$

したがって

$$
V_{\mathrm{v}}=\sqrt{(V_{\mathrm{L}}-X\cdot I_{\mathrm{Q}})^2+(X\cdot I_{\mathrm{P}})^2}
$$

（$V_{\mathrm{v}}=\left|V_{\mathrm{L}}+\mathrm{j} X\cdot\dot{I}\right|$，$V_{\mathrm{v}}=\left|V_{\mathrm{L}}-X\cdot I_{\mathrm{Q}}+\mathrm{j} X\cdot I_{\mathrm{P}}\right|$など，絶対値のままでは不可。）

### (4)

$V_{\mathrm{v}}$の範囲から

$$
\sqrt{(V_{\mathrm{L}}-X\cdot I_{\mathrm{Q}})^2+(X\cdot I_{\mathrm{P}})^2}\leqq\frac{E_{\mathrm{d}}}{\sqrt{2}}
$$

$I_{\mathrm{P}}=0$として次の解が得られる。

$$
I_{\mathrm{Qmin}}=\frac{V_{\mathrm{L}}-\dfrac{E_{\mathrm{d}}}{\sqrt{2}}}{X}=\frac{100-\dfrac{150}{\sqrt{2}}}{0.4}=-15.165\rightarrow-15.2\ \text{〔A〕}
$$
