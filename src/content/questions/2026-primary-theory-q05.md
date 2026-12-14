---
title: "2026年度 一次試験 理論 問5 RLC直列回路の共振とQ値"
year: 2026
examStage: primary
subject: theory
questionNumber: 5
topics: [ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 令和8年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20260830_ch_second_q01.pdf#page=12"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20260830_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 12〜13ページ（冊子9〜10ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-11-28"
updatedAt: "2026-12-14"
reviewStatus: published
sample: false
description: "2026年度の電験二種一次試験、理論の問5。RLC直列回路の共振とQ値に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，交流回路の共振現象に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図の回路は電圧 $\dot V=V\angle0$ で角周波数 $\omega$ の正弦波交流電源，抵抗 $R$，インダクタ $L$，キャパシタ $C$ から構成される RLC 直列回路である。回路には電流 $\dot I$ が流れており，角周波数 $\omega$ は可変である。

この回路が角周波数 $\omega=\omega_0$ において共振状態にあるとする。このとき，インダクタの電圧 $\dot V_{\mathrm{L}}$ とキャパシタの電圧 $\dot V_{\mathrm{C}}$ の大きさは等しく，位相差は［(1)］[rad]となり，回路には大きさ $I_0=$［(2)］の電流が流れる。

この回路の $Q$ 値(Quality Factor)の定義として，

$$
Q=\frac{\text{共振時のインダクタの無効電力}}{\text{共振時の抵抗の有効電力}}
$$

を用いれば，$Q=$［(3)］となる。

また，共振状態では，インダクタの電圧の大きさ $V_{\mathrm{L}}$ は，$V$，$R$，$L$ 及び $\omega_0$ を用いて $V_{\mathrm{L}}=$［(4)］と表され，$R$，$L$ 及び $C$ が［(5)］の条件を満たすとき，$V_{\mathrm{L}}>V$ となる。

![電圧Vの交流電源に抵抗R，インダクタL，キャパシタCを直列に接続したRLC直列回路。電流I，インダクタの電圧VL，キャパシタの電圧VCを示す](/diagrams/questions/2026/2026-primary-theory-q05-fig01.png)

### 問5の解答群

- (イ) $\dfrac{V}{\omega_0L}$
- (ロ) $\dfrac{\omega_0L}{R}$
- (ハ) $\dfrac{R}{\omega_0L}V$
- (ニ) $\omega_0CV$
- (ホ) $\dfrac{\pi}{2}$
- (ヘ) $0$
- (ト) $\dfrac{V}{R}$
- (チ) $\dfrac{\omega_0L}{R}V$
- (リ) $R\sqrt{\dfrac{L}{C}}>1$
- (ヌ) $\dfrac{R}{\omega_0L}$
- (ル) $\dfrac{1}{R}\sqrt{\dfrac{L}{C}}>1$
- (ヲ) $\pi$
- (ワ) $\dfrac{1}{R}\sqrt{\dfrac{C}{L}}>1$
- (カ) $\dfrac{1}{\omega_0RL}$
- (ヨ) $\dfrac{1}{\omega_0RL}V$

## 解答

- (1)：(ヲ) $\pi$
- (2)：(ト) $\dfrac{V}{R}$
- (3)：(ロ) $\dfrac{\omega_0L}{R}$
- (4)：(チ) $\dfrac{\omega_0L}{R}V$
- (5)：(ル) $\dfrac{1}{R}\sqrt{\dfrac{L}{C}}>1$

## 独自解説

### この問題のポイント

共振とは、インダクタのリアクタンスとキャパシタのリアクタンスが等しくなる状態、つまり $\omega_0L=\dfrac{1}{\omega_0C}$ です。このとき $L$ と $C$ の電圧は打ち消し合い、電源から見ると回路は抵抗 $R$ だけに見えます。これが分かれば、5つの空欄はすべて順番に解けます。

### 解き方

**(1) $\dot V_{\mathrm{L}}$ と $\dot V_{\mathrm{C}}$ の位相差**

直列回路なので、$L$ と $C$ には同じ電流 $\dot I$ が流れます。インダクタの電圧は電流より $\dfrac{\pi}{2}$ 進み、キャパシタの電圧は電流より $\dfrac{\pi}{2}$ 遅れます。

$$
\dot V_{\mathrm{L}}=j\omega L\dot I,\qquad \dot V_{\mathrm{C}}=-j\frac{1}{\omega C}\dot I
$$

進みと遅れを合わせると、2つの電圧の位相差は $\dfrac{\pi}{2}+\dfrac{\pi}{2}=\pi$ です。答えは (ヲ) $\pi$ です。共振時は大きさも等しいので、$\dot V_{\mathrm{L}}+\dot V_{\mathrm{C}}=0$ となり、ちょうど打ち消し合います。

**(2) 共振時の電流**

回路のインピーダンスは

$$
\dot Z=R+j\left(\omega L-\frac{1}{\omega C}\right)
$$

です。共振時は虚部が $0$ になるので $\dot Z=R$ となり、電流の大きさは

$$
I_0=\frac{V}{R}
$$

です。答えは (ト) です。このとき、インピーダンスは最小、電流は最大になります。

**(3) Q値**

共振時のインダクタの無効電力は $\omega_0L I_0^2$、抵抗の有効電力は $RI_0^2$ です。定義どおりに割り算すると、$I_0^2$ が約分で消えます。

$$
Q=\frac{\omega_0LI_0^2}{RI_0^2}=\frac{\omega_0L}{R}
$$

答えは (ロ) です。

**(4) インダクタの電圧**

$V_{\mathrm{L}}=\omega_0L\times I_0$ に (2) の $I_0=\dfrac{V}{R}$ を代入します。

$$
V_{\mathrm{L}}=\omega_0L\cdot\frac{V}{R}=\frac{\omega_0L}{R}V=QV
$$

答えは (チ) です。インダクタには電源電圧の $Q$ 倍の電圧がかかることが分かります。

**(5) $V_{\mathrm{L}}>V$ となる条件**

(4) より、$V_{\mathrm{L}}>V$ は $Q=\dfrac{\omega_0L}{R}>1$ と同じ意味です。共振角周波数 $\omega_0=\dfrac{1}{\sqrt{LC}}$ を代入すると

$$
\frac{\omega_0L}{R}=\frac{1}{R}\cdot\frac{L}{\sqrt{LC}}=\frac{1}{R}\sqrt{\frac{L}{C}}>1
$$

となります。答えは (ル) です。

### 間違えやすいところ

- (1) で「インダクタもキャパシタも電流と $\dfrac{\pi}{2}$ ずれる」ことから、(ホ) $\dfrac{\pi}{2}$ を選んでしまう。問われているのは $\dot V_{\mathrm{L}}$ と $\dot V_{\mathrm{C}}$ どうしの位相差なので、進みと遅れを足して $\pi$ です。
- (5) の選択肢は、$\sqrt{\dfrac{L}{C}}$ と $\sqrt{\dfrac{C}{L}}$、$R$ を掛けるか割るかの組み合わせが並んでいます。(リ) や (ワ) と取り違えないよう、$\dfrac{L}{\sqrt{LC}}=\sqrt{\dfrac{L}{C}}$ を自分で式変形して確かめましょう。
- 「電源電圧より大きな電圧が $L$ や $C$ にかかることはない」と思い込まないこと。直列共振では $L$ と $C$ にそれぞれ電源電圧の $Q$ 倍の電圧がかかり、$Q>1$ なら電源電圧を超えます。

## 関連知識

- [交流とは？ 電子が「行ったり来たり」するイメージで、コイル・コンデンサ・三相までつなげる](/articles/what-is-ac/)
- [三角関数と複素数を一気に理解！交流回路で j を使う理由](/articles/complex-numbers-ac-circuits/)
- [2021年度 一次試験 理論 問4 LC並列回路を含む交流回路の共振と有効電力](/questions/2021-primary-theory-q04/)
