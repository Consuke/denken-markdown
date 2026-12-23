---
title: "2015年度 一次試験 理論 問2 重ね合わせの理による交流回路の電流及び電圧の計算"
year: 2015
examStage: primary
subject: theory
questionNumber: 2
topics: [ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 平成27年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_q01.pdf#page=6"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20150905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 6〜7ページ（冊子3〜4ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2015年度の電験二種一次試験、理論の問2。重ね合わせの理による交流回路の電流及び電圧の計算に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，交流回路の電流及び電圧の計算方法に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選びなさい。

図の回路において，重ね合わせの理(重ねの理)を用いて，抵抗に流れる電流 $i_{\mathrm{R}}(t)$，キャパシタの両端の電圧 $v_{\mathrm{C}}(t)$ を求めたい。

ただし，交流電圧源 $e(t)=E_{\mathrm{m}}\cos\omega_1t$，交流電流源 $i(t)=I_{\mathrm{m}}\sin\omega_2t$ とする。

抵抗に流れる電流 $i_{\mathrm{R}}(t)$ は，電流の向きを考えると，

$$
i_{\mathrm{R}}(t)=I_{\mathrm{e}}\cos(\omega_1t+\varphi_{\mathrm{e}})-I_{\mathrm{i}}\sin(\omega_2t+\varphi_{\mathrm{i}})
$$

と表すことが出来る。電圧源のみで考えると $I_{\mathrm{e}}=$［(1)］，電流源のみで考えると $I_{\mathrm{i}}=$［(2)］となる。

同様に，キャパシタの両端の電圧 $v_{\mathrm{C}}(t)$ を，電圧源，電流源それぞれについて求めると，

$$
v_{\mathrm{C}}(t)=V_{\mathrm{e}}\cos(\omega_1t+\phi_{\mathrm{e}})+V_{\mathrm{i}}\sin(\omega_2t+\phi_{\mathrm{i}})
$$

と表すことができる。ここで，$-\dfrac{\pi}{2}<\phi_{\mathrm{e}}<\dfrac{\pi}{2}$ とする。

このとき，$V_{\mathrm{e}}=$［(3)］，$\phi_{\mathrm{e}}=$［(4)］，$V_{\mathrm{i}}=$［(5)］となる。

![交流電圧源e(t)に抵抗R（電流iR(t)）とキャパシタC（電圧vC(t)）の直列回路が接続され，キャパシタと並列に交流電流源i(t)が接続された回路](/diagrams/questions/2015/2015-primary-theory-q02-fig01.png)

### 問2の解答群

- (イ) $\dfrac{\omega_1CE_{\mathrm{m}}}{1+\omega_1CR}$
- (ロ) $\dfrac{\omega_2CRI_{\mathrm{m}}}{\sqrt{1+(\omega_2CR)^2}}$
- (ハ) $\dfrac{\pi}{2}-\tan^{-1}\omega_1CR$
- (ニ) $\dfrac{RI_{\mathrm{m}}}{\sqrt{1+(\omega_2CR)^2}}$
- (ホ) $\dfrac{\omega_1CE_{\mathrm{m}}}{\sqrt{1+(\omega_1CR)^2}}$
- (ヘ) $\omega_1CE_{\mathrm{m}}$
- (ト) $\dfrac{E_{\mathrm{m}}}{R}$
- (チ) $\dfrac{I_{\mathrm{m}}}{\sqrt{1+(\omega_2CR)^2}}$
- (リ) $\dfrac{I_{\mathrm{m}}}{\omega_2C}$
- (ヌ) $\dfrac{I_{\mathrm{m}}}{1+\omega_2CR}$
- (ル) $-\tan^{-1}\dfrac{1}{\omega_1CR}$
- (ヲ) $\dfrac{RI_{\mathrm{m}}}{1+\omega_2CR}$
- (ワ) $\dfrac{E_{\mathrm{m}}}{\sqrt{1+(\omega_1CR)^2}}$
- (カ) $\dfrac{E_{\mathrm{m}}}{1+\omega_1CR}$
- (ヨ) $-\tan^{-1}\omega_1CR$

## 解答

- (1)：(ホ) $\dfrac{\omega_1CE_{\mathrm{m}}}{\sqrt{1+(\omega_1CR)^2}}$
- (2)：(チ) $\dfrac{I_{\mathrm{m}}}{\sqrt{1+(\omega_2CR)^2}}$
- (3)：(ワ) $\dfrac{E_{\mathrm{m}}}{\sqrt{1+(\omega_1CR)^2}}$
- (4)：(ヨ) $-\tan^{-1}\omega_1CR$
- (5)：(ニ) $\dfrac{RI_{\mathrm{m}}}{\sqrt{1+(\omega_2CR)^2}}$
