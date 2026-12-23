---
title: "2011年度 電力・管理 問3 送電線路の電圧・無効電力と調相設備"
year: 2011
examStage: "secondary"
subject: "power-management"
questionNumber: 3
topics: ["transmission","reactive-compensation"]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_q01.pdf#page=5"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_a01.pdf#page=3"
sourceNote: "試験センター公開の問題PDF 5ページと公式標準解答PDF 3-4ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種二次試験，電力・管理の問3。送電線路の電圧・無効電力と調相設備の問題と公式標準解答。"
---

## 問題

図のような三相3線式の1回線送電線路がある。変圧器の定格電圧は一次側154〔kV〕，二次側66〔kV〕，定格容量は200〔MV・A〕であり，一次・二次間はY-Yで結線されている。変圧器のインピーダンスはリアクタンスのみとし，その値は自己容量ベースで15〔％〕とする。送電線路のインピーダンスは$\mathrm{j}4$〔Ω〕とし，その他のインピーダンスは無視できるものとする。この送電線路の受電端に有効電力が93〔MW〕（力率は不明）の負荷を接続したときに，受電端電圧が68〔kV〕となった。また，一次母線と受電端との位相差$\delta$（$0<\delta<\dfrac{\pi}{2}$）については，$\sin\delta=0.15$となった。このとき，次の問に答えよ。

### (1)

変圧器のインピーダンスを変圧器二次側換算値〔Ω〕で答えよ。

### (2)

一次母線の電圧〔kV〕，及び負荷の消費する無効電力〔Mvar〕を求めよ。ただし，無効電力の符号は遅れを正とする。

### (3)

ある容量の調相設備（分路リアクトルもしくは電力用コンデンサ）を受電端に並列接続すると，受電端電圧が66〔kV〕に低下した。受電端に接続した調相設備の種類及び容量〔MV・A〕を答えよ。ただし，一次母線の電圧は一定とし，負荷は電圧によらず定電力特性を持つものとする。

![一次母線から154/66kVの変圧器とj4Ωの線路を経て，68kVの受電端に93MWの負荷を接続した送電線路](/diagrams/questions/2011/2011-secondary-power-management-q03-fig01.png)

## 解答

### (1)

$$
0.15\times\frac{66^2}{200}=3.267\rightarrow3.27\ \text{〔}\mathrm{\Omega}\text{〕}
$$

### (2)

線路の抵抗分は無視できるので，

受電端負荷の有効電力$P_{\mathrm{r}}=V_{\mathrm{s}}\times V_{\mathrm{r}}\times\dfrac{\sin\delta}{X}$と表せる。

ここで，

$P_{\mathrm{r}}=93$〔MW〕，$V_{\mathrm{r}}=68$〔kV〕，$X=4+3.267=7.267$〔Ω〕，$\sin\delta=0.15$より，

$$
V_{\mathrm{s}}=93\times10^6\times\frac{7.267}{(68\times10^3\times0.15)}=66.258\times10^3
$$

（$\times\dfrac{154}{66}$で換算すると）　66.258〔kV〕$\rightarrow$ 154.6〔kV〕　155〔kV〕

したがって，負荷の遅れ無効電力$Q_{\mathrm{r}}=\dfrac{V_{\mathrm{s}}\times V_{\mathrm{r}}\times\cos\delta-V_{\mathrm{r}}{}^2}{X}$より，

$$
\begin{aligned}Q_{\mathrm{r}}&=\frac{66.258\times10^3\times68\times10^3\times\sqrt{1-0.15^2}-(68\times10^3)^2}{7.267}\\&=-23.316\times10^6\rightarrow-23.3\ \text{〔Mvar〕}\end{aligned}
$$

### (3)

調相設備を投入することで，電圧が低下し$V_{\mathrm{r}}'=66$〔kV〕となった場合においても，題意より，$V_{\mathrm{s}}$，負荷の消費電力$P_{\mathrm{r}}$，$Q_{\mathrm{r}}$は一定である。調相設備投入後の一次母線と受電端との位相差を$\delta'$とすると，

$$
\sin\delta'=\frac{93\times10^6\times7.267}{66.258\times10^3\times66\times10^3}=0.15455
$$

したがって，$\cos\delta'=\sqrt{(1-0.15455^2)}=0.9880$

調相設備$Q_{\mathrm{c}}$投入後の送電線から供給される無効電力$Q_{\mathrm{r}}'$は，

$Q_{\mathrm{r}}'=Q_{\mathrm{r}}+Q_{\mathrm{c}}=\dfrac{V_{\mathrm{s}}V_{\mathrm{r}}'\cos\delta'-V_{\mathrm{r}}'^2}{X}$　より，

$$
Q_{\mathrm{r}}'=Q_{\mathrm{r}}+Q_{\mathrm{c}}=\frac{66.258\times10^3\times66\times10^3\times0.9880-(66\times10^3)^2}{7.267}=-4.878\times10^6\ \text{〔var〕}
$$

$$
Q_{\mathrm{c}}=Q_{\mathrm{r}}'-Q_{\mathrm{r}}=-4.878-(-23.316)=18.438\ \text{〔Mvar〕}\rightarrow18.4\ \text{〔Mvar〕}
$$

$Q_{\mathrm{c}}>0$なので，遅相設備である分路リアクトルを18.4〔MV・A〕設置したことになる。

![調相設備投入後の等価回路。電圧Vsの一次母線からリアクタンスjXを経て電圧Vr'の受電端に電力Pr+jQr'が供給され，受電端にリアクトル（jQc）と負荷Pr+jQrが接続される](/diagrams/questions/2011/2011-secondary-power-management-q03-fig02.png)
