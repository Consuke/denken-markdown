---
title: "2018年度 一次試験 理論 問7 バイポーラトランジスタを用いた増幅回路"
year: 2018
examStage: primary
subject: theory
questionNumber: 7
topics: [electronics]
sourceName: "一般財団法人 電気技術者試験センター 平成30年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_q01.pdf#page=14"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 14〜15ページ（冊子11〜12ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2018年度の電験二種一次試験、理論の問7。バイポーラトランジスタを用いた増幅回路に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題であり，問7又は問8のどちらかを選んで解答すること。両方解答すると採点されません。

次の文章は，バイポーラトランジスタを用いた増幅回路に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図 1 の増幅回路は，使用する周波数帯域において容量 $C_{\mathrm{E}}$ のインピーダンスが十分に小さく短絡とみなせるとき，図 2 の小信号等価回路で表される。ここで $h_{\mathrm{ie}}$ 及び $h_{\mathrm{fe}}$ はそれぞれエミッタ接地されたバイポーラトランジスタの入力インピーダンスと電流増幅率である。

図 2 においてトランジスタのベース－エミッタ間電圧 $v_{\mathrm{be}}$ 及び $R_{\mathrm{E1}}$ の両端の電圧は，電流 $i_{\mathrm{b}}$ を用いてそれぞれ［(1)］及び［(2)］と表される。これらの電圧の和は入力電圧 $v_{\mathrm{in}}$ となることから，電流 $i_{\mathrm{b}}$ は入力電圧を用いて［(3)］と表される。電流 $i_{\mathrm{b}}$ は増幅回路の入力電流であるから，増幅回路の入力インピーダンス $\dfrac{v_{\mathrm{in}}}{i_{\mathrm{b}}}$ は［(4)］となる。一方，出力電圧 $v_{\mathrm{out}}$ は $v_{\mathrm{out}}=-R_{\mathrm{C}}h_{\mathrm{fe}}i_{\mathrm{b}}$ であるから，$i_{\mathrm{b}}=$［(3)］を代入することにより，増幅回路の電圧利得 $\dfrac{v_{\mathrm{out}}}{v_{\mathrm{in}}}$ は［(5)］となる。

![図1 増幅回路。入力vinとバイアス電源VBBがベースに接続され，エミッタにRE1とRE2（CEが並列）が直列に接続される。コレクタは抵抗RCを経て電源VCCに接続され，コレクタの電圧がVout+vout](/diagrams/questions/2018/2018-primary-theory-q07-fig01.png)

図 1

![図2 小信号等価回路。入力vinから電流ibがhie（電圧vbe）を流れ，電流源hfe ibとRE1がhieの他端に接続される。出力側に抵抗RC（電圧vout）が接続される](/diagrams/questions/2018/2018-primary-theory-q07-fig02.png)

図 2

### 問7の解答群

- (イ) $h_{\mathrm{ie}}+R_{\mathrm{E1}}(1+h_{\mathrm{fe}})$
- (ロ) $\dfrac{h_{\mathrm{fe}}R_{\mathrm{C}}}{h_{\mathrm{ie}}+R_{\mathrm{E1}}(1+h_{\mathrm{fe}})}$
- (ハ) $h_{\mathrm{ie}}i_{\mathrm{b}}$
- (ニ) $\dfrac{-h_{\mathrm{fe}}R_{\mathrm{C}}}{h_{\mathrm{ie}}+R_{\mathrm{E1}}(1+h_{\mathrm{fe}})}$
- (ホ) $\dfrac{v_{\mathrm{in}}}{h_{\mathrm{ie}}+R_{\mathrm{E1}}(1+h_{\mathrm{fe}})}$
- (ヘ) $\left[h_{\mathrm{ie}}+R_{\mathrm{E1}}(1+h_{\mathrm{fe}})\right]v_{\mathrm{in}}$
- (ト) $h_{\mathrm{ie}}$
- (チ) $R_{\mathrm{E1}}(1+h_{\mathrm{fe}})i_{\mathrm{b}}$
- (リ) $\dfrac{v_{\mathrm{in}}}{h_{\mathrm{ie}}}$
- (ヌ) $h_{\mathrm{ie}}+R_{\mathrm{E1}}$
- (ル) $v_{\mathrm{in}}$
- (ヲ) $\dfrac{-h_{\mathrm{fe}}R_{\mathrm{C}}}{h_{\mathrm{ie}}}$
- (ワ) $\dfrac{i_{\mathrm{b}}}{h_{\mathrm{ie}}}$
- (カ) $R_{\mathrm{E1}}i_{\mathrm{b}}$
- (ヨ) $\dfrac{i_{\mathrm{b}}}{R_{\mathrm{E1}}(1+h_{\mathrm{fe}})}$

## 解答

- (1)：(ハ) $h_{\mathrm{ie}}i_{\mathrm{b}}$
- (2)：(チ) $R_{\mathrm{E1}}(1+h_{\mathrm{fe}})i_{\mathrm{b}}$
- (3)：(ホ) $\dfrac{v_{\mathrm{in}}}{h_{\mathrm{ie}}+R_{\mathrm{E1}}(1+h_{\mathrm{fe}})}$
- (4)：(イ) $h_{\mathrm{ie}}+R_{\mathrm{E1}}(1+h_{\mathrm{fe}})$
- (5)：(ニ) $\dfrac{-h_{\mathrm{fe}}R_{\mathrm{C}}}{h_{\mathrm{ie}}+R_{\mathrm{E1}}(1+h_{\mathrm{fe}})}$
