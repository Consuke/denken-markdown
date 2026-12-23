---
title: "2010年度 機械・制御 問1 三相突発短絡試験による同期発電機の定数測定"
year: 2010
examStage: "secondary"
subject: "machine-control"
questionNumber: 1
topics: ["synchronous-machines","measurement"]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_q02.pdf#page=3"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20101128_ch_second_a01.pdf#page=12"
sourceNote: "試験センター公開の問題PDF 3-4ページと公式標準解答PDF 12-13ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種二次試験，機械・制御の問1。三相突発短絡試験による同期発電機の定数測定の問題と公式標準解答。"
---

## 問題

三相突発短絡試験による円筒界磁形同期発電機の定数測定法に関して，次の問に答えよ。

### (1)

三相突発短絡試験による定数測定法とは，同期発電機を無負荷定格回転速度で運転し，電機子定格電圧の15～30％の電圧が発生した状態で電機子端子三相を開閉器で突発短絡し，電機子電流及び界磁電流の変化をオシログラフで記録し，直軸初期過渡リアクタンス，直軸過渡リアクタンス，短絡初期過渡時定数及び短絡過渡時定数を求める方法である。

無負荷で電圧が発生している同期発電機の端子を三相突発短絡させた場合の突発短絡相電流$i_{\mathrm{ph}}$は次式で表され，交流分の振幅は大きな初期過渡状態から時間の経過とともに減衰して過渡状態を経て持続短絡状態になる。

$$
i_{\mathrm{ph}}=\left[\left(\boxed{\ \mathrm{A}\ }\right)\exp\left(\frac{-t}{T_{\mathrm{d}}''}\right)+\left(\boxed{\ \mathrm{B}\ }\right)\exp\left(\frac{-t}{T_{\mathrm{d}}'}\right)+\left(\boxed{\ \mathrm{C}\ }\right)\right]\cos(\omega t-\alpha)+i_{\mathrm{dc}}
$$

ここで，$T_{\mathrm{d}}''$：短絡初期過渡時定数，$T_{\mathrm{d}}'$：短絡過渡時定数，$\omega$：$2\pi f$（$f$は周波数），$t$：時間，$\alpha$：短絡瞬時の電圧の位相角，$i_{\mathrm{dc}}$：過渡直流電流

上記の突発短絡相電流の交流分の振幅のA，B及びCの式を直軸初期過渡リアクタンス$X_{\mathrm{d}}''$，直軸過渡リアクタンス$X_{\mathrm{d}}'$，直軸同期リアクタンス$X_{\mathrm{d}}$及び短絡前の電機子相電圧（波高値）$E_0$を用いて示しなさい。

### (2)

突発短絡相電流$i_{\mathrm{ph}}$の交流分に関して，振幅の減衰曲線を振幅の第1項，第2項及び第3項の時間特性が判るように図で示しなさい。図を答案用紙に書き写して答えよ。さらに，直軸初期過渡リアクタンス$X_{\mathrm{d}}''$及び直軸過渡リアクタンス$X_{\mathrm{d}}'$の算出式を$E_0$，A，B及びCを用いて示しなさい。

![減衰曲線を描き込む図。縦軸は電流の交流分の振幅で，0から順にC，B，Aの大きさの区間が示され，横軸は時間t](/diagrams/questions/2010/2010-secondary-machine-control-q01-fig01.png)

## 解答

### (1)

突発短絡相電流$i_{\mathrm{ph}}$の交流分に関して，振幅の第1項，第2項に相当する部分は過渡交流分を表し，$T_{\mathrm{d}}''\ll T_{\mathrm{d}}'$であるから短絡瞬時の値は$X_{\mathrm{d}}''$によって制限され，時定数$T_{\mathrm{d}}''$で急速に減衰し，ついで，$X_{\mathrm{d}}'$によって制限され，時定数$T_{\mathrm{d}}'$で次第に減衰する。第3項に相当する部分は持続短絡電流で$X_{\mathrm{d}}$で制限され最後にこの値に落ちつく。したがって，突発短絡相電流$i_{\mathrm{ph}}$の交流分の振幅のA，B及びCは次の式で表される。

$$
\begin{aligned}\mathrm{A}&=\frac{E_0}{X_{\mathrm{d}}''}-\frac{E_0}{X_{\mathrm{d}}'}\\\mathrm{B}&=\frac{E_0}{X_{\mathrm{d}}'}-\frac{E_0}{X_{\mathrm{d}}}\\\mathrm{C}&=\frac{E_0}{X_{\mathrm{d}}}\end{aligned}
$$

### (2)

突発短絡相電流$i_{\mathrm{ph}}$の交流分の振幅の減衰曲線を示す。

![突発短絡相電流の交流分の振幅の減衰曲線。時間0でA+B+Cの値から減衰する。A分はXd''で制限される電流とXd'で制限される電流との差電流でTd''で減衰し，B分はXd'で制限される電流と持続短絡電流との差電流でTd'で減衰し，最後にCの持続短絡電流に落ちつく](/diagrams/questions/2010/2010-secondary-machine-control-q01-fig02.png)

(1)のA，B及びCから

$$
\frac{E_0}{X_{\mathrm{d}}''}=\mathrm{A+B+C}
$$

となり，

$$
X_{\mathrm{d}}''=\frac{E_0}{\mathrm{A+B+C}}
$$

$$
\frac{E_0}{X_{\mathrm{d}}'}=\mathrm{B+C}
$$

から

$$
X_{\mathrm{d}}'=\frac{E_0}{\mathrm{B+C}}
$$
