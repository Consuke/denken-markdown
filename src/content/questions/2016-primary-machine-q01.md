---
title: "2016年度 一次試験 機械 問1 他励直流電動機の始動と等価回路"
year: 2016
examStage: primary
subject: machine
questionNumber: 1
topics: [rotating-machines]
sourceName: "一般財団法人 電気技術者試験センター 平成28年度第二種電気主任技術者一次試験 機械科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_q03.pdf#page=4"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20160903_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 4〜5ページ（冊子1〜2ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2016年度の電験二種一次試験、機械の問1。他励直流電動機の始動と等価回路に関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，他励直流電動機の始動に関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

他励直流電動機では，界磁電流 $I_{\mathrm{f}}$ が作る磁場中にある電機子巻線に電流 $i_{\mathrm{a}}$ が流れると，電機子には $KI_{\mathrm{f}}i_{\mathrm{a}}$ で表される［(1)］が発生する。$K$ は比例係数である。以下では，$I_{\mathrm{f}}$ を一定とし，電機子反作用を考えないで $KI_{\mathrm{f}}$ は一定とする。一方，この磁場中を電機子巻線導体が $\omega_{\mathrm{m}}$ の角速度で回転することによって，電機子巻線には，$KI_{\mathrm{f}}\omega_{\mathrm{m}}$ で表される［(2)］が発生する。

したがって，電機子電圧を $v_{\mathrm{a}}$ とし，$i_{\mathrm{a}}$ と $\omega_{\mathrm{m}}$ を時間 $t$ の関数とすると電機子回路での関係式は，

$$
v_{\mathrm{a}}(t)=R_{\mathrm{a}}i_{\mathrm{a}}(t)+KI_{\mathrm{f}}\omega_{\mathrm{m}}(t)\quad\cdots\cdots\text{\textcircled{1}}
$$

と表せる。ここで，電機子巻線インダクタンスを無視する。$R_{\mathrm{a}}$ は電機子抵抗であり，ここでは一定とする。

また，電機子の回転運動を表す関係式は，負荷のトルクを $T_{\mathrm{L}}$ 一定(摩擦トルクは無視する)とすると，

$$
J\frac{\mathrm{d}\omega_{\mathrm{m}}(t)}{\mathrm{d}t}=KI_{\mathrm{f}}i_{\mathrm{a}}(t)-T_{\mathrm{L}}\quad\cdots\cdots\text{\textcircled{2}}
$$

と表せる。電動機の［(1)］と負荷トルクの差によって，電動機は加速あるいは減速される。係数 $J$ は［(3)］であり，以下では一定とする。

今，無負荷($T_{\mathrm{L}}=0$)とし，時刻 $t=0$ で電機子端子に一定の直流電圧 $E$ を加えて電動機を始動したとき，①式は，

$$
v_{\mathrm{a}}(t)=E=R_{\mathrm{a}}i_{\mathrm{a}}(t)+KI_{\mathrm{f}}\omega_{\mathrm{m}}(t)\quad\cdots\cdots\text{\textcircled{3}}
$$

となり，電機子電流と回転角速度は時間とともに変化する。②式を用いて時刻 $t$ における回転角速度 $\omega_{\mathrm{m}}(t)$ を求めるために，積分変数を $\tau$ とおいて記述すると，

$$
\omega_{\mathrm{m}}(t)=\frac{KI_{\mathrm{f}}}{J}\int_0^t i_{\mathrm{a}}(\tau)\mathrm{d}\tau\quad\cdots\cdots\text{\textcircled{4}}
$$

となる。これを③式に代入して $\omega_{\mathrm{m}}(t)$ を消去すると，

$$
E=R_{\mathrm{a}}i_{\mathrm{a}}(t)+\frac{(KI_{\mathrm{f}})^2}{J}\int_0^t i_{\mathrm{a}}(\tau)\mathrm{d}\tau\quad\cdots\cdots\text{\textcircled{5}}
$$

とできる。ここで，$\dfrac{J}{(KI_{\mathrm{f}})^2}=C_{\mathrm{m}}$ は等価的な静電容量とみなせて，電機子回路は図のようなスイッチ S を含む等価回路に置き換えることができる。

![他励直流電動機の等価回路。直流電圧Eがt=0で閉じるスイッチSを経て，電機子抵抗Ra（電流ia）と等価静電容量Cm=J/(KIf)^2（電圧ec）の直列回路に加わる。電機子電圧がva](/diagrams/questions/2016/2016-primary-machine-q01-fig01.png)

始動時の電流変化 $i_{\mathrm{a}}(t)$ は，等価回路において $t=0$ でスイッチ S を閉じたときの電流変化として求められる。

ここで，

$$
Q(t)=\int_0^t i_{\mathrm{a}}(\tau)\mathrm{d}\tau\quad\cdots\cdots\text{\textcircled{6}}
$$

とおけば，$Q(t)$ は，時刻 $t$ における $C_{\mathrm{m}}$ に充電された電荷を表し，その充電電圧 $e_{\mathrm{c}}(t)=\dfrac{Q(t)}{C_{\mathrm{m}}}$ は，電動機の［(2)］に対応する。静電容量 $C_{\mathrm{m}}$ に蓄えられたエネルギー $W_{\mathrm{C}}(t)=\dfrac{1}{2}C_{\mathrm{m}}[e_{\mathrm{c}}(t)]^2$ は電動機の回転子の［(4)］に相当する。

⑤式から，始動時の電流の時間変化 $i_{\mathrm{a}}(t)$ を求めると，

$$
i_{\mathrm{a}}(t)=\text{［(5)］}\quad\cdots\cdots\text{\textcircled{7}}
$$

となる。

### 問1の解答群

- (イ) 角運動量
- (ロ) 回転運動エネルギー
- (ハ) 制動力
- (ニ) $\dfrac{E}{R_{\mathrm{a}}}\exp\left(-\dfrac{t}{C_{\mathrm{m}}R_{\mathrm{a}}}\right)$
- (ホ) 制動エネルギー
- (ヘ) 慣性モーメント
- (ト) トルク
- (チ) 回転子半径
- (リ) 誘導起電力
- (ヌ) 抵抗損失
- (ル) $\dfrac{E}{R_{\mathrm{a}}}\exp\left(-\dfrac{R_{\mathrm{a}}}{C_{\mathrm{m}}}t\right)$
- (ヲ) $\dfrac{E}{R_{\mathrm{a}}}\left[1-\exp\left(-\dfrac{t}{C_{\mathrm{m}}R_{\mathrm{a}}}\right)\right]$
- (ワ) 質量
- (カ) 同期化力
- (ヨ) 変圧器起電力

## 解答

- (1)：(ト) トルク
- (2)：(リ) 誘導起電力
- (3)：(ヘ) 慣性モーメント
- (4)：(ロ) 回転運動エネルギー
- (5)：(ニ) $\dfrac{E}{R_{\mathrm{a}}}\exp\left(-\dfrac{t}{C_{\mathrm{m}}R_{\mathrm{a}}}\right)$
