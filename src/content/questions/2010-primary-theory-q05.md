---
title: "2010年度 一次試験 理論 問5 円筒導体及び円柱導体の磁界分布及び電界分布"
year: 2010
examStage: primary
subject: theory
questionNumber: 5
topics: [magnetism, electrostatics]
sourceName: "一般財団法人 電気技術者試験センター 平成22年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20100904_ch_second_q01.pdf#page=12"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20100904_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 12〜13ページ（冊子9〜10ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2010年度の電験二種一次試験、理論の問5。円筒導体及び円柱導体の磁界分布及び電界分布に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，円筒導体及び円柱導体の磁界分布及び電界分布に関する記述である。文中の［　　］に当てはまる式又は数値を解答群の中から選びなさい。ただし，真空の透磁率を $\mu_0$，真空の誘電率を $\varepsilon_0$ とする。

a　図 1 に示すように，無限長で半径 $a$ の，厚さが無視できる円筒導体に一様に直流電流 $I$ が流れている。このとき，中心軸から $r$ 離れた点 P における磁束密度の大きさは，円筒内部 $(r<a)$ では［(1)］であり，円筒外部 $(a<r)$ では［(2)］である。

b　図 2 に示すように，無限長で半径 $a$ の円柱導体(透磁率 $\mu_0$)の内部に一様に直流電流 $I$ が流れている。このとき，中心軸から $r$ 離れた点 P における磁束密度の大きさは，円柱内部 $(r<a)$ では［(3)］であり，円柱外部 $(a<r)$ では上記 a の円筒導体の場合と同じ［(2)］である。

c　図 3 に示すように，半径が異なり厚さが無視できる十分長い円筒導体が二つあり，同心に配置されている。その一端に電圧 $V$ の直流電源，他端に抵抗 $R$ の負荷が接続されている。内側円筒導体の半径を $a$，外側円筒導体の半径を $b$ とするとき，中心軸から $r$ 離れた点 P における周方向の磁界の強さは導体間 $(a<r<b)$ において，［(2)］を $\mu_0$ で除し，$I=\dfrac{V}{R}$ の関係を用いて $I$ を消去することにより［(4)］である。ただし，電流は円筒導体中を軸方向に一様に流れるものとする。

d　図 3 の場合，内側導体と外側導体には電位差 $V$ が存在するため，向かい合う両導体には誘導電荷が生じ，導体間には電界が生じる。ここで，単位長さ当たり $\lambda$ の電荷密度を仮定すると，中心軸から $r$ 離れた点 P における径方向の電界の大きさ $E_{\mathrm{r}}$ は，導体間 $(a<r<b)$ で $E_{\mathrm{r}}=\dfrac{\lambda}{2\pi\varepsilon_0r}$ となる。$V=-\int_b^aE_{\mathrm{r}}\mathrm{d}r=\dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{b}{a}$ の関係を用いて $\lambda$ を消去すると，$E_{\mathrm{r}}$ は［(5)］である。

![図1 厚さが無視できる半径aの円筒導体に，軸方向に一様に電流Iが流れている](/diagrams/questions/2010/2010-primary-theory-q05-fig01.png)

![図2 半径aの円柱導体の内部に，軸方向に一様に電流Iが流れている](/diagrams/questions/2010/2010-primary-theory-q05-fig02.png)

![図3 半径aの内側円筒導体と半径bの外側円筒導体を同心に配置し，一端に電圧Vの直流電源，他端に抵抗Rを接続して電流Iが流れている](/diagrams/questions/2010/2010-primary-theory-q05-fig03.png)

### 問5の解答群

- (イ) $\dfrac{I}{2\pi r}$
- (ロ) $\dfrac{V}{4\pi r^2R}$
- (ハ) $\dfrac{\mu_0I}{4\pi r^2}$
- (ニ) $\dfrac{V}{r\ln\dfrac{b}{a}}$
- (ホ) $\dfrac{3\mu_0Ir^2}{4\pi a^3}$
- (ヘ) $\dfrac{r\ln\dfrac{b}{a}}{4\pi\varepsilon_0V}$
- (ト) $\mu_0I$
- (チ) $\dfrac{V}{2\pi rR}$
- (リ) 0
- (ヌ) $\dfrac{\mu_0Ir}{2\pi a^2}$
- (ル) $\dfrac{V}{\pi r^2R}$
- (ヲ) $\dfrac{\mu_0I}{2\pi r}$
- (ワ) $\dfrac{Vr}{4\pi^2\varepsilon_0{}^2\ln\dfrac{b}{a}}$
- (カ) $\dfrac{\mu_0I}{\pi r^2}$
- (ヨ) $\dfrac{\mu_0I}{2\pi r^2}$

## 解答

- (1)：(リ) 0
- (2)：(ヲ) $\dfrac{\mu_0I}{2\pi r}$
- (3)：(ヌ) $\dfrac{\mu_0Ir}{2\pi a^2}$
- (4)：(チ) $\dfrac{V}{2\pi rR}$
- (5)：(ニ) $\dfrac{V}{r\ln\dfrac{b}{a}}$
