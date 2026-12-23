---
title: "2009年度 一次試験 理論 問7 半導体の過剰キャリヤの減衰"
year: 2009
examStage: primary
subject: theory
questionNumber: 7
topics: [electronics]
sourceName: "一般財団法人 電気技術者試験センター 平成21年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20090905_ch_second_q01.pdf#page=16"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20090905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 16〜17ページ（冊子13〜14ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2009年度の電験二種一次試験、理論の問7。半導体の過剰キャリヤの減衰に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題ですから，このうちから1問を選んで解答してください。

次の文章は，半導体のキャリヤが非熱平衡状態から熱平衡状態に戻るときの過渡状態に関する記述である。文中の［　　］に当てはまる式又は語句を解答群の中から選び，その記号をマークシートに記入しなさい。

図のように，熱平衡状態にある n 形半導体に光を照射して，一様に過剰キャリヤを生成させた後，光の照射を止めた場合の過剰キャリヤの減衰過程を考察する。熱平衡状態にあるときの n 形半導体の電子密度を $n_0$，正孔密度を $p_0$ とする。光照射による外部エネルギーを得て，生成された過剰キャリヤの過剰電子密度を $\varDelta n$，過剰正孔密度を $\varDelta p$ とする。これら過剰キャリヤは対生成であるので，$\varDelta n$ と $\varDelta p$ の量的関係は［(1)］である。光照射を止めた直後では，電子密度 $n$ と正孔密度 $p$ は $n=n_0+\varDelta n$ 及び $p=p_0+\varDelta p$ である。なお，ここではキャリヤの生成量が少なく，$\varDelta n\ll n_0$，$\varDelta p\ll n_0$ である場合を考える。

二つのエネルギー準位間において，単位体積当たり高いエネルギー準位へ単位時間に遷移する電子の数を $R_{up}$，低いエネルギー準位へ単位時間に遷移する電子の数を $R_{down}$ とすると，$R_{up}=K_{up}n_0p_0$ 及び $R_{down}=K_{down}(n_0+\varDelta n)(p_0+\varDelta p)$ (ただし，$K_{up}$ 及び $K_{down}$ は比例定数)と書ける。この場合，$\varDelta n\ll n_0$，$\varDelta p\ll n_0$ であるので，光照射を止めた後も熱平衡状態に近いとして，$K=K_{up}=K_{down}$ とする。このとき，単位体積当たり単位時間に再結合する正味の電子の数 $R$ は $R_{down}-R_{up}$ であり，$\varDelta n\ll n_0$，$\varDelta p\ll n_0$ 及び n 形半導体 $(n_0\gg p_0)$ であることに注意すれば，

$$
R=\text{［(2)］}\quad\cdots\cdots\text{\textcircled{1}}
$$

と近似される。このことから $\varDelta p$ の減少する時間的変化を表す等式は

$$
\text{［(3)］}\quad\cdots\cdots\text{\textcircled{2}}
$$

と書ける。時刻 $t=0$ における過剰正孔密度を $\varDelta p(0)$ とするとき②式を解けば

$$
\varDelta p=\text{［(4)］}\quad\cdots\cdots\text{\textcircled{3}}
$$

となる。ここで $\tau_p=\dfrac{1}{Kn_0}$ としたとき，$\tau_p$ を正孔の［(5)］という。

![両端に電極端子を接続した板状のn形半導体の上面に光を一様に照射している図](/diagrams/questions/2009/2009-primary-theory-q07-fig01.png)

### 問7の解答群

- (イ) $-\dfrac{\mathrm{d}\varDelta p}{\mathrm{d}t}=K\varDelta p$
- (ロ) $\varDelta n=\varDelta p$
- (ハ) $\varDelta n>\varDelta p$
- (ニ) $\varDelta p(0)\mathrm{e}^{Kn_0t}$
- (ホ) 周期
- (ヘ) $-\dfrac{\mathrm{d}\varDelta p}{\mathrm{d}t}=Kn_0\varDelta p$
- (ト) $\varDelta n<\varDelta p$
- (チ) 寿命
- (リ) 結合速度
- (ヌ) $Kn_0\varDelta p$
- (ル) $\dfrac{\mathrm{d}\varDelta p}{\mathrm{d}t}=Kn_0\varDelta p$
- (ヲ) $(p_0+\varDelta p)+\varDelta p(0)\mathrm{e}^{-Kn_0t}$
- (ワ) $K\varDelta n\varDelta p$
- (カ) $K\varDelta p$
- (ヨ) $\varDelta p(0)\mathrm{e}^{-Kn_0t}$

## 解答

- (1)：(ロ) $\varDelta n=\varDelta p$
- (2)：(ヌ) $Kn_0\varDelta p$
- (3)：(ヘ) $-\dfrac{\mathrm{d}\varDelta p}{\mathrm{d}t}=Kn_0\varDelta p$
- (4)：(ヨ) $\varDelta p(0)\mathrm{e}^{-Kn_0t}$
- (5)：(チ) 寿命
