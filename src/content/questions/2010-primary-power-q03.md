---
title: "2010年度 一次試験 電力 問3 保護リレーシステム"
year: 2010
examStage: primary
subject: power
questionNumber: 3
topics: [protection]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者一次試験 電力科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20100904_ch_second_q02.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20100904_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種一次試験、電力の問3。保護リレーシステムに関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，保護リレーシステムに関する記述である。文中の［　　］に当てはまる最も適切な語句又は式を解答群の中から選びなさい。

保護リレーシステムにおける最も重要な機能は，系統や設備に発生した故障を高速に除去することである。このために保護リレーには［(1)］や方向距離判別の基本検出機能を有することが重要となる。

上記の機能を実現するために保護リレーシステムでは，変流器と計器用変圧器とにより電流及び電圧要素を取り込み，故障の発生を検出している。リレー方式により使用する電流要素，電圧要素が異なっており，図の●にリレーが設置されているとき，距離リレー方式では［(2)］の演算式により，回線選択リレー方式では［(3)］の演算式により，電流差動リレー方式では［(4)］の演算式により短絡故障の発生を検出している。この 3 方式のリレーにおいて最も確実に［(1)］を行えるのは［(5)］方式である。

![電源に接続されたA端とB端の間の2回線送電線1L，2L。1LのA端側に保護リレーが設置されている。A端1L，2Lのリレー入力電流がIa1，Ia2，B端1L，2Lのリレー入力電流がIb1，Ib2，A端，B端の母線のリレー入力電圧がVa，Vb](/diagrams/questions/2010/2010-primary-power-q03-fig01.png)

### 問3の解答群

- (イ) 電流差動リレー
- (ロ) 距離リレー
- (ハ) $\dfrac{\dot{V}_{\mathrm{a}}}{\dot{I}_{\mathrm{a1}}+\dot{I}_{\mathrm{b1}}}$
- (ニ) 過渡現象判別
- (ホ) $\dot{V}_{\mathrm{a}}$
- (ヘ) $\dfrac{\dot{V}_{\mathrm{a}}}{\dot{I}_{\mathrm{a1}}-\dot{I}_{\mathrm{a2}}}$
- (ト) $\dfrac{\dot{V}_{\mathrm{a}}}{\dot{I}_{\mathrm{a1}}+\dot{I}_{\mathrm{a2}}}$
- (チ) 電流変化判別
- (リ) $\dot{I}_{\mathrm{a1}}$
- (ヌ) $\dot{I}_{\mathrm{a1}}+\dot{I}_{\mathrm{b1}}$
- (ル) $\dot{I}_{\mathrm{a1}}+\dot{I}_{\mathrm{a2}}$
- (ヲ) 回線選択リレー
- (ワ) 区間判別
- (カ) $\dfrac{\dot{V}_{\mathrm{a}}}{\dot{I}_{\mathrm{a1}}}$
- (ヨ) $\dfrac{\dot{V}_{\mathrm{a}}-\dot{V}_{\mathrm{b}}}{\dot{I}_{\mathrm{a1}}+\dot{I}_{\mathrm{b1}}}$

## 解答

- (1)：(ワ) 区間判別
- (2)：(カ) $\dfrac{\dot{V}_{\mathrm{a}}}{\dot{I}_{\mathrm{a1}}}$
- (3)：(ヘ) $\dfrac{\dot{V}_{\mathrm{a}}}{\dot{I}_{\mathrm{a1}}-\dot{I}_{\mathrm{a2}}}$
- (4)：(ヌ) $\dot{I}_{\mathrm{a1}}+\dot{I}_{\mathrm{b1}}$
- (5)：(イ) 電流差動リレー
