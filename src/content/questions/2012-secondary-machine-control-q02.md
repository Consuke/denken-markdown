---
title: "2012年度 機械・制御 問2 同期発電機の誘導起電力と巻線係数"
year: 2012
examStage: "secondary"
subject: "machine-control"
questionNumber: 2
topics: ["synchronous-machines"]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者二次試験 機械・制御"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_q02.pdf#page=5"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_a01.pdf#page=12"
sourceNote: "試験センター公開の問題PDF 5-6ページと公式標準解答PDF 12-13ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種二次試験，機械・制御の問2。同期発電機の誘導起電力と巻線係数の問題と公式標準解答。"
---

## 問題

同期発電機の誘導起電力と巻線係数に関して，図を参照して次の問に答えよ。

### (1)

同期発電機のコイル辺間隔が磁極間隔に等しく電気角で$\mathrm{\pi}$〔rad〕隔たり（全節巻），かつ，毎極毎相のスロット数が1（集中巻）の場合，1相の誘導起電力の実効値$E$〔V〕を，周波数$f$〔Hz〕，1相のコイル直列巻数$n_{\mathrm{c}}$及びコイルと鎖交する磁束の最大値$\varPhi_{\mathrm{m}}$〔Wb〕を用いて表す式を導出せよ。ここで，コイルと鎖交する磁束の瞬時値$\phi$〔Wb〕は$\phi=\varPhi_{\mathrm{m}}\cos\omega t$とする。

### (2)

毎極毎相の導体を1個のスロットに納めないで，何個かのスロットに分布して配置するのを分布巻という。一般に，毎極毎相のスロット数を$n$，相数を$m$とすれば，各コイル間の誘導起電力の基本波の場合の位相差は$\dfrac{\pi}{mn}$となり，$n$個のコイルが発生する誘導起電力に関して，そのベクトル和の代数和に対する比を分布係数$K_{\mathrm{d}}$という。図1を参照して，基本波に対する分布係数$K_{\mathrm{d}}$を$m$及び$n$を用いて表す式を導出せよ。また，その算出式を使って，$m=3$，$n=3$として，基本波に対する分布係数$K_{\mathrm{d}}$を算出せよ。

なお，$\sin\dfrac{\pi}{9}=0.34202$，$\sin\dfrac{\pi}{18}=0.17365$，$\sin\dfrac{\pi}{27}=0.11609$とする。

![図1 分布係数の説明図（n=3の場合の例）。大きさの等しい各コイルの誘導起電力ベクトルe1，e2，e3が位相差π/(mn)で円弧上に並び，その合成ベクトルがed。円の中心角はπ/(mn)，半角はπ/(2mn)及びπ/(2m)](/diagrams/questions/2012/2012-secondary-machine-control-q02-fig01.png)

### (3)

コイル辺の間隔を磁極間隔より狭いコイルを用いた巻線を短節巻といい，コイル両辺の誘導起電力に位相差が生じ，コイル両辺の誘導起電力のベクトル和がコイル1個の誘導起電力となり，このベクトル和のコイル両辺の誘導起電力の代数和に対する比を短節係数$K_{\mathrm{p}}$という。図2を参照して，コイル間隔が$\beta\pi$〔rad〕（$\beta<1$）で，基本波に対する短節係数$K_{\mathrm{p}}$を$\beta$を用いて表す式を導出せよ。また，その算出式を使って，$\beta=\dfrac{2}{3}$の場合の基本波に対する短節係数$K_{\mathrm{p}}$を算出せよ。

![図2 短節係数の説明図。コイル辺間隔がβπ，磁極間隔がπ（180°）のコイルと，大きさの等しい各コイル辺の誘導起電力ベクトルea，ebの合成ベクトルepを示す](/diagrams/questions/2012/2012-secondary-machine-control-q02-fig02.png)

### (4)

