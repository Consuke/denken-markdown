---
title: "2015年度 一次試験 理論 問7 MOSFETを用いたゲート接地増幅回路"
year: 2015
examStage: primary
subject: theory
questionNumber: 7
topics: [electronics]
sourceName: "一般財団法人 電気技術者試験センター 平成27年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_q01.pdf#page=16"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 16〜17ページ（冊子13〜14ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2015年度の電験二種一次試験、理論の問7。MOSFETを用いたゲート接地増幅回路に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題であり，問7又は問8のどちらかを選んで解答すること。なお，両方解答すると採点されません。

次の文章は，図 1 に示す MOSFET を用いた増幅回路に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。ただし，図 1 は増幅回路の交流成分のみを考慮しており，MOSFET の交流等価回路は図 2 で表されるものとする。また，抵抗 $R_{\mathrm{L}}$ を 25 kΩ，伝達コンダクタンス $g_{\mathrm{m}}$ を 1.0 mS とする。

図 2 の MOSFET の交流等価回路を使って得られる図 1 の増幅回路の交流等価回路において，$v_{\mathrm{gs}}$ は $v_{\mathrm{gs}}=$［(1)］であるので，電流 $i_{\mathrm{in}}$ は $i_{\mathrm{in}}=$［(2)］となる。この結果に数値を代入すると，図 1 の増幅回路の入力抵抗が $\dfrac{v_{\mathrm{in}}}{i_{\mathrm{in}}}=$［(3)］ kΩ であることが分かる。さらに，$i_{\mathrm{L}}$ は $i_{\mathrm{in}}$ に等しいので，$v_{\mathrm{out}}$ を $R_{\mathrm{L}}$，$g_{\mathrm{m}}$，$v_{\mathrm{in}}$ を用いて表すと，$v_{\mathrm{out}}=$［(4)］であることが分かる。この結果に数値を代入すると，増幅度 $\dfrac{v_{\mathrm{out}}}{v_{\mathrm{in}}}$ は $\dfrac{v_{\mathrm{out}}}{v_{\mathrm{in}}}=$［(5)］倍となる。

![図1 MOSFETを用いた増幅回路。ゲートが接地され，ソースに入力電圧vin（電流iin）が接続され，ドレーンに負荷抵抗RL（電流iL）と出力電圧voutの端子が接続される](/diagrams/questions/2015/2015-primary-theory-q07-fig01.png)

図 1

![図2 MOSFETの交流等価回路。ドレーンとソースの間に電流源gm vgsがあり，ゲートとソースの間の電圧がvgs](/diagrams/questions/2015/2015-primary-theory-q07-fig02.png)

図 2

### 問7の解答群

- (イ) 1.0
- (ロ) $-v_{\mathrm{in}}$
- (ハ) $-g_{\mathrm{m}}R_{\mathrm{L}}v_{\mathrm{in}}$
- (ニ) $-g_{\mathrm{m}}v_{\mathrm{in}}$
- (ホ) $g_{\mathrm{m}}v_{\mathrm{in}}$
- (ヘ) $g_{\mathrm{m}}R_{\mathrm{L}}v_{\mathrm{in}}$
- (ト) $2v_{\mathrm{in}}$
- (チ) 5.0
- (リ) $v_{\mathrm{in}}$
- (ヌ) $\dfrac{g_{\mathrm{m}}R_{\mathrm{L}}v_{\mathrm{in}}}{2}$
- (ル) $\dfrac{g_{\mathrm{m}}v_{\mathrm{in}}}{2}$
- (ヲ) −25
- (ワ) 2.0
- (カ) 25
- (ヨ) −1.0

## 解答

- (1)：(ロ) $-v_{\mathrm{in}}$
- (2)：(ホ) $g_{\mathrm{m}}v_{\mathrm{in}}$
- (3)：(イ) 1.0
- (4)：(ヘ) $g_{\mathrm{m}}R_{\mathrm{L}}v_{\mathrm{in}}$
- (5)：(カ) 25
