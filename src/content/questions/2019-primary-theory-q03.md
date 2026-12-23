---
title: "2019年度 一次試験 理論 問3 RC回路のスイッチ開閉による過渡現象と時定数"
year: 2019
examStage: primary
subject: theory
questionNumber: 3
topics: [transients]
sourceName: "一般財団法人 電気技術者試験センター 令和元年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_q01.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20190831_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2019年度の電験二種一次試験、理論の問3。RC回路のスイッチ開閉による過渡現象と時定数に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，電気回路の過渡現象に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図の回路は，時刻 $t<0$ においてスイッチ S は開いており，回路は定常状態にある。この回路のスイッチ S を時刻 $t=0$ で閉じるものとする。

スイッチ S を閉じた後，十分に時間が経過して回路が定常状態になったときのキャパシタ $C$ の電圧は，［(1)］である。したがって，時刻 $t=0$ でスイッチ S を閉じた後の過渡状態においては，回路の時定数を $T_1$ とすれば，キャパシタ $C$ の電圧は，

$$
v_{\mathrm{C}}(t)=\text{［(1)］}+\text{［(2)］}\,\mathrm{e}^{-t/T_1},\quad(t\geqq0)
$$

となる。ここで回路の時定数は，$T_1=$［(3)］である。

スイッチ S を閉じた後，十分に時間が経過して回路が定常状態になった時刻 $t=t_0$ で，再びスイッチ S を開いた。スイッチ S を再び開いた後の過渡状態においては，回路の時定数を $T_2$ とすれば，キャパシタ $C$ の電圧は，

$$
v_{\mathrm{C}}(t)=\text{［(1)］}+\text{［(2)］}\left(\text{［(4)］}\right),\quad(t\geqq t_0)
$$

となる。ここで回路の時定数は，$T_2=$［(5)］である。

![直流電源Vから抵抗rを経てキャパシタC（電圧vC(t)）が接続され，キャパシタと並列に抵抗RとスイッチSの直列回路が接続された回路](/diagrams/questions/2019/2019-primary-theory-q03-fig01.png)

### 問3の解答群

- (イ) $V$
- (ロ) $\dfrac{r}{R+r}V$
- (ハ) $1-\mathrm{e}^{-(t-t_0)/T_2}$
- (ニ) $\dfrac{R}{R+r}V$
- (ホ) $0$
- (ヘ) $\dfrac{R+r}{r}V$
- (ト) $\dfrac{CRr}{R+r}$
- (チ) $C(R+r)$
- (リ) $1+\mathrm{e}^{-(t-t_0)/T_2}$
- (ヌ) $\dfrac{C}{r}$
- (ル) $\dfrac{r}{C}$
- (ヲ) $-1+\mathrm{e}^{-(t-t_0)/T_2}$
- (ワ) $-\dfrac{R}{R+r}V$
- (カ) $Cr$
- (ヨ) $\dfrac{R+r}{CRr}$

## 解答

- (1)：(ニ) $\dfrac{R}{R+r}V$
- (2)：(ロ) $\dfrac{r}{R+r}V$
- (3)：(ト) $\dfrac{CRr}{R+r}$
- (4)：(ハ) $1-\mathrm{e}^{-(t-t_0)/T_2}$
- (5)：(カ) $Cr$
