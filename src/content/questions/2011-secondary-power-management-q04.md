---
title: "2011年度 電力・管理 問4 異容量V結線変圧器の最大負荷と利用率"
year: 2011
examStage: "secondary"
subject: "power-management"
questionNumber: 4
topics: ["transformers"]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_q01.pdf#page=6"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_a01.pdf#page=5"
sourceNote: "試験センター公開の問題PDF 6ページと公式標準解答PDF 5-6ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種二次試験，電力・管理の問4。異容量V結線変圧器の最大負荷と利用率の問題と公式標準解答。"
---

## 問題

図のように，定格容量30〔kV・A〕及び50〔kV・A〕の変圧器を異容量V結線とした対称三相交流電源がある。低圧側にまず三相の最大平衡負荷を接続し，次に単相負荷を図のように接続して，変圧器の利用率（負荷の合計／変圧器の定格容量の合計）を最大とする。このとき，次の値を求めよ。ただし，変圧器及び線路のインピーダンスは無視するものとする。

### (1)

三相の最大平衡負荷〔kW〕

### (2)

単相負荷の合計〔kW〕

### (3)

変圧器の利用率〔％〕

![30kV・Aと50kV・Aの変圧器を異容量V結線とした回路。低圧側の50kV・A変圧器の中点を接地し，その両端と中点の間に二つの単相負荷，三相の線間にY結線の三相負荷を接続する](/diagrams/questions/2011/2011-secondary-power-management-q04-fig01.png)

## 解答

### (1)

単相負荷の合計は，二つの単相負荷が同一のときに最大となることから問題は，図1の回路図で示すことができ，そのベクトル図は図2で表すことができる。これより，変圧器$\mathrm{T_a}$には三相負荷電流のみが流れ，$\mathrm{T_b}$には三相負荷と単相負荷の合成電流が流れる。

![図1 異容量V結線の回路図。変圧器Taは端子A−B間，変圧器Tbは端子C−B間に接続され，Tbの中点が接地されている。線電流Ic，単相負荷電流I1，三相負荷電流I3a，I3b，I3c，三相負荷の相電圧Ea，Eb，Ec，線間電圧Vcbを示す](/diagrams/questions/2011/2011-secondary-power-management-q04-fig02.png)

![図2 ベクトル図。Vcbと同相のIcが，Ecと同相でVcbより30°進んだI3cと，Vcbよりθ遅れたI1の合成で表される](/diagrams/questions/2011/2011-secondary-power-management-q04-fig03.png)

三相平衡負荷$P_3$は(1)式で表される。

$$
P_3=\sqrt{3}VI\cos\theta\quad\cdots\ (1)
$$

(1)式が最大となるのは$\cos\theta=1$のときで，また，変圧器$\mathrm{T_a}$の容量30〔kV・A〕で制限されるので，最大負荷$P_{\mathrm{3max}}$は

$$
P_{\mathrm{3max}}=\sqrt{3}\times30\times1=51.96\rightarrow52.0\ \text{〔kW〕}
$$

### (2)

変圧器$\mathrm{T_b}$には，平衡三相負荷電流$\dot{I}_{\mathrm{3c}}$と単相負荷電流$\dot{I}_1$の和$\dot{I}_{\mathrm{c}}$が流れるので，$\dot{V}_{\mathrm{cb}}$と$\dot{I}_{\mathrm{c}}$が同相のときに最大負荷となる。図2から，

$$
I_{\mathrm{c}}=I_{\mathrm{3c}}\cos30^\circ+I_1\cos\theta
$$

$$
\begin{aligned}V_{\mathrm{cb}}I_{\mathrm{c}}=50&=V_{\mathrm{cb}}(I_{\mathrm{3c}}\cos30^\circ+I_1\cos\theta)\\&=V_{\mathrm{cb}}I_{\mathrm{3c}}\cos30^\circ+V_{\mathrm{cb}}I_1\cos\theta\\&=30\times\frac{\sqrt{3}}{2}+V_{\mathrm{cb}}I_1\cos\theta\end{aligned}
$$

よって，単相の最大負荷$P_{\mathrm{1max}}$は

$$
P_{\mathrm{1max}}=V_{\mathrm{cb}}I_1\cos\theta=50-30\times\frac{\sqrt{3}}{2}=24.02\rightarrow24.0\ \text{〔kW〕}
$$

### (3)

変圧器の利用率$\alpha$は，

$$
\alpha=\frac{51.96+24.02}{50+30}\times100=94.97\rightarrow95.0\ \text{〔％〕}
$$