分布巻で短節巻である巻線の1相の誘導起電力の実効値$E$〔V〕を，上記(1)で導出した全節巻及び集中巻の場合の1相の誘導起電力の実効値の式と分布係数$K_{\mathrm{d}}$と短節係数$K_{\mathrm{p}}$を用いて表す式を導出せよ。また，$f=50$〔Hz〕，$n_{\mathrm{c}}=12$，$\varPhi_{\mathrm{m}}=1.5$〔Wb〕として，$m=3$，$n=3$の基本波に対する$K_{\mathrm{d}}$，及び$\beta=\dfrac{2}{3}$の場合の基本波に対する$K_{\mathrm{p}}$を代入して，分布巻で短節巻である巻線の$E$〔V〕を算出せよ。

## 解答

### (1)

コイルに誘導される起電力の瞬時値$e$は，

$$
e=-n_{\mathrm{c}}\frac{\mathrm{d}\phi}{\mathrm{d}t}=-n_{\mathrm{c}}\frac{\mathrm{d}}{\mathrm{d}t}(\varPhi_{\mathrm{m}}\cdot\cos\omega t)=n_{\mathrm{c}}\omega\varPhi_{\mathrm{m}}\sin\omega t=E_{\mathrm{m}}\sin\omega t
$$

となり，

誘導起電力の最大値$E_{\mathrm{m}}$は，

$$
E_{\mathrm{m}}=n_{\mathrm{c}}\omega\varPhi_{\mathrm{m}}=2\pi fn_{\mathrm{c}}\varPhi_{\mathrm{m}}
$$

となり，

誘導起電力の実効値$E$は，

$$
E=\sqrt{2}\pi fn_{\mathrm{c}}\varPhi_{\mathrm{m}}=4.4429fn_{\mathrm{c}}\varPhi_{\mathrm{m}}\rightarrow4.44fn_{\mathrm{c}}\varPhi_{\mathrm{m}}\ \text{〔V〕}
$$

### (2)

図1を参照して，$e_1=e_2=e_3=e_{\mathrm{c}}$として基本波に対する分布係数$K_{\mathrm{d}}$は，

$$
K_{\mathrm{d}}=\frac{e_{\mathrm{d}}}{ne_{\mathrm{c}}}=\frac{2\sin\left(\dfrac{\pi}{2m}\right)}{n\cdot2\sin\left(\dfrac{\pi}{2mn}\right)}=\frac{\sin\left(\dfrac{\pi}{2m}\right)}{n\cdot\sin\left(\dfrac{\pi}{2mn}\right)}
$$

となる。

相数$m=3$，毎極毎相のスロット数$n=3$の場合の基本波に対する$K_{\mathrm{d}}$は，

$$
K_{\mathrm{d}}=\frac{\sin\dfrac{\pi}{6}}{3\sin\dfrac{\pi}{18}}=\frac{0.5}{3\times0.173648}=0.95979\rightarrow0.960
$$

となる。

### (3)

図2を参照して，$e_{\mathrm{a}}=e_{\mathrm{b}}=e_{\mathrm{s}}$として基本波に対する短節係数$K_{\mathrm{p}}$は，

$$
K_{\mathrm{p}}=\frac{e_{\mathrm{p}}}{2e_{\mathrm{s}}}=\frac{2e_{\mathrm{s}}\cdot\sin\left(\dfrac{\beta\pi}{2}\right)}{2e_{\mathrm{s}}}=\sin\left(\frac{\beta\pi}{2}\right)
$$

となる。

$\beta=\dfrac{2}{3}$の場合の基本波に対する短節係数$K_{\mathrm{p}}$は，

$$
K_{\mathrm{p}}=\sin\frac{\pi}{3}=0.86602\rightarrow0.866
$$

となる。

### (4)

上記(1)の全節巻及び集中巻の場合の誘導起電力の式と巻線係数から，分布巻及び短節巻の場合の誘導起電力の実効値$E$は，

$$
E=4.44fn_{\mathrm{c}}\varPhi_{\mathrm{m}}K_{\mathrm{d}}K_{\mathrm{p}}\ \text{〔V〕}
$$

となる。

周波数$f=50$〔Hz〕，コイル数$n_{\mathrm{c}}=12$，コイルに鎖交する磁束の最大値$\varPhi_{\mathrm{m}}=1.5$〔Wb〕として，

$$
E=4.4429\times50\times12\times1.5\times0.95979\times0.86602=3323.6\rightarrow3320\ \text{〔V〕}
$$

となる。
