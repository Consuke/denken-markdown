---
title: "2009年度 機械・制御 問2 変圧器の並行運転と電圧変動率"
year: 2009
examStage: "secondary"
subject: "machine-control"
questionNumber: 2
topics: ["transformers","parallel-operation"]
sourceName: "一般財団法人 電気技術者試験センター 平成21年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20091129_ch_second_q02.pdf#page=5"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20091129_ch_second_a01.pdf#page=14"
sourceNote: "試験センター公開の問題PDF 5-6ページと公式標準解答PDF 14-16ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2009年度の電験二種二次試験，機械・制御の問2。変圧器の並行運転と電圧変動率の問題と公式標準解答。"
---

## 問題

定格一次電圧66〔kV〕，定格二次電圧6.6〔kV〕のA，B 2台の変圧器がある。変圧器Aの定格容量は20〔MV・A〕，百分率リアクタンス降下は12〔％〕である。一方，変圧器Bの定格容量は10〔MV・A〕で，百分率リアクタンス降下は不明である。これら2台の変圧器を定格二次電圧で並行運転したところ，負荷電力が22.5〔MV・A〕となったところで変圧器Bが定格容量に達した。励磁電流及び抵抗分は無視するものとして，次の値を求めよ。

### (1)

変圧器Bの百分率リアクタンス降下（自己容量基準）〔％〕

### (2)

この負荷条件における電圧変動率〔％〕。ただし，負荷力率は0.8（遅れ）とする。

## 解答

### (1)

百分率リアクタンス降下

![並行運転時の等価回路。リアクタンスjXA（電流IA）とjXB（電流IB）の並列回路を経て負荷電流ILが流れ，二次端子電圧はV2n](/diagrams/questions/2009/2009-secondary-machine-control-q02-fig01.png)

図は並行運転時の等価回路である。ただし，励磁回路は無視している。

66〔kV〕/6.6〔kV〕，20〔MV・A〕を基準として，単位法で表した変圧器A，Bのリアクタンスを$X_A$，$X_B$，電流を$I_A$，$I_B$，負荷電流を$I_L$，定格二次電圧を$V_{2n}$とすると，

$$
\mathrm{j} X_A\dot{I}_A=\mathrm{j} X_B\dot{I}_B\ \text{〔p.u.〕}\quad\cdots\ (1)
$$

$$
\dot{I}_A+\dot{I}_B=\dot{I}_L\ \text{〔p.u.〕}\quad\cdots\ (2)
$$

となり，(1)式及び(2)式から，$\dot{I}_A$，$\dot{I}_B$及び$\dot{I}_L$は同相である。したがって，各変圧器の分担電流の大きさは，

$$
I_A=\frac{X_B}{X_A+X_B}I_L\ \text{〔p.u.〕}\quad\cdots\ (3)
$$

$$
I_B=\frac{X_A}{X_A+X_B}I_L\ \text{〔p.u.〕}\quad\cdots\ (4)
$$

となる。(4)式の両辺に$V_{2n}$（$=1$〔p.u.〕）及び基準容量20〔MV・A〕をかけると，

$$
V_{2n}I_B\times20=\frac{X_A}{X_A+X_B}V_{2n}I_L\times20\ \text{〔MV・A〕}\quad\cdots\ (5)
$$

ここで，$V_{2n}I_B\times20$〔MV・A〕は変圧器Bの分担電力，$V_{2n}I_L\times20$〔MV・A〕は負荷電力であるから，これらをそれぞれ$S_B$，$S_L$とすると，

$$
S_B=\frac{X_A}{X_A+X_B}S_L\ \text{〔MV・A〕}\quad\cdots\ (6)
$$

となる。(6)式から，$X_B$を求めると，

$$
X_B=X_A\left(\frac{S_L}{S_B}-1\right)\ \text{〔p.u.〕}
$$

$S_L=22.5$〔MV・A〕となったとき，$S_B$が定格容量，つまり$S_B=10$〔MV・A〕となる。また，$X_A=0.12$〔p.u.〕であるから，

$$
X_B=0.12\times\left(\frac{22.5}{10}-1\right)=0.15\ \text{〔p.u.〕}
$$

これは，20〔MV・A〕基準なので，変圧器Bの自己容量10〔MV・A〕基準の百分率リアクタンス降下を$q_B$〔％〕とすると，

$$
q_B=X_B\times\frac{10}{20}\times100=0.15\times0.5\times100=7.5\ \text{〔％〕}
$$

### (2)

電圧変動率

定格二次電圧で負荷電力$S_L=22.5$〔MV・A〕を供給したときの二次側に換算した一次電圧を求めればよい。そのためには，変圧器A又はBの電圧降下から求められる。

ここでは，変圧器Bから求める。66〔kV〕/6.6〔kV〕，20〔MV・A〕を基準として，単位法で表した変圧器Bの電流を$I_B$，負荷時の電圧$V_{2n}=1$〔p.u.〕，無負荷時の電圧を$V_{20}$とすると，

$$
\dot{V}_{20}=V_{2n}+\mathrm{j} X_B\dot{I}_B
$$

となり，$I_B$〔p.u.〕は変圧器Bの分担電力が$S_B=10$〔MV・A〕であるから，

$$
I_B=\frac{1}{V_{2n}}\cdot\frac{S_B}{20}=0.5\ \text{〔p.u.〕}
$$

したがって，

$$
\dot{I}_B=I_B(0.8-\mathrm{j}0.6)=0.4-\mathrm{j}0.3\ \text{〔p.u.〕}
$$

$$
V_{20}=\left|1+\mathrm{j}0.15(0.4-\mathrm{j}0.3)\right|=\left|1.045+\mathrm{j}0.06\right|=1.0467\ \text{〔p.u.〕}
$$

これより，電圧変動率は

$$
\varepsilon=\frac{V_{20}-V_{2n}}{V_{2n}}\times100=\frac{1.0467-1}{1}\times100=4.67\ \text{〔％〕}
$$

〔(2)の別解〕

変圧器Bは定格状態にあるので，これから電圧変動率を求める。百分率抵抗降下を$p_B$，力率を$\cos\varphi$とすれば，電圧変動率$\varepsilon$として，次式が適用できる。

$$
\varepsilon=p_B\cos\varphi+q_B\sin\varphi+\frac{1}{200}(q_B\cos\varphi-p_B\sin\varphi)^2\ \text{〔％〕}
$$

ただし，JEC-2200によると，百分率インピーダンス降下が4〔％〕以下では第3項は無視してよいとあるが，本問では7.5〔％〕であるから第3項も考慮する。

$p_B=0$，$\cos\varphi=0.8$，$\sin\varphi=0.6$を代入すると，

$$
\varepsilon=7.5\times0.6+\frac{1}{200}(7.5\times0.8)^2=4.68\ \text{〔％〕}
$$
