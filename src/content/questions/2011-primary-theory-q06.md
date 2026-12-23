---
title: "2011年度 一次試験 理論 問6 三相回路の電流の実効値"
year: 2011
examStage: primary
subject: theory
questionNumber: 6
topics: [ac-circuits]
sourceName: "一般財団法人 電気技術者試験センター 平成23年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_q01.pdf#page=14"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20110903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 14〜15ページ（冊子11〜12ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2011年度の電験二種一次試験、理論の問6。三相回路の電流の実効値に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，三相回路に関する記述である。文中の［　］に当てはまるものを解答群の中から選びなさい。

図に示す回路において，定常状態における $i_1(t)$，$i_{12}(t)$，$i_{13}(t)$ の実効値を求めたい。ただし，$e_1(t)=\sqrt{2}E\cos\omega t$，$e_2(t)=\sqrt{2}E\cos\left(\omega t-\dfrac{2}{3}\pi\right)$，$e_3(t)=\sqrt{2}E\cos\left(\omega t-\dfrac{4}{3}\pi\right)$ とする。

まず，電源 $e_1(t)$，$e_2(t)$ の電圧ベクトルを，それぞれ $\dot{E}_1=E\mathrm{e}^{\mathrm{j}0}$，$\dot{E}_2=E\mathrm{e}^{-\mathrm{j}\frac{2}{3}\pi}$ と書き表すと，$e_3(t)$ の電圧ベクトルは $\dot{E}_3=$［(1)］と表される。次に，$i_1(t)=\sqrt{2}I_1\cos(\omega t+\varphi_1)$，$i_{12}(t)=\sqrt{2}I_{12}\cos(\omega t+\varphi_{12})$，$i_{13}(t)=\sqrt{2}I_{13}\cos(\omega t+\varphi_{13})$ とおき，それぞれの電流ベクトルを $\dot{I}_1$，$\dot{I}_{12}$，$\dot{I}_{13}$ とする。このとき，$\dot{I}_{12}=$［(2)］，$\dot{I}_{13}=$［(3)］，$\dot{I}_1=$［(4)］となり，これより $I_{12}=\left|\dot{I}_{12}\right|=$［(5)］，$I_{13}=\left|\dot{I}_{13}\right|=$［(5)］，$I_1=\left|\dot{I}_1\right|=$［(4)］となる。

![Y結線の三相電源e1(t)，e2(t)，e3(t)に，3個の抵抗RをΔ結線した負荷が接続された回路。線電流i1(t)がi12(t)とi13(t)に分かれて流れる](/diagrams/questions/2011/2011-primary-theory-q06-fig01.png)

### 問6の解答群

- (イ) $\dfrac{E}{R}\left(2-\mathrm{e}^{-\mathrm{j}\frac{\pi}{3}}-\mathrm{e}^{-\mathrm{j}\frac{2}{3}\pi}\right)$
- (ロ) $E\mathrm{e}^{-\mathrm{j}\frac{4}{3}\pi}$
- (ハ) $\dfrac{E}{R}\left(1-\mathrm{e}^{-\mathrm{j}\frac{\pi}{3}}\right)$
- (ニ) $E\mathrm{e}^{-\mathrm{j}\pi}$
- (ホ) $\dfrac{3E}{R}$
- (ヘ) $E\mathrm{e}^{-\mathrm{j}2\pi}$
- (ト) $\dfrac{E}{R}\left(1-\mathrm{e}^{-\mathrm{j}\frac{5}{3}\pi}\right)$
- (チ) $\dfrac{E}{R}(1-\mathrm{e}^{-\mathrm{j}0})$
- (リ) $\dfrac{E}{R}\left(1-\mathrm{e}^{-\mathrm{j}\frac{4}{3}\pi}\right)$
- (ヌ) $\dfrac{E}{R}\left(2-\mathrm{e}^{-\mathrm{j}\pi}-\mathrm{e}^{-\mathrm{j}\frac{4}{3}\pi}\right)$
- (ル) $\dfrac{\sqrt{6}E}{R}$
- (ヲ) $\dfrac{E}{R}\left(1-\mathrm{e}^{-\mathrm{j}\frac{2}{3}\pi}\right)$
- (ワ) $\dfrac{\sqrt{2}E}{R}$
- (カ) $\dfrac{E}{R}(1-\mathrm{e}^{-\mathrm{j}\pi})$
- (ヨ) $\dfrac{\sqrt{3}E}{R}$

## 解答

- (1)：(ロ) $E\mathrm{e}^{-\mathrm{j}\frac{4}{3}\pi}$
- (2)：(ヲ) $\dfrac{E}{R}\left(1-\mathrm{e}^{-\mathrm{j}\frac{2}{3}\pi}\right)$
- (3)：(リ) $\dfrac{E}{R}\left(1-\mathrm{e}^{-\mathrm{j}\frac{4}{3}\pi}\right)$
- (4)：(ホ) $\dfrac{3E}{R}$
- (5)：(ヨ) $\dfrac{\sqrt{3}E}{R}$
