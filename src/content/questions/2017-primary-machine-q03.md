---
title: "2017年度 一次試験 機械 問3 電圧形ハーフブリッジ・フルブリッジインバータ"
year: 2017
examStage: primary
subject: machine
questionNumber: 3
topics: [inverters]
sourceName: "一般財団法人 電気技術者試験センター 平成29年度第二種電気主任技術者一次試験 機械科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_q03.pdf#page=8"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20170902_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 8〜9ページ（冊子5〜6ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。図は原本から切り出し。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
reviewStatus: published
sample: false
description: "2017年度の電験二種一次試験、機械の問3。電圧形ハーフブリッジ・フルブリッジインバータに関する穴埋め問題と公式解答。"
---

## 問題

次の文章は，電圧形インバータに関する記述である。文中の［　］に当てはまる最も適切なものを解答群の中から選べ。

図 1 には電圧形ハーフブリッジインバータを示す。負荷は誘導性負荷 L で，今 $\mathrm{Q_1}$ がオンして負荷電流が $\mathrm{P}-\mathrm{Q_1}-\mathrm{L}-\mathrm{O}$ の経路で流れているとする。その後のある時刻で，$\mathrm{Q_1}$ をオフして $\mathrm{Q_2}$ にオン信号を与えた。この直後に流れる電流の経路は［(1)］となる。実際の電圧形インバータでは，$\mathrm{Q_1}$ にオフ信号を与えてから $\mathrm{Q_2}$ にオン信号を与えるまでに所定の時間をとっている。この時間を［(2)］といい，ターンオフの遅れなどによって短絡電流が流れるのを未然に防止する目的で設けている。電圧形インバータでは，直流電源とインバータからなる回路の［(3)］してあるので，もし短絡すると大きな短絡電流が流れてしまう。

図 1 のインバータの出力電圧波形を図 2 に示す。この電圧 $v_{\mathrm{a}}$ は，直流電源の［(4)］端子から a 端子を見たときの電圧である。図 1 のハーフブリッジインバータを 2 台使用したのが，図 3 の電圧形フルブリッジインバータである。このときの出力電圧 $v_{\mathrm{ab}}$ は，$v_{\mathrm{ab}}=v_{\mathrm{a}}-v_{\mathrm{b}}$ と表せる。インバータ 1 とインバータ 2 が位相差 120° で運転したときの出力電圧波形は図 4 となり，この電圧 $v_{\mathrm{ab}}$ の波高値は［(5)］となる。

![図1 電圧形ハーフブリッジインバータ。P，O，N端子を持つE/2ずつの直流電源に，Q1（逆並列ダイオードD1）とQ2（逆並列ダイオードD2）の直列回路が接続され，その中点aとO端子の間に誘導性負荷Lが接続される](/diagrams/questions/2017/2017-primary-machine-q03-fig01.png)

図 1

![図2 電圧vaの波形。E/2と−E/2を交互にとる方形波](/diagrams/questions/2017/2017-primary-machine-q03-fig02.png)

図 2

![図3 電圧形フルブリッジインバータ。Q1，Q2，D1，D2からなるインバータ1の出力aと，Q3，Q4，D3，D4からなるインバータ2の出力bの間に誘導性負荷Lが接続される](/diagrams/questions/2017/2017-primary-machine-q03-fig03.png)

図 3

![図4 電圧vabの波形。波高値が空欄(5)の値で，正，0，負，0をとる](/diagrams/questions/2017/2017-primary-machine-q03-fig04.png)

図 4

### 問3の解答群

- (イ) $\mathrm{O}-\mathrm{L}-\mathrm{Q_2}-\mathrm{N}$
- (ロ) プラス母線 P
- (ハ) キャパシタンスを小さく
- (ニ) デッドタイム
- (ホ) $\mathrm{O}-\mathrm{L}-\mathrm{D_1}-\mathrm{P}$
- (ヘ) インダクタンスを小さく
- (ト) マイナス母線 N
- (チ) $\dfrac{E}{2}$
- (リ) $\mathrm{N}-\mathrm{D_2}-\mathrm{L}-\mathrm{O}$
- (ヌ) 電流零期間
- (ル) ターンオフタイム
- (ヲ) インダクタンスを大きく
- (ワ) 中間電位点 O
- (カ) $E$
- (ヨ) $\dfrac{\sqrt{3}}{2}E$

## 解答

- (1)：(リ) $\mathrm{N}-\mathrm{D_2}-\mathrm{L}-\mathrm{O}$
- (2)：(ニ) デッドタイム
- (3)：(ヘ) インダクタンスを小さく
- (4)：(ワ) 中間電位点 O
- (5)：(カ) $E$
