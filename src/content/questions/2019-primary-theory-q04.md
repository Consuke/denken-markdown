---
title: "2019年度 一次試験 理論 問4 コンデンサ形計器用変圧器"
year: 2019
examStage: primary
subject: theory
questionNumber: 4
topics: [measurement, ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 令和元年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_q01.pdf#page=10"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 10〜11ページ（冊子7〜8ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2019年度の電験二種一次試験、理論の問4。コンデンサ形計器用変圧器に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，コンデンサ形計器用変圧器に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図は容量分圧の原理を使って高電圧を低電圧に変換して測定する回路である。図において，$\dot{V}_1$ 及び $\omega$ は測定する電圧及びその角周波数，$C_1$ 及び $C_2$ は静電容量，$L$ はリアクトルのインダクタンス，$\dot{Z}$ は交流電圧計(図中の V)の内部インピーダンスとする。ただし，リアクトルの抵抗は交流電圧計の内部インピーダンスに比べ十分小さく，無視できるものとする。

テブナンの定理により，交流電圧計を切り離して端子 A－B から左側をみた場合のインピーダンス $\dot{Z}_0$ は，

$$
\dot{Z}_0=\frac{1}{\text{［(1)］}}
$$

であり，このときの端子 A－B 間の電圧 $\dot{V}_0$ は，

$$
\dot{V}_0=\text{［(2)］}\times\dot{V}_1
$$

となる。

交流電圧計に流れる電流を $\dot{I}$ とすれば，交流電圧計で測定される電圧 $\dot{V}_2$ は，

$$
\dot{V}_2=\dot{I}\times\dot{Z}=\frac{\text{［(2)］}\times\dot{V}_1}{\text{［(3)］}+\dot{Z}}\times\dot{Z}
$$

となる。ここで，$\dot{V}_2$ が $\dot{Z}$ の大きさに無関係になるためには［(3)］の項が零になればよく，このとき $L$，$C_1$，$C_2$ の関係は［(4)］ $=1$ で表される。

このように，回路の $L$，$C_1$，$C_2$ を［(5)］させることにより，電圧計の内部インピーダンスとは無関係に，高電圧を低電圧に変換して測定することができる。

![コンデンサ形計器用変圧器の回路。電源V̇1（角周波数ω）にC1とC2の直列回路が接続され，C2の両端の端子A，BからインダクタンスLを経て内部インピーダンスŻの交流電圧計（電圧V̇2）が接続される](/diagrams/questions/2019/2019-primary-theory-q04-fig01.png)

### 問4の解答群

- (イ) $\omega^2LC_1$
- (ロ) $\mathrm{j}\omega L+\dfrac{1}{\mathrm{j}\omega(C_1+C_2)}$
- (ハ) 減衰
- (ニ) $\dfrac{C_1+C_2}{C_1}$
- (ホ) $\dfrac{C_2}{C_1}$
- (ヘ) $\mathrm{j}\omega C_1$
- (ト) $\dfrac{1}{\mathrm{j}\omega(C_1+C_2)}$
- (チ) 増幅
- (リ) $\mathrm{j}\omega C_2$
- (ヌ) $\omega^2L(C_1+C_2)$
- (ル) $\dfrac{C_1}{C_1+C_2}$
- (ヲ) $\mathrm{j}\omega(C_1+C_2)$
- (ワ) $\omega L(C_1+C_2)$
- (カ) 共振
- (ヨ) $\mathrm{j}\omega L+\dfrac{1}{\mathrm{j}\omega C_2}$

## 解答

- (1)：(ヲ) $\mathrm{j}\omega(C_1+C_2)$
- (2)：(ル) $\dfrac{C_1}{C_1+C_2}$
- (3)：(ロ) $\mathrm{j}\omega L+\dfrac{1}{\mathrm{j}\omega(C_1+C_2)}$
- (4)：(ヌ) $\omega^2L(C_1+C_2)$
- (5)：(カ) 共振
