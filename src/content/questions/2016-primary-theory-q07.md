---
title: "2016年度 一次試験 理論 問7 エミッタフォロワ（コレクタ接地増幅回路）"
year: 2016
examStage: primary
subject: theory
questionNumber: 7
topics: [electronics]
sourceName: "一般財団法人 電気技術者試験センター 平成28年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_q01.pdf#page=16"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 16〜17ページ（冊子13〜14ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2016年度の電験二種一次試験、理論の問7。エミッタフォロワ（コレクタ接地増幅回路）に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題であり，問7又は問8のどちらかを選んで解答すること。両方解答すると採点されません。

次の文章は，増幅回路に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図 1 の回路は［(1)］接地増幅回路又はエミッタフォロワと呼ばれる回路であり，その小信号等価回路(交流等価回路)は図 2 で与えられる。

図 2 において，電流 $i_{\mathrm{b}}$ が図に示す向きに流れるとき，$r_{\mathrm{e}}$ 及び $R_{\mathrm{E}}$ に流れる電流 $i_{\mathrm{out}}$ は［(2)］となる。よって，出力電圧 $v_{\mathrm{out}}$ は，

$$
v_{\mathrm{out}}=\text{［(2)］}\times R_{\mathrm{E}}\quad\cdots\cdots\text{\textcircled{1}}
$$

と表される。一方，図 2 中の点線で表す経路にキルヒホッフの電圧則を適用することで，入力電圧 $v_{\mathrm{in}}$ を，

$$
v_{\mathrm{in}}=\text{［(3)］}\quad\cdots\cdots\text{\textcircled{2}}
$$

と表すことができる。図 1 の回路の電圧利得 $\dfrac{v_{\mathrm{out}}}{v_{\mathrm{in}}}$ は①式及び②式を用いて，$\dfrac{v_{\mathrm{out}}}{v_{\mathrm{in}}}=$［(4)］と導かれる。この結果に図 2 中の数値を代入し，電圧利得 $\dfrac{v_{\mathrm{out}}}{v_{\mathrm{in}}}$ を求めることで，エミッタフォロワは［(5)］ことが分かる。

![図1 エミッタフォロワ回路。入力vinがコンデンサC1を経て，R1とR2で分圧されたベースに接続され，コレクタは電源VCCに，エミッタは抵抗REとコンデンサC2（出力）に接続される](/diagrams/questions/2016/2016-primary-theory-q07-fig01.png)

図 1

![図2 小信号等価回路。入力vinから電流ibがrb=50Ωを流れ，電流源βib（β=200）と合流して電流ioutがre=2.6ΩとRE=100Ωを流れる。REの両端の電圧がvout](/diagrams/questions/2016/2016-primary-theory-q07-fig02.png)

図 2

### 問7の解答群

- (イ) エミッタ
- (ロ) ベース
- (ハ) コレクタ
- (ニ) $r_{\mathrm{b}}i_{\mathrm{b}}+(1+\beta)r_{\mathrm{e}}i_{\mathrm{b}}$
- (ホ) $\dfrac{-\beta R_{\mathrm{E}}}{r_{\mathrm{b}}+(1+\beta)r_{\mathrm{e}}}$
- (ヘ) $r_{\mathrm{b}}i_{\mathrm{b}}+\beta(r_{\mathrm{e}}+R_{\mathrm{E}})i_{\mathrm{b}}$
- (ト) $\dfrac{-(1+\beta)R_{\mathrm{E}}}{r_{\mathrm{b}}+\beta(r_{\mathrm{e}}+R_{\mathrm{E}})}$
- (チ) $i_{\mathrm{b}}$
- (リ) $(1+\beta)i_{\mathrm{b}}$
- (ヌ) $\beta i_{\mathrm{b}}$
- (ル) $\dfrac{(1+\beta)R_{\mathrm{E}}}{r_{\mathrm{b}}+(1+\beta)(r_{\mathrm{e}}+R_{\mathrm{E}})}$
- (ヲ) $r_{\mathrm{b}}i_{\mathrm{b}}+(1+\beta)(r_{\mathrm{e}}+R_{\mathrm{E}})i_{\mathrm{b}}$
- (ワ) 非反転増幅回路であり，ほぼ 1 倍の電圧利得を有する
- (カ) 反転増幅回路であり，大きな電圧利得を有する
- (ヨ) 反転増幅回路であり，ほぼ −1 倍の電圧利得を有する

## 解答

- (1)：(ハ) コレクタ
- (2)：(リ) $(1+\beta)i_{\mathrm{b}}$
- (3)：(ヲ) $r_{\mathrm{b}}i_{\mathrm{b}}+(1+\beta)(r_{\mathrm{e}}+R_{\mathrm{E}})i_{\mathrm{b}}$
- (4)：(ル) $\dfrac{(1+\beta)R_{\mathrm{E}}}{r_{\mathrm{b}}+(1+\beta)(r_{\mathrm{e}}+R_{\mathrm{E}})}$
- (5)：(ワ) 非反転増幅回路であり，ほぼ 1 倍の電圧利得を有する
