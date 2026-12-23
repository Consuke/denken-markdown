---
title: "2009年度 電力・管理 問3 変電所の接地設計"
year: 2009
examStage: "secondary"
subject: "power-management"
questionNumber: 3
topics: ["earthing"]
sourceName: "一般財団法人 電気技術者試験センター 平成21年度第二種電気主任技術者二次試験 電力・管理"
sourceUrl: "https://www.shiken.or.jp/chief/upload/20091129_ch_second_q01.pdf#page=5"
answerSourceUrl: "https://www.shiken.or.jp/chief/upload/20091129_ch_second_a01.pdf#page=4"
sourceNote: "試験センター公開の問題PDF 5ページと公式標準解答PDF 4ページを転記。タイトルは整理用に付記。改行・全半角・数式表記をMarkdown/LaTeXに整形し，図は原本から切り抜き。表紙・答案用紙記入上の注意・柱・ページ番号は省略。共通の有効数字等は原本2ページ参照。式番号の丸数字は括弧数字に整形。"
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
reviewStatus: published
sample: false
description: "2009年度の電験二種二次試験，電力・管理の問3。変電所の接地設計の問題と公式標準解答。"
---

## 問題

変電所の接地設計を行う場合，設計基礎データとして建設予定地の面積，土壌固有抵抗と予想最大接地電流が明確にされると，それに伴って具体的に設計を進めることができる。具体的な接地設計に関する次の問に答えよ。

### (1)

所要接地抵抗$R$〔Ω〕を決定するに当たり，人体の安全を第一義に考えて，最大接地電流$I_E$〔A〕における接地電位の上昇値を，人体が機器ケース等に触れたときに人体に加わる接触電圧の許容値の$\alpha$倍以下に収めることとする。

人体に対する電流の許容値$I_K$〔A〕と故障継続時間$t$〔s〕の間に

$$
I_K=\frac{0.116}{\sqrt{t}}\ \text{〔A〕}
$$

の関係式が成立し，人体の抵抗値$R_K$が1 000〔Ω〕，片足の接地抵抗$R_F$が地表面付近の土壌固有抵抗$\rho_s$〔Ω・m〕を用いて$3\rho_s$〔Ω〕で与えられるとき，所要接地抵抗$R$が満たすべき条件式を$\rho_s$，$I_E$，$t$，$\alpha$を用いて表せ。

### (2)

変電所の敷地内に敷砂利を敷設する効果について，接地設計の観点から定性的に説明せよ。

## 解答

### (1)

接触電圧許容値を$E$〔V〕とすると，接地電位上昇値を接触電圧許容値の$\alpha$倍以下に収めることから次式が成り立つ。

$$
R\cdot I_E\leq\alpha\cdot E
$$

上式より，所要接地抵抗$R$は次式のとおり表すことができる。

$$
R\leq\frac{\alpha\cdot E}{I_E}\quad\cdots\ (1)
$$

また，接触電圧許容値$E$は次式のとおり表すことができる。（この場合，両足で立っている，より過酷な条件とする。）

$$
\begin{aligned}E&=\left(R_K+\frac{R_F}{2}\right)I_K=(1\,000+1.5\rho_s)\frac{0.116}{\sqrt{t}}\\&=\frac{116+0.174\rho_s}{\sqrt{t}}\quad\cdots\ (2)\end{aligned}
$$

(2)式を(1)式に代入すると，

$$
\begin{aligned}R&\leq\frac{\alpha}{I_E}\cdot\frac{116+0.174\rho_s}{\sqrt{t}}\\&\leq\frac{\alpha(116+0.174\rho_s)}{I_E\sqrt{t}}\ \text{〔}\mathrm{\Omega}\text{〕}\end{aligned}
$$

### (2)

地表面に固有抵抗が高い敷砂利の層を設け，人体の足と大地間の接触抵抗を増加させることにより，人体に加わる歩幅電圧，接触電圧の許容値を上げることができる。
