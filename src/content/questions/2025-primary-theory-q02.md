---
title: "2025年度 一次試験 理論 問2 回転するコイルの相互インダクタンスとトルク"
year: 2025
examStage: primary
subject: theory
questionNumber: 2
topics: [magnetism, electromagnetic-induction]
sourceName: "一般財団法人 電気技術者試験センター 令和7年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20250831_ch_second_q01.pdf#page=6"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20250831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 6〜7ページ（冊子3〜4ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-11-28"
updatedAt: "2026-12-14"
reviewStatus: published
sample: false
description: "2025年度の電験二種一次試験、理論の問2。回転するコイルの相互インダクタンスとトルクに関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，回転するコイルの相互インダクタンスに関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

自己インダクタンスがそれぞれ $L_1$，$L_2$ のコイル 1 とコイル 2 がある。コイル 1 は固定されている一方で，コイル 2 は回転するようになっており，回転角が $\theta$ であるときの相互インダクタンスは，$M_0\cos\theta$ で表せるものとする。ただし，$M_0$ は定数である。このとき，$L_1$，$L_2$，$M_0$ の間には一般に［(1)］の関係が成り立つ。

コイル 1 には定電流 $I_1$ が，コイル 2 には定電流 $I_2$ が流れている。このとき，空間に蓄えられた合計の磁気エネルギー $W$ は［(2)］である。

コイル 2 の回転軸周りに発生するトルクは，仮想変位法の考え方に従って $\dfrac{\partial W}{\partial\theta}$ で求められ，それを計算すると，［(3)］となる。

さらに，時刻を $t$ とし，コイル 2 を $\theta=\omega t$ に従って角速度 $\omega$ で定速回転させると，コイル 1 に鎖交する磁束 $\Phi_1$ は［(4)］であり，ファラデーの電磁誘導の法則によりコイル 1 に発生する起電力は［(5)］となる。

### 問2の解答群

- (イ) $L_1I_1+M_0I_2\cos\omega t$
- (ロ) $\omega\left(L_1+L_2\right)\left(I_1+I_2\right)\sin\omega t$
- (ハ) $\dfrac{1}{2}\left(L_1+L_2\right)\left(I_1+I_2\right)^2+M_0I_1I_2\cos\theta$
- (ニ) $\dfrac{1}{2}\dfrac{L_1L_2\sin\theta}{M_0\cos^2\theta}I_1I_2$
- (ホ) $L_2I_2+M_0I_1\cos\omega t$
- (ヘ) $\left(L_1+L_2\right)\left(I_1+I_2\right)\cos\omega t$
- (ト) $L_1+L_2\geqq M_0$
- (チ) $-M_0I_1I_2\sin\theta$
- (リ) $L_1L_2\geqq 2{M_0}^2$
- (ヌ) $\omega M_0I_1\sin\omega t$
- (ル) $-M_0I_1I_2\cos\theta$
- (ヲ) $L_1L_2\geqq {M_0}^2$
- (ワ) $\dfrac{1}{2}L_1{I_1}^2+\dfrac{1}{2}L_2{I_2}^2+M_0I_1I_2\cos\theta$
- (カ) $\dfrac{1}{2}\dfrac{L_1L_2}{M_0\cos\theta}I_1I_2$
- (ヨ) $\omega M_0I_2\sin\omega t$

## 解答

- (1)：(ヲ) $L_1L_2\geqq {M_0}^2$
- (2)：(ワ) $\dfrac{1}{2}L_1{I_1}^2+\dfrac{1}{2}L_2{I_2}^2+M_0I_1I_2\cos\theta$
- (3)：(チ) $-M_0I_1I_2\sin\theta$
- (4)：(イ) $L_1I_1+M_0I_2\cos\omega t$
- (5)：(ヨ) $\omega M_0I_2\sin\omega t$

## 独自解説

### この問題のポイント

2つのコイルの磁気エネルギーは $W=\dfrac{1}{2}L_1I_1^2+\dfrac{1}{2}L_2I_2^2+MI_1I_2$ です。$M$ だけが角度 $\theta$ で変わるので、トルクも誘導起電力も「$M_0\cos\theta$ を微分する」だけで求まります。

### 解き方

**(1) $L_1$，$L_2$，$M_0$ の関係**

結合係数 $k=\dfrac{M}{\sqrt{L_1L_2}}$ は $0\leqq k\leqq1$ です。相互インダクタンスの最大値 $M_0$（$\theta=0$ のとき）についても $M_0\leqq\sqrt{L_1L_2}$ なので

$$
L_1L_2\geqq M_0^2
$$

となり、答えは (ヲ) です。

**(2) 磁気エネルギー**

$M=M_0\cos\theta$ を代入して

$$
W=\frac{1}{2}L_1I_1^2+\frac{1}{2}L_2I_2^2+M_0I_1I_2\cos\theta
$$

答えは (ワ) です。

**(3) トルク**

電流が一定のとき、トルクは $\dfrac{\partial W}{\partial\theta}$ で求まります。$\theta$ を含むのは第3項だけです。

$$
T=\frac{\partial W}{\partial\theta}=-M_0I_1I_2\sin\theta
$$

答えは (チ) です。

**(4) コイル1の鎖交磁束**

コイル1の鎖交磁束は、自分の電流による分 $L_1I_1$ と、コイル2の電流による分 $MI_2$ の和です。

$$
\Phi_1=L_1I_1+M_0I_2\cos\omega t
$$

答えは (イ) です。

**(5) コイル1の起電力**

$I_1$ は一定なので $L_1I_1$ は時間微分で消えます。

$$
e_1=-\frac{d\Phi_1}{dt}=-M_0I_2\cdot(-\omega\sin\omega t)=\omega M_0I_2\sin\omega t
$$

答えは (ヨ) です。

### 間違えやすいところ

- (4) でコイル2の鎖交磁束（(ホ) $L_2I_2+M_0I_1\cos\omega t$）と取り違える。コイル1に鎖交するのは「自分の $L_1I_1$」と「相手の電流 $I_2$ による $MI_2$」です。
- (5) で起電力に $I_1$ が入る (ヌ) を選んでしまう。コイル1の起電力を変化させているのは、回転で $M$ が変わることによる $I_2$ 側の磁束です。
- (1) の $2M_0^2$ や $L_1+L_2$ は、結合係数の定義を覚えていれば消せる選択肢です。

## 関連知識

- [微分積分は怖くない！](/articles/calculus-basics/)
