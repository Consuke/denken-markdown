---
title: "2009年度 一次試験 機械 問5 円筒形同期発電機の電機子反作用"
year: 2009
examStage: primary
subject: machine
questionNumber: 5
topics: [synchronous-machines]
sourceName: "一般財団法人 電気技術者試験センター 平成21年度第二種電気主任技術者一次試験 機械科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20090905_ch_second_q03.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20090905_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2009年度の電験二種一次試験、機械の問5。円筒形同期発電機の電機子反作用に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，円筒形同期発電機の電機子反作用に関する記述である。文中の［　　］に当てはまる最も適切な語句又は式を解答群の中から選び，その記号をマークシートに記入しなさい。

界磁磁極を同期速度で回転させると，電機子巻線に起電力が発生する。負荷に電力を供給すると電機子電流が流れ，電機子電流の位相によって交差，減磁又は増磁起磁力として作用する。このような作用を電機子反作用という。この様子を遅れ力率で運転されている三相円筒形同期発電機の一相の電機子巻線について，ベクトル(フェーザ)で表すと図のようになる。ただし，誘導起電力を $\dot{E}$，電機子電流を $\dot{I}_a$，$\dot{I}_a$ による起磁力を $\dot{F}_a$ 及び電機子巻線に鎖交する磁束を $\dot{\varPhi}$ とする。電機子電流 $\dot{I}_a$ を基準にとると，$\dot{F}_a$ は $\dot{I}_a$ と同相にあって，主界磁起磁力 $\dot{F}_f$ との合成起磁力 $\dot{F}_r$ による鎖交磁束 $\dot{\varPhi}$ によって電機子巻線に誘導される起電力 $\dot{E}$ は，$\dot{F}_r$ 又は $\dot{\varPhi}$ より $\dfrac{\pi}{2}$〔rad〕遅れている。また，無負荷誘導起電力 $\dot{E}_0$ は，$\dot{F}_f$ より $\dfrac{\pi}{2}$〔rad〕遅れている。

図において，ベクトル(フェーザ)で $\dot{E}_0$，$\dot{F}_f$，$\dot{E}$，$\dot{F}_r$ の大きさには $\dfrac{E_0}{F_f}=\dfrac{E}{F_r}$ の関係があり，また，$\angle\mathrm{aOb}=\angle\mathrm{cOd}$ であるから［(1)］は相似である。$\overline{\mathrm{ab}}$ と $\overline{\mathrm{Oe}}$ は平行であるから，$\overline{\mathrm{cd}}$ は $\overline{\mathrm{Oe}}$ に垂直である。また，$\overline{\mathrm{cd}}$ は $I_a$ に比例するから，$\overline{\mathrm{cd}}=X_aI_a$ とおけば，

$$
\dot{E}=\text{［(2)］}
$$

と表すことができるので，電機子反作用による $\dot{E}_0$ から $\dot{E}$ への変化を電機子電流による［(3)］として表したことになる。$E$ を内部起電力，$X_a$ を電機子［(4)］という。電機子巻線の抵抗を $R_a$，漏れリアクタンスを $X_l$，端子電圧を $\dot{V}$ とすれば，電圧関係式は次のようになる。

$$
\dot{V}=\dot{E}_0-(R_a+\mathrm{j} X_s)\dot{I}_a
$$

ただし，$X_s=$［(5)］であり，同期リアクタンスという。

![円筒形同期発電機のベクトル図。電機子電流Iaと同相の起磁力Fa，主界磁起磁力Ff，合成起磁力Fr，磁束Φ，無負荷誘導起電力E0，誘導起電力Eを点Oを始点として示し，FfとE0，FrとEはそれぞれπ/2の位相差をもつ。点a，b，c，d，eを示す](/diagrams/questions/2009/2009-primary-machine-q05-fig01.png)

### 問5の解答群

- (イ) $X_a+R_a$
- (ロ) リアクタンス降下
- (ハ) $R_a+X_l$
- (ニ) △Ocd と△Ode
- (ホ) $\dot{E}_0-\mathrm{j} X_a\dot{I}_a$
- (ヘ) 抵抗降下
- (ト) 反作用リアクタンス
- (チ) △Oab と△Ode
- (リ) 反作用トルク
- (ヌ) $\dot{E}_0+\mathrm{j} X_a\dot{I}_a$
- (ル) 作用リアクタンス
- (ヲ) $\dot{E}_0-X_a\dot{I}_a$
- (ワ) 容量性リアクタンス
- (カ) $X_a+X_l$
- (ヨ) △Oab と△Ocd

## 解答

- (1)：(ヨ) △Oab と△Ocd
- (2)：(ホ) $\dot{E}_0-\mathrm{j} X_a\dot{I}_a$
- (3)：(ロ) リアクタンス降下
- (4)：(ト) 反作用リアクタンス
- (5)：(カ) $X_a+X_l$
