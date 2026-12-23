---
title: "2019年度 一次試験 電力 問4 配電線の高低圧混触とB種接地抵抗"
year: 2019
examStage: primary
subject: power
questionNumber: 4
topics: [transmission, earthing, protection]
sourceName: "一般財団法人 電気技術者試験センター 令和元年度第二種電気主任技術者一次試験 電力科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_q02.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2019年度の電験二種一次試験、電力の問4。配電線の高低圧混触とB種接地抵抗に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，配電線の高低圧混触に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

一般に低圧電路は，変圧器の［(1)］や電線等の［(2)］故障の際に高圧電路と混触を起こし，高圧側の電圧が低圧側に現れて危険となるおそれがあるため，変圧器には B 種接地工事を施して，発生する電位上昇を抑制している。

図 1 に示すように，線間電圧の大きさが $V$ の三相 3 線式電線路に接続された単相変圧器において，高低圧巻線間に混触が生じた際の低圧側電線の対地電圧 $\dot{V}_{\mathrm{R}}$ の大きさを $V_1$ 以下にするための接地抵抗 $R$ の最大値 $R_{\mathrm{M}}$ を以下のように求める。ただし，$C$ は三相線路の電線 1 条の対地静電容量，$\omega$ は電源の角周波数である。また，変圧器のインピーダンスは無視する。

図 2 に示す高低圧混触時のテブナンの定理による等価回路より，接地抵抗 $R$ に流れる電流 $\dot{I}_{\mathrm{R}}$ の大きさは［(3)］で表される。ここで，$R\ll\dfrac{1}{3\omega C}$ とすると，最大値 $R_{\mathrm{M}}$ は［(4)］で表される。なお，柱上変圧器の高圧巻線と低圧巻線の混触は，配電用変電所の［(5)］で検出され，配電用変電所の遮断器で遮断される。

![図1 配電系統における高低圧混触。線間電圧Vの三相3線式電線路の各線に対地静電容量Cがあり，単相変圧器の高低圧巻線間の混触により，低圧側の接地抵抗R（電流İR，電圧V̇R）を通じて大地に電流が流れる](/diagrams/questions/2019/2019-primary-power-q04-fig01.png)

図 1 配電系統における高低圧混触

![図2 高低圧混触時のテブナンの定理による等価回路。高圧線対地電圧を電源として，接地抵抗R（電流İR）と等価対地静電容量が直列に接続される](/diagrams/questions/2019/2019-primary-power-q04-fig02.png)

図 2 高低圧混触時のテブナンの定理による等価回路

### 問4の解答群

- (イ) 過熱
- (ロ) 過負荷
- (ハ) 励磁突入
- (ニ) 地絡保護リレー
- (ホ) 内部故障
- (ヘ) 過電流保護リレー
- (ト) カットアウトヒューズ
- (チ) アーク放電
- (リ) 断線
- (ヌ) $\dfrac{3\sqrt{3}V_1}{V\omega C}$
- (ル) $\dfrac{3V_1}{V\omega C}$
- (ヲ) $\left|\dfrac{\dfrac{V}{\sqrt{3}}}{R+\dfrac{1}{\mathrm{j}3\omega C}}\right|$
- (ワ) $\left|\dfrac{\sqrt{3}V}{R+\dfrac{1}{\mathrm{j}3\omega C}}\right|$
- (カ) $\dfrac{V_1}{\sqrt{3}V\omega C}$
- (ヨ) $\left|\dfrac{V}{R+\dfrac{1}{\mathrm{j}3\omega C}}\right|$

## 解答

- (1)：(ホ) 内部故障
- (2)：(リ) 断線
- (3)：(ヲ) $\left|\dfrac{\dfrac{V}{\sqrt{3}}}{R+\dfrac{1}{\mathrm{j}3\omega C}}\right|$
- (4)：(カ) $\dfrac{V_1}{\sqrt{3}V\omega C}$
- (5)：(ニ) 地絡保護リレー
