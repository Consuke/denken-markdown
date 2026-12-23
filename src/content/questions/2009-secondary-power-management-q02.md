---
title: "2009年度 電力・管理 問2 配電線路の電圧降下と進相コンデンサによる損失低減"
year: 2009
examStage: "secondary"
subject: "power-management"
questionNumber: 2
topics: ["transmission","reactive-compensation"]
sourceName: "一般財団法人 電気技術者試験センター 平成21年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20091129_ch_second_q01.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20091129_ch_second_a01.pdf#page=2"
sourceNote: "試験センター公開の問題PDF 4ページと公式標準解答PDF 2-3ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2009年度の電験二種二次試験，電力・管理の問2。配電線路の電圧降下と進相コンデンサによる損失低減の問題と公式標準解答。"
---

## 問題

図に示す6 600〔V〕，50〔Hz〕の三相3線式配電線路において，変電所のA点の電圧を6 600〔V〕，B点の需要家負荷を100〔A〕（遅れ力率0.8），また，線路末端のC点の需要家負荷を100〔A〕（遅れ力率0.8）とする。AB間の長さを2〔km〕，BC間の長さを4〔km〕とし，線路のインピーダンスは1〔km〕当たりの抵抗を0.4〔Ω〕，リアクタンスを0.3〔Ω〕とする。次の問に答えよ。

![配電線路図。変電所A点から2kmのB点に需要家Bの負荷100A（力率0.8），さらに4km先のC点に需要家Cの負荷100A（力率0.8）と，開閉器を介した60Aの進相コンデンサが接続されている](/diagrams/questions/2009/2009-secondary-power-management-q02-fig01.png)

### (1)

B点，C点の線間電圧をそれぞれ求めよ。

### (2)

C点に進相コンデンサを設置して，進相電流60〔A〕を流して補償したとき，B点及びC点の線間電圧を求めよ。

### (3)

進相コンデンサ設置前後の配電線路の損失を計算し，比較せよ。

## 解答

### (1)

三相回路において，送電端線間電圧を$V_s$，受電端線間電圧$V_r$とすると，次式のような関係で表される。

$$
V_s=V_r+\sqrt{3}I(R\cos\theta+X\sin\theta)
$$

$$
\therefore V_r=V_s-\sqrt{3}I(R\cos\theta+X\sin\theta)
$$

AB間の抵抗及びリアクタンスを$R_{AB}$，$X_{AB}$とすると，

$$
\begin{aligned}R_{AB}&=0.4\ \text{〔}\mathrm{\Omega/km}\text{〕}\times2\ \text{〔km〕}=0.8\ \text{〔}\mathrm{\Omega}\text{〕}\\X_{AB}&=0.3\ \text{〔}\mathrm{\Omega/km}\text{〕}\times2\ \text{〔km〕}=0.6\ \text{〔}\mathrm{\Omega}\text{〕}\end{aligned}
$$

A点，B点の線間電圧をそれぞれ$V_A$，$V_B$とすると，AB間には200〔A〕の電流が流れることから，

$$
V_B=V_A-\sqrt{3}\times200\times(0.8\times0.8+0.6\times0.6)=6\,600-346=6\,254\ \text{〔V〕}\rightarrow6\,250\ \text{〔V〕}
$$

同様に，BC間の抵抗及びリアクタンスを$R_{BC}$，$X_{BC}$とすると，

$$
\begin{aligned}R_{BC}&=0.4\ \text{〔}\mathrm{\Omega/km}\text{〕}\times4\ \text{〔km〕}=1.6\ \text{〔}\mathrm{\Omega}\text{〕}\\X_{BC}&=0.3\ \text{〔}\mathrm{\Omega/km}\text{〕}\times4\ \text{〔km〕}=1.2\ \text{〔}\mathrm{\Omega}\text{〕}\end{aligned}
$$

B点，C点の線間電圧をそれぞれ$V_B$，$V_C$とすると，BC間には100〔A〕の電流が流れることから，

$$
V_C=V_B-\sqrt{3}\times100\times(1.6\times0.8+1.2\times0.6)=6\,254-346=5\,908\ \text{〔V〕}\rightarrow5\,910\ \text{〔V〕}
$$

### (2)

C点に進相コンデンサをつないだ時には，

$$
V_B=V_A-346-\sqrt{3}\times60\times(-0.6\times1)=6\,600-346+62=6\,316\ \text{〔V〕}\rightarrow6\,320\ \text{〔V〕}
$$

$$
V_C=V_B-346-\sqrt{3}\times60\times(-1.2\times1)=6\,316-346+125=6\,095\ \text{〔V〕}\rightarrow6\,100\ \text{〔V〕}
$$

### (3)

進相コンデンサ設置前の線路損失は，3相分を合計すると，

$$
3\times\left[(200^2\times0.8)+(100^2\times1.6)\right]=144\ \text{〔kW〕}
$$

コンデンサ設置後のAB間の電流は，

$$
\sqrt{(200\times0.8)^2+(200\times0.6-60)^2}=\sqrt{29\,200}\ \text{〔A〕}
$$

同様にBC間の電流は，

$$
\sqrt{(100\times0.8)^2+(100\times0.6-60)^2}=\sqrt{6\,400}\ \text{〔A〕}
$$

それゆえ，コンデンサを設置した後の線路損失は，

$$
3\times\left[\left(\sqrt{29\,200}^2\times0.8\right)+\left(\sqrt{6\,400}^2\times1.6\right)\right]=101\ \text{〔kW〕}
$$

$$
\therefore\frac{\text{コンデンサ設置後の損失}}{\text{コンデンサ設置前の損失}}=\frac{101}{144}=0.701
$$

進相コンデンサを設置することで，30％損失が削減される。
