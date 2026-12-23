---
title: "2018年度 一次試験 機械 問3 昇降圧チョッパの電流連続モードと電流断続モード"
year: 2018
examStage: primary
subject: machine
questionNumber: 3
topics: [dc-converters]
sourceName: "一般財団法人 電気技術者試験センター 平成30年度第二種電気主任技術者一次試験 機械科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_q03.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2018年度の電験二種一次試験、機械の問3。昇降圧チョッパの電流連続モードと電流断続モードに関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，チョッパ回路に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図 1 は，［(1)］チョッパの回路図である。平滑コンデンサ $C$ の静電容量は十分に大きく，出力電圧 $V_{\mathrm{out}}$ 及び出力電流 $I_{\mathrm{out}}$ のリプルは無視できるものとする。図 2，3 は，定常状態におけるインダクタの電圧 $v_{\mathrm{L}}$ 及び電流 $i_{\mathrm{L}}$ の波形であり，スイッチ S がオンの期間を $T_{\mathrm{on}}$，オフの期間を $T_{\mathrm{off}}$ とする。

図 2 は出力電流 $I_{\mathrm{out}}$ が大きく，インダクタ電流 $i_{\mathrm{L}}$ が常に正の場合で，電流連続モードと呼び，このときの出力電圧が，$V_{\mathrm{out}}=$［(2)］となることは，よく知られている。ここで，デューティ比 $D=\dfrac{T_{\mathrm{on}}}{T_{\mathrm{on}}+T_{\mathrm{off}}}$ を用いると，$V_{\mathrm{out}}=$［(3)］ $V_{\mathrm{in}}$ と表すこともできる。

一方，出力電流 $I_{\mathrm{out}}$ を低減すると，図 3 のようにインダクタ電流 $i_{\mathrm{L}}$ に零となる期間が現れる。図 3 の場合を電流断続モード(電流不連続モード)と呼ぶ。定常状態では，インダクタ電圧 $v_{\mathrm{L}}$ の 1 周期の平均値は常に［(4)］でなければならない。電流連続モードと電流断続モードとでスイッチ S のゲート信号が同じであれば，$V_{\mathrm{out}}$ は［(5)］なる。

![図1 チョッパの回路図。電源Vin（電流i1）からスイッチS（逆並列ダイオードD1）を経て，インダクタL（電圧vL，電流iL）が並列に入り，ダイオードD2を経て平滑コンデンサCと負荷（電圧Vout，電流Iout）に接続される](/diagrams/questions/2018/2018-primary-machine-q03-fig01.png)

図 1

![図2 電流連続モードの波形。上からスイッチSのオン（Ton）・オフ（Toff），インダクタ電圧vL（オン時Vin，オフ時−Vout），インダクタ電流iL（常に正の三角波で最大値Imax），電流i1，電流i2](/diagrams/questions/2018/2018-primary-machine-q03-fig02.png)

図 2

![図3 電流断続モードの波形。上からスイッチSのオン・オフ，インダクタ電圧vL（オン時Vin，オフ時−Voutの後に0の期間），インダクタ電流iL（0となる期間を持つ三角波），電流i1，電流i2](/diagrams/questions/2018/2018-primary-machine-q03-fig03.png)

図 3

### 問3の解答群

- (イ) 昇降圧
- (ロ) 正
- (ハ) $\dfrac{T_{\mathrm{on}}}{T_{\mathrm{off}}}V_{\mathrm{in}}$
- (ニ) 降圧
- (ホ) 両者で等しく
- (ヘ) $\dfrac{T_{\mathrm{on}}+T_{\mathrm{off}}}{T_{\mathrm{off}}}V_{\mathrm{in}}$
- (ト) 負
- (チ) $D$
- (リ) 電流断続モードの方が高く
- (ヌ) $\dfrac{T_{\mathrm{on}}}{T_{\mathrm{on}}+T_{\mathrm{off}}}V_{\mathrm{in}}$
- (ル) $1-D$
- (ヲ) $\dfrac{D}{1-D}$
- (ワ) 零
- (カ) 昇圧
- (ヨ) 電流連続モードの方が高く

## 解答

- (1)：(イ) 昇降圧
- (2)：(ハ) $\dfrac{T_{\mathrm{on}}}{T_{\mathrm{off}}}V_{\mathrm{in}}$
- (3)：(ヲ) $\dfrac{D}{1-D}$
- (4)：(ワ) 零
- (5)：(リ) 電流断続モードの方が高く
