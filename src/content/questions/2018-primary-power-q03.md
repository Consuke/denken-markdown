---
title: "2018年度 一次試験 電力 問3 平行2回線送電線の回線選択リレー方式"
year: 2018
examStage: primary
subject: power
questionNumber: 3
topics: [protection, transmission]
sourceName: "一般財団法人 電気技術者試験センター 平成30年度第二種電気主任技術者一次試験 電力科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_q02.pdf#page=6"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 6〜7ページ（冊子3〜4ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2018年度の電験二種一次試験、電力の問3。平行2回線送電線の回線選択リレー方式に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，送電線保護リレーに関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

［(1)］は，平行 2 回線送電線路の保護リレー方式として，66～77 kV 級送電線路を主体に広く採用されている。この方式は，保護対象区間の範囲内の 1 回線事故の場合に，電源端では事故回線に流れる事故電流が健全回線に流れる事故電流と比べて［(2)］こと，及び，非電源端では両回線で事故電流の方向が反対になることを利用して事故回線を検出する。

送電線の短絡保護にこの保護リレー方式を適用した，両端が電源端である図の平行 2 回線送電線路において，A 端からの距離の比率が $a$ の地点(A 端と B 端の間の保護範囲内に限る。)で短絡事故が発生し，A 端，B 端から短絡電流 $I_{\mathrm{A}}$，$I_{\mathrm{B}}$ が流入した場合を想定する。また，A 端における各送電線の電流 $I_{\mathrm{A1}}$，$I_{\mathrm{A2}}$ に対する変流器の 2 次電流を $i_{\mathrm{A1}}$，$i_{\mathrm{A2}}$ とすると，A 端のリレーに流れる電流 $i_{\mathrm{AR}}$ は $i_{\mathrm{AR}}=i_{\mathrm{A1}}-i_{\mathrm{A2}}$ と表されるものとする。ここで，同じ変流比で $I_{\mathrm{A}}$，$I_{\mathrm{B}}$ を変換したものを $i_{\mathrm{A}}$，$i_{\mathrm{B}}$ と表すとき，A 端のリレーに流れる電流 $i_{\mathrm{AR}}$ は $i_{\mathrm{A}}$，$i_{\mathrm{B}}$ を用いて［(3)］と表される。事故点が A 端近傍，B 端近傍，及び中間付近の場合で $i_{\mathrm{AR}}$ を比較すると，［(4)］の場合に $i_{\mathrm{AR}}$ が最も小さくなり，これがある一定値を下回ると A 端のリレーは［(5)］。

![両端が電源の平行2回線送電線路。A端からの距離の比率aの地点で一方の回線に短絡事故が発生し，A端からIA，B端からIBの短絡電流が流入する。A端の変流器は交差接続され，リレーにiAR=iA1−iA2が流れる](/diagrams/questions/2018/2018-primary-power-q03-fig01.png)

### 問3の解答群

- (イ) B 端近傍
- (ロ) $\left(1-\dfrac{a}{2}\right)\times i_{\mathrm{A}}+\dfrac{1-a}{2}\times i_{\mathrm{B}}$
- (ハ) 方向比較リレー方式
- (ニ) 回線選択リレー方式
- (ホ) 動作しない
- (ヘ) 大きくなる
- (ト) $(1-a)\times(i_{\mathrm{A}}+i_{\mathrm{B}})$
- (チ) 電流差動リレー方式
- (リ) 誤動作する
- (ヌ) A 端近傍
- (ル) 小さくなる
- (ヲ) 動作する
- (ワ) $\dfrac{a}{2}\times i_{\mathrm{A}}-\dfrac{1-a}{2}\times i_{\mathrm{B}}$
- (カ) 等しくなる
- (ヨ) 中間付近

## 解答

- (1)：(ニ) 回線選択リレー方式
- (2)：(ヘ) 大きくなる
- (3)：(ト) $(1-a)\times(i_{\mathrm{A}}+i_{\mathrm{B}})$
- (4)：(イ) B 端近傍
- (5)：(ホ) 動作しない
