---
title: "2016年度 一次試験 機械 問3 昇圧チョッパの動作と波形"
year: 2016
examStage: primary
subject: machine
questionNumber: 3
topics: [dc-converters]
sourceName: "一般財団法人 電気技術者試験センター 平成28年度第二種電気主任技術者一次試験 機械科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_q03.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2016年度の電験二種一次試験、機械の問3。昇圧チョッパの動作と波形に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，チョッパに関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図 1 の［(1)］チョッパの動作を考える。入力電圧は一定値 $V_{\mathrm{in}}$ [V]とし，コンデンサの静電容量 $C$ [F]は十分に大きく，出力の電圧及び電流を一定値 $V_{\mathrm{out}}$ [V]及び $I_{\mathrm{out}}$ [A]と仮定する。バルブデバイス S 及びダイオード $\mathrm{D_1}$，$\mathrm{D_2}$ は理想スイッチ，理想ダイオードとする。バルブデバイス S は，周期的にオンとオフを繰り返し，1 周期中のオンしている時間を $T_{\mathrm{on}}$ [s]，オフしている時間を $T_{\mathrm{off}}$ [s]とすると，周期は $T_{\mathrm{on}}+T_{\mathrm{off}}$ となる。また，直流リアクトルのインダクタンスを $L$ [H]とし，入力電流は常に $i_{\mathrm{in}}>0$ とする。

ここで，S がオンしている $T_{\mathrm{on}}$ の期間中は，直流リアクトルには入力電圧 $V_{\mathrm{in}}$ が印加して $v_{\mathrm{L}}=V_{\mathrm{in}}$ となり，入力電流 $i_{\mathrm{in}}$ [A]の単位時間当たりの変化は，$\dfrac{\mathrm{d}i_{\mathrm{in}}}{\mathrm{d}t}=\dfrac{V_{\mathrm{in}}}{L}$ [A/s]となる。一方，S がオフしている $T_{\mathrm{off}}$ の期間中は，$\dfrac{\mathrm{d}i_{\mathrm{in}}}{\mathrm{d}t}=$［(2)］となる。

チョッパが動作してから十分に時間が経つと，入力電流 $i_{\mathrm{in}}$ は周期的な繰り返し波形となる。入力電流 $i_{\mathrm{in}}$ が周期的な繰り返し波形となるためには，［(3)］ $=0$ でなければならないので，出力電圧は，$V_{\mathrm{out}}=$［(4)］ $V_{\mathrm{in}}$ となる。このとき，ダイオード $\mathrm{D_2}$ を通る電流 $i_2$ [A]は図 2 の［(5)］の波形となる。

![図1 チョッパの回路。入力電圧Vinから直流リアクトルL（電流iin，電圧vL）を経て，バルブデバイスS（逆並列ダイオードD1）が並列に入り，ダイオードD2（電流i2）を経てコンデンサCと負荷（電圧Vout，電流Iout）に接続される](/diagrams/questions/2016/2016-primary-machine-q03-fig01.png)

図 1

![図2 電流波形。iAは0にならずに増減を繰り返す波形，iBは0の期間と減少する電流の期間を繰り返す波形，iCは増加する電流の短い期間と0の期間を繰り返す波形](/diagrams/questions/2016/2016-primary-machine-q03-fig02.png)

図 2

### 問3の解答群

- (イ) $i_{\mathrm{C}}$
- (ロ) $\dfrac{T_{\mathrm{on}}}{T_{\mathrm{off}}}$
- (ハ) $-\dfrac{V_{\mathrm{out}}}{L}$
- (ニ) $V_{\mathrm{in}}T_{\mathrm{on}}+V_{\mathrm{out}}T_{\mathrm{off}}$
- (ホ) $-\dfrac{V_{\mathrm{in}}}{L}$
- (ヘ) $i_{\mathrm{B}}$
- (ト) 降圧
- (チ) $\dfrac{T_{\mathrm{on}}+T_{\mathrm{off}}}{T_{\mathrm{off}}}$
- (リ) $\dfrac{T_{\mathrm{on}}}{T_{\mathrm{on}}+T_{\mathrm{off}}}$
- (ヌ) 昇圧
- (ル) $V_{\mathrm{in}}T_{\mathrm{on}}+(V_{\mathrm{in}}-V_{\mathrm{out}})T_{\mathrm{off}}$
- (ヲ) $\dfrac{V_{\mathrm{in}}-V_{\mathrm{out}}}{L}$
- (ワ) $V_{\mathrm{in}}T_{\mathrm{on}}-V_{\mathrm{out}}T_{\mathrm{off}}$
- (カ) $i_{\mathrm{A}}$
- (ヨ) 昇降圧

## 解答

- (1)：(ヌ) 昇圧
- (2)：(ヲ) $\dfrac{V_{\mathrm{in}}-V_{\mathrm{out}}}{L}$
- (3)：(ル) $V_{\mathrm{in}}T_{\mathrm{on}}+(V_{\mathrm{in}}-V_{\mathrm{out}})T_{\mathrm{off}}$
- (4)：(チ) $\dfrac{T_{\mathrm{on}}+T_{\mathrm{off}}}{T_{\mathrm{off}}}$
- (5)：(ヘ) $i_{\mathrm{B}}$
