---
title: "2011年度 一次試験 理論 問2 三相リアクトルのインダクタンス"
year: 2011
examStage: primary
subject: theory
questionNumber: 2
topics: [magnetism, electromagnetic-induction]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_q01.pdf#page=6"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 6〜7ページ（冊子3〜4ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種一次試験、理論の問2。三相リアクトルのインダクタンスに関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，三相リアクトルに関する記述である。文中の［　］に当てはまるものを解答群の中から選びなさい。

図 1 のように，継鉄(横方向)部分の透磁率が無限大，脚(縦方向)部分の透磁率が $\mu$，長さが $l$，断面積が $S$ である三相変圧器用三脚鉄心に，U，V，W の三相巻線が施されている。巻数はすべて $N$ 回である。U 相巻線のみに電流 $I$ を流したとき，U，V，W 相鉄心に生じる磁界の強さをそれぞれ $H_1$，$H_2$，$H_3$ とする。継鉄部分の磁界の強さは［(1)］と見なせる。U 相巻線と鎖交する磁束は 2 分され，それぞれが V，W 相巻線と逆方向に鎖交して戻ると考えられるので，$H_2=H_3$ である。したがって，図 1 の破線で示した積分路について，アンペールの周回積分の法則を適用すると，

$$
\text{［(2)］}\quad\cdots\cdots\text{\textcircled{1}}
$$

が与えられる。U 相鉄心に生じる磁束密度を $B_1$，V，W 相鉄心に生じる磁束密度を $B_2$ とすると，

$$
B_1=\mu H_1
$$

$$
B_2=\mu H_2
$$

$$
B_1=2B_2
$$

の関係が成り立つ。これらの関係から①式を $B_1$ について解くと，

$$
B_1=\text{［(3)］}
$$

が得られる。U 相鉄心の磁束は $\phi_1=B_1S$，U 相巻線との総鎖交磁束は $\varPhi_1=N\phi_1$ であるから，この巻線の自己インダクタンス $L$ は

$$
L=\text{［(4)］}
$$

である。

また，同様に 2 巻線間の相互インダクタンス $M$ は

$$
M=\frac{1}{2}L\quad\cdots\cdots\text{\textcircled{2}}
$$

である。

図 2 のように，このリアクトルを Y 結線とし，対称三相交流電源に接続した場合，各相の電圧をそれぞれ $\dot{V}_{\mathrm{U}}$，$\dot{V}_{\mathrm{V}}$，$\dot{V}_{\mathrm{W}}$，各相の電流をそれぞれ $\dot{I}_{\mathrm{U}}$，$\dot{I}_{\mathrm{V}}$，$\dot{I}_{\mathrm{W}}$ とすると，

$$
\begin{bmatrix}\dot{V}_{\mathrm{U}}\\ \dot{V}_{\mathrm{V}}\\ \dot{V}_{\mathrm{W}}\end{bmatrix}=\mathrm{j}\omega\begin{bmatrix}L&M&M\\ M&L&M\\ M&M&L\end{bmatrix}\begin{bmatrix}\dot{I}_{\mathrm{U}}\\ \dot{I}_{\mathrm{V}}\\ \dot{I}_{\mathrm{W}}\end{bmatrix}
$$

の関係が成り立つ。ただし，巻線の抵抗は無視できるものとする。$\dot{V}_{\mathrm{U}}$ についての関係式は，

$$
\dot{V}_{\mathrm{U}}=\mathrm{j}\omega(L\dot{I}_{\mathrm{U}}+M\dot{I}_{\mathrm{V}}+M\dot{I}_{\mathrm{W}})
$$

であり，②式より，

$$
\dot{V}_{\mathrm{U}}=\mathrm{j}\omega L\left(\dot{I}_{\mathrm{U}}+\frac{1}{2}\dot{I}_{\mathrm{V}}+\frac{1}{2}\dot{I}_{\mathrm{W}}\right)
$$

と変形できる。相間の位相差が $\dfrac{2\pi}{3}$ であることに注意してベクトル合成すると，

$$
\dot{V}_{\mathrm{U}}=\text{［(5)］}\ \mathrm{j}\omega L\dot{I}_{\mathrm{U}}
$$

となる。

![図1 三相変圧器用三脚鉄心。脚部は透磁率μ，長さl，断面積Sで，U，V，Wの各相にN回の巻線が施され，U相に電流Iが流れる。継鉄部の透磁率は無限大。U相とV相の脚を通る積分路を破線で示す](/diagrams/questions/2011/2011-primary-theory-q02-fig01.png)

![図2 三脚鉄心のU，V，W相巻線をY結線し，対称三相交流電源に接続した図。各相の電圧VU，VV，VWと電流IU，IV，IWを示す](/diagrams/questions/2011/2011-primary-theory-q02-fig02.png)

### 問2の解答群

- (イ) $H_1l+H_2l=N^2I$
- (ロ) $\dfrac{3\mu NI}{2l}$
- (ハ) $\dfrac{2\mu NS}{3l}$
- (ニ) $H_1$
- (ホ) $\dfrac{2\mu N^2S}{3l}$
- (ヘ) $\infty$
- (ト) $\dfrac{1}{\sqrt{3}}$
- (チ) $H_1l+H_2l=NI$
- (リ) $\dfrac{\mu N^2S}{l}$
- (ヌ) $\dfrac{2\mu NI}{3l}$
- (ル) $\dfrac{1}{\sqrt{2}}$
- (ヲ) 0
- (ワ) $\dfrac{\mu NI}{l}$
- (カ) $\dfrac{1}{2}$
- (ヨ) $H_1l=NI$

## 解答

- (1)：(ヲ) 0
- (2)：(チ) $H_1l+H_2l=NI$
- (3)：(ヌ) $\dfrac{2\mu NI}{3l}$
- (4)：(ホ) $\dfrac{2\mu N^2S}{3l}$
- (5)：(カ) $\dfrac{1}{2}$
