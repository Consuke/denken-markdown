---
title: "2012年度 一次試験 理論 問4 pn接合ダイオードの降伏"
year: 2012
examStage: primary
subject: theory
questionNumber: 4
topics: [electronics]
sourceName: "一般財団法人 電気技術者試験センター 平成24年度第二種電気主任技術者一次試験 理論科目"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20120908_ch_second_q01.pdf#page=10"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20120908_ch_second_a01.pdf"
sourceNote: "試験センター公開の問題PDF 10〜11ページ（冊子7〜8ページ）と公式解答PDFから転記。解答は公式解答の記号に，対応する解答群の語句を付記。タイトルは整理用に付記し，改行・全半角・数式表記をMarkdown/LaTeXに整形。空欄は［(1)］の形で表記。表紙・答案用紙記入上の注意・配点の見出しは省略。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2012年度の電験二種一次試験、理論の問4。pn接合ダイオードの降伏に関する穴埋め問題と公式解答。"
---

## 問題

> 問7及び問8は選択問題です。問7又は問8のどちらかを選んで解答してください。(両方解答すると採点されませんので注意してください。)

次の文章は，pn 接合ダイオードの降伏に関する記述である。文中の［　］に当てはまるものを解答群の中から選びなさい。

pn 接合ダイオードにおいて，空乏層内での電界の最大値が $10^5$〔V/cm〕程度の電界 $E_{\mathrm{crit}}$ を超えると降伏が起こる。いま $E_{\mathrm{crit}}$ は不純物濃度によらず一定とし，p 形半導体は一様な不純物濃度 $N_{\mathrm{A}}$ でドーピングされ，n 形半導体は一様な不純物濃度 $N_{\mathrm{D}}$ でドーピングされているとする。単位電荷の絶対値を $q$ とする。

p 形半導体の空乏層厚を $l_{\mathrm{p}}$，n 形半導体の空乏層厚を $l_{\mathrm{n}}$ とすると，p 層の空乏層内の単位面積当たりの全電荷量は［(1)］であり，n 層の空乏層内の単位面積当たりの全電荷量は［(2)］である。p 層の空乏層と n 層の空乏層では，お互いに空乏化した不純物の作り出す電荷は打ち消しあっているので，これらの絶対値は等しい。したがって，$l_{\mathrm{p}}$ と $l_{\mathrm{n}}$ の比は $\dfrac{N_{\mathrm{A}}}{N_{\mathrm{D}}}$ から計算できる。

空乏層内での電界は空乏層内の電荷により作られ，電界が最も強いところでは p 側の空乏層での電荷すべてが寄与することから，［(1)］を半導体の誘電率 $\varepsilon$ で割れば最も強い電界が求まる。電界が最も強いところの大きさが $E_{\mathrm{crit}}$ になると降伏が起こるので，降伏時の空乏層厚 $l_{\mathrm{p}}$ は $E_{\mathrm{crit}}$ を用いて［(3)］と表される。

電界は空乏層が始まるところでは零であり，そこから線形的に増えていくことから，電界は空乏層が始まった場所からの距離に比例した関数となり，p 側の空乏層での電圧降下の大きさはその積分から $l_{\mathrm{p}}$ を用いて表すと［(4)］となる。ここで $\dfrac{N_{\mathrm{A}}}{N_{\mathrm{D}}}$ は，1 より十分小さいとすると［(4)］のみで pn 接合ダイオードの電圧降下をほぼ説明できる。

以上のことから，$E_{\mathrm{crit}}$ を用いて電圧降下を表すと［(5)］となる。通常この電圧が降伏電圧となることから，不純物濃度が低いほうが降伏電圧を高くできることがわかる。

### 問4の解答群

- (イ) $\dfrac{ql_{\mathrm{p}}N_{\mathrm{A}}{}^2}{2\varepsilon}$
- (ロ) $q\varepsilon N_{\mathrm{A}}E_{\mathrm{crit}}$
- (ハ) $-ql_{\mathrm{p}}N_{\mathrm{A}}$
- (ニ) $q\varepsilon N_{\mathrm{A}}E_{\mathrm{crit}}{}^2$
- (ホ) $ql_{\mathrm{n}}N_{\mathrm{D}}$
- (ヘ) $\dfrac{ql_{\mathrm{p}}{}^2N_{\mathrm{A}}}{2\varepsilon}$
- (ト) $\dfrac{\varepsilon E_{\mathrm{crit}}{}^2}{2qN_{\mathrm{A}}}$
- (チ) $ql_{\mathrm{n}}N_{\mathrm{A}}$
- (リ) $\dfrac{ql_{\mathrm{p}}{}^2N_{\mathrm{A}}}{\varepsilon}$
- (ヌ) $ql_{\mathrm{p}}N_{\mathrm{A}}$
- (ル) $-ql_{\mathrm{n}}N_{\mathrm{D}}$
- (ヲ) $\dfrac{\varepsilon E_{\mathrm{crit}}}{qN_{\mathrm{A}}}$
- (ワ) $\dfrac{2\varepsilon E_{\mathrm{crit}}{}^2}{qN_{\mathrm{A}}}$
- (カ) $\dfrac{qE_{\mathrm{crit}}}{\varepsilon N_{\mathrm{A}}}$
- (ヨ) $ql_{\mathrm{p}}N_{\mathrm{D}}$

## 解答

- (1)：(ハ) $-ql_{\mathrm{p}}N_{\mathrm{A}}$
- (2)：(ホ) $ql_{\mathrm{n}}N_{\mathrm{D}}$
- (3)：(ヲ) $\dfrac{\varepsilon E_{\mathrm{crit}}}{qN_{\mathrm{A}}}$
- (4)：(ヘ) $\dfrac{ql_{\mathrm{p}}{}^2N_{\mathrm{A}}}{2\varepsilon}$
- (5)：(ト) $\dfrac{\varepsilon E_{\mathrm{crit}}{}^2}{2qN_{\mathrm{A}}}$
