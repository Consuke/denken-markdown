---
title: "2012年度 電力・管理 問3 通信線の電磁誘導電圧と遮へい線"
year: 2012
examStage: "secondary"
subject: "power-management"
questionNumber: 3
topics: ["transmission","electromagnetic-induction"]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_q01.pdf#page=5"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20121202_ch_second_a01.pdf#page=3"
sourceNote: "試験センター公開の問題PDF 5ページと公式標準解答PDF 3-4ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種二次試験，電力・管理の問3。通信線の電磁誘導電圧と遮へい線の問題と公式標準解答。"
---

## 問題

図のように三相交流送電線（単線結線図）と通信線があり，その間に遮へい線がある。送電線と通信線の相互インピーダンスを$\dot{Z}_{12}$，送電線と遮へい線との相互インピーダンスを$\dot{Z}_{\mathrm{1S}}$，遮へい線と通信線の相互インピーダンスを$\dot{Z}_{\mathrm{2S}}$，遮へい線の自己インピーダンスを$\dot{Z}_{\mathrm{S}}$とする。一線地絡事故により送電線に流れる零相電流を$\dot{I}_0$とするとき次の問に答えよ。

![地絡事故が起きた送電線，両端を接地した遮へい線，一端を接地した通信線の配置図。相互インピーダンスZ1s，Z12，Z2s，遮へい線の自己インピーダンスZs，遮へい線の電流Is，通信線の開放端の誘導電圧Vを示す](/diagrams/questions/2012/2012-secondary-power-management-q03-fig01.png)

### (1)

遮へい線が無い場合に，通信線の開放端に生じる誘導電圧$\dot{V}$を求めよ。

### (2)

遮へい線が存在する場合に，遮へい線に流れる電流$\dot{I}_{\mathrm{S}}$と通信線の開放端に生じる誘導電圧$\dot{V}'$を求めよ。

### (3)

(2)の計算結果を用いて，遮へい線をどのように配置するのが良いか説明せよ。

## 解答

### (1)

遮へい線がない場合通信線に誘導される電圧$\dot{V}$は

$$
\dot{V}=3\dot{Z}_{12}\dot{I}_0
$$

### (2)

遮へい線に流れる電流$\dot{I}_{\mathrm{S}}$は，$\dot{I}_0$による誘導電圧を打ち消すように流れる。したがって，次式が成りたつ。

$$
3\dot{Z}_{\mathrm{1S}}\dot{I}_0+\dot{Z}_{\mathrm{S}}\dot{I}_{\mathrm{S}}=0
$$

$$
\dot{I}_{\mathrm{S}}=-\frac{3\dot{Z}_{\mathrm{1S}}\dot{I}_0}{\dot{Z}_{\mathrm{S}}}
$$

通信線に生じる誘導電圧$\dot{V}'$は送電線の電流$3\dot{I}_0$と遮へい線を流れる誘導電流$\dot{I}_{\mathrm{S}}$による誘導電圧の和だから次式となる。

$$
\begin{aligned}\dot{V}'&=3\dot{Z}_{12}\dot{I}_0+\dot{Z}_{\mathrm{2S}}\dot{I}_{\mathrm{S}}=3\dot{Z}_{12}\dot{I}_0+\dot{Z}_{\mathrm{2S}}\left(\frac{-3\dot{Z}_{\mathrm{1S}}\dot{I}_0}{\dot{Z}_{\mathrm{S}}}\right)\\&=3\dot{Z}_{12}\dot{I}_0\left(1-\frac{\dot{Z}_{\mathrm{1S}}\dot{Z}_{\mathrm{2S}}}{\dot{Z}_{12}\dot{Z}_{\mathrm{S}}}\right)=3\dot{I}_0\left(\dot{Z}_{12}-\frac{\dot{Z}_{\mathrm{1S}}\dot{Z}_{\mathrm{2S}}}{\dot{Z}_{\mathrm{S}}}\right)\\&=\dot{V}\left(1-\frac{\dot{Z}_{\mathrm{1S}}\dot{Z}_{\mathrm{2S}}}{\dot{Z}_{12}\dot{Z}_{\mathrm{S}}}\right)\end{aligned}
$$

### (3)

送電線近傍に遮へい線を設置した場合の誘導電圧を$\dot{V}_{\mathrm{T}}'$とし，通信線近傍に遮へい線を設置した場合の誘導電圧を$\dot{V}_{\mathrm{C}}'$としたとき，$\left|\dot{V}_{\mathrm{T}}'\right|>\left|\dot{V}_{\mathrm{C}}'\right|$となるので，通信線のできるだけ近くに遮へい線を設置するのが良い。

［理由］

遮へい線を送電線近傍に設置したとき$\dot{Z}_{\mathrm{2S}}\fallingdotseq\dot{Z}_{12}$となり，通信線の近傍に設置したとき$\dot{Z}_{\mathrm{1S}}\fallingdotseq\dot{Z}_{12}$となる。したがって，$\dot{V}_{\mathrm{T}}'$と$\dot{V}_{\mathrm{C}}'$は各々次式で近似される。

$$
\dot{V}_{\mathrm{T}}'=\dot{V}\left(1-\frac{\dot{Z}_{\mathrm{1S}}}{\dot{Z}_{\mathrm{S}}}\right)\qquad\dot{V}_{\mathrm{C}}'=\dot{V}\left(1-\frac{\dot{Z}_{\mathrm{2S}}}{\dot{Z}_{\mathrm{S}}}\right)
$$

ここで，遮へい線との離隔距離が小さいほど相互インピーダンスが大きくなり，自己インピーダンス$\dot{Z}_{\mathrm{S}}$との比が1に近い値となるので通信線に誘導される電圧は小さくなる。実際に遮へい線を設置する場合，電圧の違いにより，電力線の近傍に設置する場合は通信線の近傍に設置する場合と比べて離隔距離を小さくすることができない。

したがって，

$$
\left|\dot{Z}_{\mathrm{S}}\right|>\left|\dot{Z}_{\mathrm{2S}}\right|>\left|\dot{Z}_{\mathrm{1S}}\right|
$$

となり，次式が成り立つ。

$$
\left|1-\frac{\dot{Z}_{\mathrm{1S}}}{\dot{Z}_{\mathrm{S}}}\right|>\left|1-\frac{\dot{Z}_{\mathrm{2S}}}{\dot{Z}_{\mathrm{S}}}\right|
$$

したがって，$\left|\dot{V}_{\mathrm{T}}'\right|>\left|\dot{V}_{\mathrm{C}}'\right|$となるので，通信線のできるだけ近くに遮へい線を設置するのが良い。
