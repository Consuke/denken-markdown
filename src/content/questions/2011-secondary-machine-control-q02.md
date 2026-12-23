---
title: "2011年度 機械・制御 問2 スコット結線変圧器"
year: 2011
examStage: "secondary"
subject: "machine-control"
questionNumber: 2
topics: ["transformers"]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_q02.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20111127_ch_second_a01.pdf#page=12"
sourceNote: "試験センター公開の問題PDF 4ページと公式標準解答PDF 12-13ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種二次試験，機械・制御の問2。スコット結線変圧器の問題と公式標準解答。"
---

## 問題

図に示すように，線間電圧110〔kV〕の対称三相交流にスコット結線した2台の単相変圧器$\mathrm{T_m}$（主座変圧器）及び$\mathrm{T_t}$（T座変圧器）を接続した。各変圧器の二次側定格出力は，ともに皮相電力10〔MV・A〕，電圧60〔kV〕で，二次側の電圧及び電流の位相はいずれも主座変圧器がT座変圧器に対して90〔°〕遅れているものとする。

変圧器の励磁電流及び短絡インピーダンスは無視できるものとして，次の問に答えよ。

### (1)

主座変圧器及びT座変圧器それぞれについて次の値を求めよ。ただし，主座変圧器に関する値の記号は添字m，T座変圧器に関する値の記号は添字tを付している。

a．巻数比（一次巻線の巻数の二次巻線の巻数に対する比）$a_{\mathrm{m}}$，$a_{\mathrm{t}}$

b．定格皮相電力を出力したときの一次巻線に流れる電流$I_{\mathrm{V}}$，$I_{\mathrm{U}}$

c．一次巻線の容量$P_{\mathrm{m}}$，$P_{\mathrm{t}}$

### (2)

このスコット結線変圧器の総合での利用率を求めよ。

![スコット結線変圧器の結線図。T座変圧器Ttの一次巻線は端子Uと主座変圧器Tmの一次巻線の中点Oの間，主座変圧器Tmの一次巻線は端子V−W間に接続され，二次側はu−ou，v−ovの2組の単相出力となる](/diagrams/questions/2011/2011-secondary-machine-control-q02-fig01.png)

## 解答

### (1)

![一次側の電圧ベクトル図。頂点U，V，Wの正三角形で，辺WVの中点Oから頂点Uに向かう電圧VOUと，線間電圧VWVを示す](/diagrams/questions/2011/2011-secondary-machine-control-q02-fig02.png)

a．主座変圧器の一次電圧は，線間電圧$V_{\mathrm{WV}}=110$〔kV〕である。

したがって，主座変圧器の巻数比$a_{\mathrm{m}}$は，

$$
a_{\mathrm{m}}=\frac{110}{60}=1.8333\rightarrow1.83
$$

T座変圧器の一次巻線に印加される電圧$V_{\mathrm{OU}}$は，線間電圧の$\dfrac{\sqrt{3}}{2}$倍であるので，$V_{\mathrm{OU}}=\dfrac{\sqrt{3}}{2}\times110$〔kV〕である。

したがって，T座変圧器の巻数比$a_{\mathrm{t}}$は，

$$
a_{\mathrm{t}}=\frac{\sqrt{3}}{2}\times\frac{110}{60}=1.5877\rightarrow1.59
$$

b．二次巻線に流れる電流は，主座変圧器，T座変圧器とも

$I_{\mathrm{u}}=I_{\mathrm{v}}=\dfrac{10\,000}{60}$〔A〕である。

T座変圧器の一次巻線に流れる$I_{\mathrm{U}}$は，二次電流$I_{\mathrm{u}}$を巻数比$a_{\mathrm{t}}$で除算して求められる。

$$
I_{\mathrm{U}}=\frac{I_{\mathrm{u}}}{a_{\mathrm{t}}}=\frac{10\,000}{60}\times\frac{2}{\sqrt{3}}\times\frac{60}{110}=104.97\rightarrow105\ \text{〔A〕}
$$

主座変圧器では，二次電流$I_{\mathrm{v}}$による起磁力を打ち消すための一次巻線電流$I_{\mathrm{m}}'$は，

$$
I_{\mathrm{m}}'=\frac{I_{\mathrm{v}}}{a_{\mathrm{m}}}=\frac{10\,000}{60}\times\frac{60}{110}=90.909\ \text{〔A〕}
$$

主座変圧器の一次巻線には，$I_{\mathrm{m}}'$のほかに，位相が90〔°〕異なるT座変圧器の電流$I_{\mathrm{U}}$がV相及びW相に$\dfrac{1}{2}$ずつ分流する。一次巻線に流れる電流$I_{\mathrm{V}}$は，$I_{\mathrm{m}}'$と$\dfrac{I_{\mathrm{U}}}{2}$との合成値であるので

$$
I_{\mathrm{V}}=\sqrt{I_{\mathrm{m}}'^2+\left(\frac{I_{\mathrm{U}}}{2}\right)^2}=\sqrt{90.909^2+\left(\frac{104.97}{2}\right)^2}=104.97\rightarrow105\ \text{〔A〕}
$$

なお，“三相側には平衡三相電流が流れるから$I_{\mathrm{U}}$と同じ”として求めてもよい。

c．主座変圧器の一次巻線の容量$P_{\mathrm{m}}$は，

$$
P_{\mathrm{m}}=110\times104.97=11547\ \text{〔kV・A〕}\rightarrow11.5\ \text{〔MV・A〕}
$$

T座変圧器の一次巻線の容量$P_{\mathrm{t}}$は，二次巻線の皮相電力と等しく10.0〔MV・A〕

### (2)

総合での利用率は，二次巻線の合計皮相電力の一次巻線の合計容量に対する比であるので

$$
\frac{10\times2}{11.547+10}=0.92820\rightarrow0.928
$$
