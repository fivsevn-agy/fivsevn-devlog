---
id: posts-2026-stories-online-conversations-001
title: "◇ 讲故事如何影响网络对话？"

module: posts
submodule: "2026"
topic: stories-online-conversations

type: translation
status: active
canonical: true

summary: >
  人们听完一个故事，倾向于认同讲述者的看法，还是会多考虑几种观点？研究者比较了 Reddit 上 48 个社区的 25,458 组对话，考察回复者如何表明立场、表达共情，以及如何权衡不同观点。

parents: []
related: []

tags: [storytelling, social-psychology, reddit, empathy, narrative-persuasion, computational-social-science]

audience: [self, public]
languages: [zh]

maturity: stable
confidence: null

visibility: public
source_of_truth: translation
filename_policy: entrypoint

original_title: "How Do Stories Influence Online Conversations?"
original_source: "arXiv:2612.31017v1 [cs.SI]"
original_publisher: "arXiv"
original_url: "https://arxiv.org/pdf/2612.31017"
translation_note: >
  根据上述资料形成的中文阅读记录，供个人查阅。相关表述以原始来源为准。

extra:
  original_author: "Joel Mire、Sophie Wu、Karina H. Halevy、Jocelyn J. Shen、Maria Antoniak、Steven R. Wilson、Andrew Piper、Maarten Sap"
  original_published: "2026-12-18"
  original_doi: "10.48550/arXiv.2612.31017"
  original_pages: "1–24"

rights:
  note: "arXiv v1 标注 CC BY-SA 4.0。https://creativecommons.org/licenses/by-sa/4.0/ 译文沿用同一许可。"
  verification: "已核对 arXiv 条目所链接的许可，另保留 PDF 上的 AAAI 版权声明。"
note: >
  依所附英文 v1 全译，保留参考文献、核对清单和附录 A 至 I。图注译为中文，原图链接至论文对应页。日期为 v1 提交日期。

created: "2026-12-26"
updated: "2026-12-26"
---

# ◇ 讲故事如何影响网络对话？

SOURCE

[How Do Stories Influence Online Conversations?](https://arxiv.org/pdf/2612.31017)

作者：Joel Mire、Sophie Wu、Karina H. Halevy、Jocelyn J. Shen、Maria Antoniak、Steven R. Wilson、Andrew Piper、Maarten Sap · 来源：arXiv:2612.31017v1 [cs.SI] · 日期：2026.12.18

NOTE

根据上述资料形成的中文阅读记录，供个人查阅。相关表述以原始来源为准。

本文据 [arXiv 第一版](https://arxiv.org/abs/2612.31017v1)全文翻译，依该版本所列的[知识共享署名—相同方式共享 4.0 国际许可协议](https://creativecommons.org/licenses/by-sa/4.0/)发布，页脚所列的全站通用许可不适用于本篇译文。译文调整了网页排版，图注旁附有原文相应页的链接。参考文献各条末尾用〔 〕标出题名的中译。附录 B 的提示词译为中文，供对照阅读，模型实际使用的英文提示词见原文。

---

Joel Mire¹、Sophie Wu²、Karina H. Halevy¹、Jocelyn J. Shen³、Maria Antoniak⁴、Steven R. Wilson⁵、Andrew Piper⁶、Maarten Sap¹

¹ 卡内基梅隆大学  
² 哥伦比亚大学  
³ Google DeepMind  
⁴ 科罗拉多大学博尔德分校  
⁵ 密歇根大学弗林特分校  
⁶ 麦吉尔大学

[arXiv:2612.31017v1](https://arxiv.org/abs/2612.31017v1) [cs.SI]　2026 年 12 月 18 日

版权 © 2027，人工智能促进协会（Association for the Advancement of Artificial Intelligence，<https://www.aaai.org/>）。保留所有权利。

## 摘要

人们在日常交谈中讲述的故事，会给各类网络讨论带来怎样的影响？理论上，叙事交流可以用来说服他人，也可以帮助人们站在他人的角度看问题。然而，既往研究大多依赖实验室实验，或只在很有限的情境下进行观察，因而生态效度有限。为弥补这一不足，我们对 48 个网络社区的 25,458 组对话进行了配对观察研究，考察叙事在不同方面如何影响读者看待问题的方式。我们借助大语言模型，依据对话语境预测读者的立场、共情和整合推理表现，进而考察交际意图和读者的投入程度怎样调节叙事的影响。我们发现，发言采用叙事形式时，回复者略微倾向于赞同发言者的观点，也略多表达共情，后一种关联更弱。叙事交流与整合推理则有微弱的负相关。社交媒体上人们讲故事的情境千差万别，心理学中几种颇有影响的理论因而很难充分解释叙事的作用。总体而言，这项研究增进了我们对真实网络环境中叙事影响的理解，也提出了一些有待叙事研究和网络话语研究共同探讨的问题。

## 1　引言

叙事交流，也就是讲故事，可以有力地塑造人的信念和态度，拓宽人们观察社会的视野。例如，同样是与医疗保健有关的信息，用叙事方式呈现，人们可能记得更牢（Murphy et al. 2013）。在弥合人与人之间的道德或政治分歧时，讲故事有时也比摆事实更奏效（Kubin et al. 2021）。此外，大量理论和实证研究表明，叙事可以使人更容易接受信息中所表达的态度（Slater and Rouner 2002；Moyer-Gusé 2008；Braddock and Dillard 2016），还可以促进社会认知，有助于观点采择（perspective-taking），即站在他人的角度看问题（Dodell-Feder and Tamir 2018；Black et al. 2021；Dillon and Craig 2021）。

尽管讲故事在某些情境下能产生这些影响，但在网络平台非正式的日常交流中，这些影响通常有多大，我们仍不清楚。主要原因在于以往研究的生态效度有限。多数研究采用实验设计，围绕同一个话题编写少量故事作为实验材料（如 Krause and Rucker 2020；Murphy et al. 2011）。利用自然产生的叙事材料所做的观察研究，通常只考察一个网络社区，或是几个在话题或规范上十分相近的社区（Nabhani et al. 2026；Falk and Lapesa 2023；Antoniak, Mimno, and Levy 2019）。像 Reddit 这样的平台容纳了十多万个各有专门兴趣的社区，每个社区都有独特的交流环境（Lloyd et al. 2025）。上述研究设计不足以反映叙事在网上可能产生的种种不同影响。

为弥补这一不足，我们考察叙事性如何影响网络对话，希望借此澄清一个久有争议的问题。叙事交流能否丰富网络讨论？如果能，又是怎样做到的？一种解释认为，故事使读者的态度和视角趋近于故事中的焦点人物，例如第一人称故事里的叙述者或主人公（Cohen 2001；Slater and Rouner 2002）。另一种解释则认为，叙事让人得以从多个角度看问题，并循着不同的思路想下去（Dillon and Craig 2021）。在网络对话中，故事究竟会把读者的目光吸引到某一个视角上，还是会拓展读者的视野？

为研究这一问题，我们选取了 Reddit 上 48 个各具特色的社区中的 25,458 组对话（N = 25,458），就叙事交流与读者视角之间的关系开展了一项大规模配对观察研究。我们利用大语言模型（LLM）设计了三项指标，分别衡量读者随后表现出的立场、共情，以及他们通过整合推理在多大程度上拓展了视角（图 1）。我们还结合内容匹配等方法，控制造成叙事文本与非叙事文本差异的几个主要因素。此外，为深入了解叙事这种交流方式的影响，我们还做了探索性分析。我们将叙事性与交际意图区分开来，也将其与理论上有助于读者投入其中的文体特征区分开来，借此考察这些因素如何相互作用，共同影响读者看待问题的方式。

**图 1**　我们研究了在 Reddit 的不同社区里，叙事交流如何影响读者看待问题的方式。[查看原文图 1](https://arxiv.org/pdf/2612.31017#page=1)

> **非叙事**　“要是你一坐就是一整天，站立式办公桌还真有大家说的那么好。对背好，下午三点也不至于困得撑不住。说不上能改变生活，不过换一张还是挺值的。”
>
> **叙事**　“我原来整天坐着，背疼得要命，上个月就买了张站立式办公桌。用了两个星期，背就不疼了。其实差别也没那么大，不过这么一换还挺好。”

图中两条发言按内容配对，分别对应各自的回复。叙事交流方式与回复之间的关联较弱，立场支持 ↑，共情 ↑，整合推理 ↓。

我们发现，叙事交流与回复中的立场支持呈微弱的正相关，与共情的正相关更弱，与整合推理则呈微弱的负相关。社交媒体上讲故事的情境千差万别，这使心理学中几种颇有影响的解释面临更为复杂的情况。我们的分析还揭示出非正式网络讨论中一些以往未曾注意到的现象。（i）交际意图对读者反应的影响大于叙事性。（ii）当发言者明显有意说服他人时，叙事性可以稍稍缓和读者的负面反应。（iii）促使读者投入其中的文体特征，如主观性和悬念，与读者各种反应之间的关系各不相同，既往的心理学解释很难一概而论。总的来说，这项研究增进了我们对网络叙事的理解，也让我们更了解叙事与对话质量之间的关系。这项研究既说明了把叙事性视作单一构念的价值，也指出了这样做的局限，对今后的叙事研究有所启发。

## 2　研究背景与相关工作

### 叙事说服

心理学和传播学的元分析结果表明，叙事形式可能比非叙事形式更有说服力（Braddock and Dillard 2016）。不过，各项研究的结果并不一致，而且在很大程度上取决于具体情境。例如，Krause 和 Rucker（2020）发现，用叙事方式传达事实能否在说服力上占优，取决于这些事实本身的证明力。事实的证明力较弱时，用叙事方式讲述更有说服力。事实的证明力较强时，结果恰好相反。因此，故事虽常有说服力，但在未经检验的情境中，其效果仍然难以预测。

关于叙事说服的理论（Green and Brock 2000；Slater and Rouner 2002；Moyer-Gusé 2008；van Laer et al. 2014；Fitzgerald and Green 2017）普遍把叙事沉浸（transportation）与人物认同等机制并列，视为其中一项核心机制。人在这种状态下注意力集中，感情投入，脑海中浮现出相应的形象，由此产生身临其境之感（Green and Brock 2000；Hakemulder et al. 2017）。沉浸在故事里的读者较少对所传达的内容产生质疑，因此也较少抗拒说服（Ratcliff and Sun 2020）。第一人称视角等调节因素还会进一步提高读者对其中所表达态度的接受程度（Chen and Bell 2022）。

以往的实证研究大都在心理学实验室里进行，所用材料通常是研究者编写的少量故事。我们对网络讨论中非正式的故事讲述进行大规模分析，注重研究的生态效度，以此补充和扩展以往的工作。

### 叙事与观点采择

与此并行的另一类研究考察叙事如何影响观点采择以及社会认知中与之相关的方面。文体学和自然语言处理（NLP）领域的研究者曾探讨，各种叙事特征如何促成共情反应（Fernandez-Quintanilla and Stradling 2023；Eekhof et al. 2023；Shen et al. 2024）。在以阅读非叙事材料或不接触相关材料作为对照条件的心理学研究中，阅读叙事作品通常与共情增强有关（Bal and Veltkamp 2013；Johnson 2012），前提是读者沉浸在叙事中。有些理论把叙事看作一种练习，让人通过“模拟”来理解他人的内心（Mar and Oatley 2008；Mar, Oatley, and Peterson 2009；Kidd and Castano 2013, 2019；Black et al. 2021）。Dodell-Feder 和 Tamir（2018）的元分析发现，阅读虚构作品有助于人们理解他人的想法（心智化），也有助于人们感受他人的情绪。这个作用非常小，但在统计上显著。

Dillon 和 Craig（2021）将叙事有助于处理复杂社会信息的观点推进了一步。他们认为，叙事可以让人跳出个别人物的视角，在更广的范围内体察不同人的想法。在一定条件下，叙事能使多种观点显现出来，并有助于整合推理（Niederdeppe, Shapiro, and Porticella 2011；Niederdeppe, Roh, and Shapiro 2015）。不过，这方面的实证研究仍不充分。在网络对话中，叙事能促进哪些形式的观点采择，对网络社区又有何意义，尚待探究。

### 网络社区中的故事讲述

在网上，平台的运作方式和叙事环境相互塑造，讲故事在其间发挥着独特的作用。Page（2018）把社交媒体上的叙事称为“共同讲述的故事”。这类大规模叙事分散在各处，由众人共同构建、共同回应，并通过叙事传染等过程传播（Zhao, Ma, and Ma 2026）。叙事性以各自不同的方式影响着真实与身份认同的表达（Dahlstrom 2021），因而网上讲述的故事会给社区和整个信息环境带来深远影响，有利也有弊。故事能引发经济事件（Shiller 2019），促成集体行动（Pera and Aiello 2024），也能助长健康错误信息的传播（Ganti et al. 2023），并在阴谋论的形成过程中起中介作用（Shahsavari et al. 2020；Tangherlini et al. 2020）。

着眼于更具体的交流场合，研究者考察了人们为什么讲故事，听众又如何回应。人们讲故事的目的很多，例如征求意见（Fu, Chang, and Danescu-Niculescu-Mizil 2019）、支持自己的论点（Falk and Lapesa 2024），或寻求情感支持（Yang et al. 2019；Progga and Rubya 2023；Adelina et al. 2023）。这类研究有的专门分析某个社区（如 Antoniak, Mimno, and Levy 2019），有的则不限于特定社区，而是借助作者的意图和读者在多个方面的反应来描述故事的特征（Mire et al. 2025）。

近期研究开始探讨讲故事、说服和观点采择之间的联系。Falk 和 Lapesa（2023）发现，在论辩中，着眼于解决问题的故事更有说服力。有关 Reddit 社区 r/changemyview 的研究结论不一。两项研究没有发现讲故事与说服力之间存在关联（Antoniak et al. 2024；Nabhani et al. 2025），另一项研究则发现二者呈正相关（Nabhani et al. 2026）。Maia 等人（2020）的研究表明，讲故事对审议质量的影响取决于具体情境。

以往研究所考察的叙事影响形式和涵盖的社区都有限，又因存在混杂因素，难以单独识别因果效应。针对这些局限，我们在多个社区研究叙事如何影响读者看待问题的不同方式。通过配对设计，我们控制了社区、内容和意图三个方面的因素，因而得以在考察简单关联的基础上更进一步。

## 3　概念框架

本节说明为什么有必要大规模研究非正式网络讨论中叙事对读者的影响。我们将讨论处理数据时遇到的实际困难，以及不同理论解释之间潜在的矛盾。

**由说服转向立场**　通过观察研究网络上的叙事影响，困难之一在于缺少读者接触叙事前后的态度测量数据。好在有关叙事说服的许多理论和实证研究原本就关心一个范围更广的问题，即叙事如何影响读者对信息中所表达态度的看法（Slater and Rouner 2002；Braddock and Dillard 2016）。据此，我们借助回复所表明的立场，研究讲故事如何影响态度的传播。无论读者原先有何信念，这项指标都能反映他对信息中所表达态度的赞成或反对倾向。

**视角俘获与视角拓展**　关于叙事的影响，有两种看法互有抵牾。一种认为，叙事通过集中读者的注意力、减少读者对信息的批判性审视来影响读者。另一种则认为，面对彼此相左的观点，要理解问题就需要进行整合推理，而叙事恰恰有助于这种推理。如第 2 节所述，一些有关叙事影响的理论强调，叙事抑制了质疑的念头，因而使人较少反驳。这很难与人们对叙事的另一种期望相调和。人们期望故事能使读者参照多种观点，仔细推敲其中的道理。

此外，共情也并非总是好事。读者更容易对与自己相似的人产生共情（Cikara, Bruneau, and Saxe 2011；Behler and Berry 2022）。共情可能加剧政治极化（Simas, Clifford, and Kirkland 2020），对人物的强烈认同也可能使人接受有害的态度（Dal Cin et al. 2007）。出于这些顾虑，有人对“叙事共情利他假说”（Narrative Empathy Altruism Hypothesis，NEAH）提出批评。按这一假说，叙事引发共情，进而带来亲社会的结果（Keen 2006；Dillon and Craig 2021）。Dillon 和 Craig（2021）认为，故事的价值在于让人综合不同视角来理解问题。在他们看来，叙事的作用在于拓展视角，而非俘获视角。然而，视角拓展需要人费心思考。按照主张叙事使人较少反驳的理论，叙事恰恰会使人较少这样思考。我们想考察这一矛盾，看看日常生活中讲故事究竟更倾向于俘获视角还是拓展视角，借此进一步了解叙事如何塑造网络社区里的讨论。

**研究问题与假设**　我们的主要研究问题是，在一段对话里，一条发言的叙事性强弱会影响回复中表现出来的（A）立场、（B）共情，以及（C）更广义上的视角拓展吗？按照有关理论，读者投入叙事时，与故事所表达态度相抵触的想法会受到抑制，读者也容易被吸引到主人公的视角上来。因此，我们假设，发言的叙事性越高，回复者就越支持发言者的立场，也越容易对发言者产生共情。相应地，我们不预期叙事性有助于提高整合复杂性，因为抑制质疑的念头、过分强调单一视角，看来都不利于人们花心思细致考量多种观点。

## 4　数据

为可靠地分析叙事在非正式交谈中的作用，我们选取了社交媒体平台 Reddit 上各类社区的数据。在 Reddit 上，用户自行组成许多称为子版块（subreddit）的社区，各自讨论的话题和遵循的规范有所不同。每个子版块都由一系列分层的对话组成，每段对话包括一篇帖子和层层嵌套的评论。凡是至少收到一条评论的发言，我们都称为“原发言”（parent）。直接回应这条发言的评论则称为它的“直接回复”（children）。Reddit 的帖子、评论和元数据均取自 AcademicTorrents 上的公开数据[^1]。数据处理分六个阶段，见图 2。

1. **选择社区**　我们沿用以往研究的话题标签（Fiesler et al. 2018；Lloyd et al. 2025），每个话题人工选取 2 至 5 个子版块，力求兼顾社区规模、话题、规范和互动方式的多样性（完整的选择标准见附录 A.1）。最终选出 14 个话题下的 48 个子版块，涵盖学习（r/explainlikeimfive、r/changemyview）、互助（r/offmychest、r/ForeverAlone）和娱乐（r/BravoRealHousewives、r/Letterboxd）等领域。完整名单见附录 A.2。

2. **初步筛选**　我们保留了 2022 年 10 月 1 日至 2023 年 3 月 31 日的帖子和评论，排除了非文字帖以及删除或编辑过的内容。详见附录 A.1。

3. **抽样**　抽样单位是对话中的一个子图，由一条选作考察对象的原发言（评论或帖子）及其直接回复组成。为简化统计建模，我们规定在整个样本中，原发言者的 ID 和对话 ID 均不得重复，以保证样本在这两个层面上相互独立。每个子版块抽取 5,000 个子图，候选子图不足 5,000 个时则全部纳入。

4. **提取特征**　我们分别计算原发言和直接回复的各项指标（定义见第 5 节），以分析原发言的叙事性如何影响后续对话。

5. **按意图和叙事视角筛选**　Reddit 上有些帖子只是询问某项信息，并未提出什么观点让读者表明立场或设身处地思考。我们借助交际意图分类器（详见第 5 节），找出几类虽未明说却有意引导读者作此回应的交际目的（见图 2），只保留具有这些目的的原发言。此外，鉴于叙事视角会影响叙事的效果（Hartung et al. 2016），我们还剔除了叙事性高但未采用第一人称叙述的原发言（附录 A.1）。

6. **匹配**　比较叙事性高低不同的原发言时，为减少混杂因素的影响，我们按内容进行匹配。我们用 Qwen3-Embedding-0.6B（Zhang et al. 2025）把全部原发言转化为向量，再按叙事性指标（定义见第 5 节）以 0.5 为界分成两组。接着计算余弦相似度，用贪心算法为每条高叙事性原发言选出与之最相似的一条低叙事性原发言。已经配对的发言不再参与匹配，相似度低于 0.6 的配对则予以剔除。这样得到的每对原发言在语义上高度相似，叙事性却有差别[^2]，因而能减少内容差异造成的混杂。配对的两条发言可以来自不同的子版块。

未经匹配的数据集包含 94,817 条原发言（327,634 条直接回复），按内容匹配后的数据集包含 25,458 条原发言（78,119 条直接回复）。有关数据集的其他详情和统计资料见附录 A.2。

**图 2**　数据处理流程。共六个阶段，依次为（1）选择社区、（2）筛选、（3）抽样、（4）提取特征、（5）按意图和叙事视角筛选、（6）匹配。[查看原文图 2](https://arxiv.org/pdf/2612.31017#page=4)

| 阶段 | 图中说明 |
| --- | --- |
| ① 选择社区 | 14 个话题，48 个子版块。话题包括学习、电子游戏、兴趣爱好、饮食、政治、互助、娱乐、商业与组织、技术与科学、体育、音乐、元讨论、写作、文化。 |
| ② 初步筛选 | 日期范围、质量、文本、长度等。 |
| ③ 抽样 | 48 个子版块，每个子版块最多抽取 5,000 段对话。图中标出起始帖、抽中的原发言和直接回复。 |
| ④ 提取特征 | 原发言的叙事性、意图、与读者投入有关的特征。直接回复的立场、共情、整合复杂性。 |
| ⑤ 按意图和叙事视角筛选 | 意图方面，保留意在说服或辩论、提供或寻求情感支持、提供信息支持、分享经历、自我肯定的原发言。叙事视角方面，剔除未采用第一人称的故事。 |
| ⑥ 匹配 | 48 个子版块。将内容相近而叙事性有别的原发言配对，以余弦相似度 0.6 为界，示例如下。 |

| 叙事性（低） | 叙事性（高） | 余弦相似度 | 取舍 |
| ---: | ---: | ---: | --- |
| 0.03 | 0.95 | 0.99 | 保留 |
| 0.12 | 0.93 | 0.98 | 保留 |
| 0.09 | 0.85 | 0.98 | 保留 |
| … | … | … | … |
| 0.08 | 0.90 | 0.59 | 剔除 |
| 0.15 | 0.88 | 0.58 | 剔除 |
| … | … | … | … |

[^1]: [AcademicTorrents](https://academictorrents.com/)。
[^2]: 每对原发言的叙事性差值平均为 0.79，标准差为 0.16。

## 5　构念与测量

为研究叙事性及相关因素对网络对话的影响，我们界定了有关构念，并规定了各自的测量方法。下文先介绍原发言的测量指标，再介绍直接回复的测量指标。

### 原发言的测量指标

**叙事性**　我们采用 StorySeeker 对故事的最简定义，即“涉及一个或多个人的一系列事件”（Antoniak et al. 2024）。近来有研究者主张按程度衡量叙事性，避免简单地将其分为有、无两类（Piper and Bagga 2022；Nabhani et al. 2026）。据此，我们以 StorySeeker 分类器预测的文本包含故事的概率作为叙事性的连续指标（Antoniak et al. 2024）。该模型的训练数据取自多种子版块，很适合本研究的情境。

**意图**　意图指一条发言的交际目的（Austin 1975）。这是语境中的一个关键因素，既影响发言者是否选择讲故事，也影响读者如何回应。在本研究中，我们用 Mire 等人（2025）提出的 SocialStoryFrames 中的“总体目的”维度来衡量意图。该维度将 Reddit 帖子和评论的交际意图分为九类，每条发言可归入一类或多类，例如说服或辩论（`persuade_debate`）、寻求情感支持（`request_emotional_support`）。

**与读者投入有关的文本特征**　不同发言吸引读者投入其中的程度各异。我们部分借鉴了 Busselle 和 Bilandzic（2009）的研究，以沉浸和认同这两种机制来界定读者的投入。理论上，这两种机制能使读者更容易接受信息所传达的态度，也更愿意站在他人的角度思考。我们测量了四项相关的文本特征。其中三项有助于读者沉浸在叙事之中（Green and Brock 2000）。（i）情感强度（Shen et al. 2024），衡量情感表达的强弱，一端是冷静疏离，另一端是感情流露得鲜明生动。（ii）悬念，指对读者预期会发生的事暂不透露某些信息。（iii）好奇心，指对已经发生却尚未交代清楚的事保留某些信息（Sternberg 2001；Bilandzic et al. 2019）。第四项（iv）是主观性，其一端是看似客观的措辞，另一端是突出个人解释和经历的措辞。这项特征与认同有关（Wiebe et al. 2004；van Krieken, Hoeken, and Sanders 2017）。我们采用 Nabhani 等人（2026）用 Reddit 数据训练的 ARGUS 模型来测量悬念和好奇心，这些模型并不预设文本具有叙事性。我们另用 Qwen3.5-9B[^3] 按四级量表预测情感强度和主观性。该模型开放权重，性能出色，适合本研究的数据规模和计算预算。提示词见附录 B。

### 直接回复的测量指标

我们主要用三项指标衡量直接回复。每项指标都由基于大语言模型 Qwen3.5-9B 的预测器按李克特量表评分。提示词见附录 B。

**立场**　指回复针对原发言明示或暗含的一种或多种态度所持的论辩立场（支持、反对或中立）。

**共情**　我们采用 Zaki 和 Ochsner（2012）对共情的定义，区分情感成分（替代性体验和同情）与认知成分（心智化）。我们测量的是回复者对原发言者所表达的共情，原发言者也包括以第一人称讲述个人经历的叙述者。我们采用五级量表，最低一级为反共情行为（贬损对方），最高一级为共情关怀。只有同时表现出认知共情和情感共情，才能获得最高分。

**整合复杂性（IC）**　这是社会心理学中一项成熟的指标（Suedfeld, Tetlock, and Streufert 1992），衡量交谈者在多大程度上能够察觉并用心考虑对同一问题的不同看法，进而通过深入阐述、比较分析、综合或解释性推理加以整合。我们参照已有的标注手册编写提示词，采用七级量表（Baker-Brown et al. 1990, 1992）。

### 验证

我们通过人工标注来验证模型给出的各项指标。经过首轮校准，两名作者依照同一份编码手册，独立完成了每项指标各 90 个样本的标注。两名标注者之间的一致性见附录 C.1 表 4。各项指标的一致性达到中等至较高水平（0.55–0.67）。考虑到这项任务本身带有主观性，这些结果为标注方案的可靠性提供了支持。

随后，我们以第一作者的 100 份标注为参照，评估了 Qwen3.5-9B 的表现（表 1）。就各项指标而言，模型与人工标注的一致性较高（κ 为 0.60–0.76），秩相关程度为中等至较强（ρ 为 0.56–0.75）[^4]。综合来看，这些结果支持将上述指标用于后续分析。

**表 1**　Qwen3.5-9B 与人工标注（N = 100）在原发言和直接回复各项有序指标上的一致性。表中列出 Cohen 的 κ（二次加权）、Spearman 的 ρ、Kendall 的 τ、平均绝对误差（MAE）和均方根误差（RMSE）。立场分类的宏平均 F1 值为 0.67。

| 层面 | 指标 | κ | ρ | τ | MAE | RMSE |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 直接回复 | 立场 | 0.69 | 0.71 | 0.67 | 0.36 | 0.69 |
| 直接回复 | 共情 | 0.61 | 0.56 | 0.53 | 0.38 | 0.69 |
| 直接回复 | 整合复杂性 | 0.60 | 0.65 | 0.58 | 0.62 | 1.03 |
| 原发言 | 情感强度 | 0.72 | 0.71 | 0.68 | 0.25 | 0.50 |
| 原发言 | 主观性 | 0.76 | 0.75 | 0.71 | 0.30 | 0.55 |

[^3]: [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B)。推理时将温度设为 1.0，并关闭思考模式。
[^4]: 我们还在附录 C.3 中将本研究的整合复杂性指标与现有自动测量指标 AutoIC 作了比较。

## 6　建模与结果

### 叙事性与对话结果

为估计原发言的叙事性和回复中各项指标的关系，我们分别以立场、共情和整合复杂性为因变量，拟合了混合效应线性回归模型。主模型采用按内容匹配的数据集，将子版块 ID 和配对 ID 作为随机效应的分组变量。我们允许截距和叙事性的回归系数都随子版块而变，因为社区规范、话题和互动方式的差异既可能使各项指标的基线水平有所不同，也可能使读者对故事的反应有所不同。经过匹配，每对原发言所谈的内容相近，叙事性却有差别。我们为每一对设置随机截距，以计入两条发言共有的内容。

```text
y_c ∼ narr_p + len_p + isPost_p
    + (1 + narr_p | sub) + (1 | pair)     (1)
```

下标 p 和 c 分别指原发言和直接回复。y<sub>c</sub> 是一条原发言的所有直接回复在某项指标上的平均值。我们分别以三个响应变量（立场、共情、整合复杂性）作为 y 来拟合模型。我们还把原发言是否为对话的起始帖作为一项固定效应纳入模型。起始帖和嵌套在对话中的其他发言所引出的回复，在类型上可能有系统性差异。

为了进一步考察叙事性在不同条件下对对话的影响，我们还报告了另外两种模型的结果。其一使用未匹配的数据，沿用相同的固定效应和子版块随机效应，但去掉配对层面的项，因为在未匹配的数据上这一项没有定义（控制发帖特征）。其二使用匹配后的数据，在主模型的基础上为数据中的六类意图各增设一个二元控制变量（控制意图）。附录 E.3 仅依据配对内部的差异，对按内容匹配所得的结果作了检验。

我们先对长度变量取对数，再将包括结果变量在内的全部连续变量转换为 z 分数。因此，各项系数都可以用标准差（SD）为单位来解释。由于样本量很大，即使极小的关联也可能达到统计显著水平，我们着重解释标准化系数 β，仅在结果未达到 α = 0.05 的显著性水平时特别标明 p 值。

**原发言的叙事性越高，回复者越倾向于表示赞同。** 原发言的叙事性与回复的平均立场得分之间有微弱的正相关（图 3 上部）。按内容匹配后，原发言的叙事性每高 1 个标准差，模型预测回复的立场得分就高 0.08 个标准差。未匹配时（0.10）和控制意图后（0.06）的估计值与此相近，说明单凭长度、内容或意图还不能完全解释这一关联。这些结果在方向上与以往关于叙事如何影响态度（即立场）的元分析一致（Braddock and Dillard 2016）。

**叙事性与共情呈微弱的正相关，与整合复杂性呈微弱的负相关。** 原发言的叙事性与回复的平均共情得分之间有极微弱的正相关（图 3 中部）。原发言的叙事性每高 1 个标准差，模型预测回复的共情得分就高 0.03 个标准差（按内容匹配）。未匹配时的估计值为 0.05 个标准差，控制意图后则为 0.01 个标准差（不显著）。与此相对，原发言的叙事性与回复的平均整合复杂性之间有微弱的负相关（图 3 下部）。按内容匹配后，叙事性每高 1 个标准差，模型预测整合复杂性就低 0.04 个标准差。各模型的估计值相差甚微。尽管共情和整合复杂性的效应都很小，但两者的方向恰好相反，这一点值得注意。原发言的叙事性与回复者对原发言者表达的共情呈微弱的正相关，与整合复杂性则呈微弱的负相关。

**图 3**　对文本长度、内容和意图作不同程度的控制后，原发言的叙事性与回复的平均立场、共情及整合复杂性之间的关联。∗ p < 0.05，∗∗ p < 0.01，∗∗∗ p < 0.001。误差线表示 95% 置信区间。我们提醒读者，不宜直接比较不同模型设定或数据集（图中各行）的效应量。[查看原文图 3](https://arxiv.org/pdf/2612.31017#page=6)

图中横轴为 β，刻度为 −0.11、−0.05、0.00、0.05、0.11。各组依次为立场、共情、整合复杂性。各组的显著性标记如下。

| 控制条件 | 立场 | 共情 | 整合复杂性 |
| --- | :---: | :---: | :---: |
| 控制发帖特征 | ∗∗∗ | ∗∗∗ | ∗∗∗ |
| ＋按内容匹配 | ∗∗∗ | ∗ | ∗∗∗ |
| ＋控制意图 | ∗∗∗ | 不显著 | ∗∗∗ |

此外，鉴于匹配所用的余弦相似度阈值 0.6 可以调高或调低，我们在附录 E.2 中进行了敏感性分析。结果表明，无论收紧还是放宽匹配条件，回复各项指标的结果大体上都成立，不过在阈值较高时，共情的结果不显著。

**采用其他叙事性指标时，所观察到的微弱关联大体一致。** 为检验叙事性的定义改变后结果是否依然稳健，我们还报告了采用另外三项叙事性指标时按内容匹配所得的结果。三项指标分别是 ArgusStory（Nabhani et al. 2026）、Perspective API 的 PersonalStory 属性（Jigsaw 2026）和经过调整的 NarraBERT（Johnson et al. 2026）。以 NarraBERT 为例，它根据能动性、世界建构和事件排序等多个维度来界定叙事性，内涵丰富，与 StorySeeker 的最简定义互为补充。这几项替代指标的详情见附录 E.1。如表 2 所示，采用这三项指标时，叙事性均与回复对原发言者立场的支持程度呈正相关（ArgusStory 为 0.12，PersonalStory 为 0.12，NarraBERT 为 0.07）。与共情的关联方向也都为正，但幅度小，且因指标而异（依次为 0.08、0.07、0.02，最后一项不显著）。与整合复杂性的关联方向仍为负，效应同样较小，且因指标而异（依次为 −0.06、−0.02、−0.07，第二项不显著）。

**表 2**　按内容匹配的模型中各项叙事性指标的系数（β）。∗ p < 0.05，∗∗ p < 0.01，∗∗∗ p < 0.001。[原表](https://arxiv.org/pdf/2612.31017#page=6)的底色表示各项指标与参照指标 StorySeeker（灰色）的一致程度。浅绿色表示方向（即正负号）一致，但统计显著性不同。深绿色表示系数的正负号和显著性均与参照指标一致。

| 叙事性指标 | 立场 | 共情 | 整合复杂性 |
| --- | ---: | ---: | ---: |
| StorySeeker（参照） | 0.08∗∗∗ | 0.03∗ | −0.04∗∗∗ |
| ArgusStory | 0.12∗∗∗ | 0.08∗∗∗ | −0.06∗∗∗ |
| PersonalStory | 0.12∗∗∗ | 0.07∗∗∗ | −0.02 |
| NarraBERT | 0.07∗∗∗ | 0.02 | −0.07∗∗∗ |

**叙事性的总体关联之所以微弱，并非因为不同子版块中强而相反的关联相互抵消。** 就三项结果而言，叙事性斜率系数在不同子版块间的变异，按绝对数值看都很小（立场、共情和整合复杂性三者的标准差依次为 0.03、0.05 和 0.04）。如果叙事性的效应很强，但效应量分布很广，无论是方向相反还是大小悬殊，斜率的变异都应当远大于实际观察值。由于叙事性与共情及整合复杂性的平均关联本身就很微弱，这两项关联仍有可能在某些子版块中略为正，在另一些子版块中略为负。至于立场，每个子版块的关联估计值都为正（各子版块中叙事性对各项结果的斜率详见附录图 7）。据此我们认为，主效应之所以小，并不是因为汇总数据时掩盖了各子版块间悬殊的效应差异。无论就总体平均而言，还是在各子版块内部，叙事性与回复各项指标之间的关联都很微弱。

### 影响读者回应的文本与语境因素

为了更好地理解网络对话中读者看问题的角度，我们考察了与读者投入有关的文本特征，以及交际意图等语境因素如何影响读者的回应，同时也考察叙事性是否会调节这些效应。我们采用下式所示的混合效应线性回归模型。

```text
y_c ∼ (x_p) ∗ narr_p + len_p + isPost_p
    + (1 + narr_p | sub) + (1 | pair)     (2)
```

其中，x<sub>p</sub> 代表一组同时纳入模型的变量。视具体分析而定，这组变量或为（i）读者投入变量，或为（ii）意图变量。我们用按内容匹配的数据拟合模型，以评估主效应和交互效应。

**读者投入与回复之间的关联因投入机制和回复指标而异，叙事性的调节作用很小。** 如图 4 上方的热图所示，不同的投入特征与回复指标之间的关联各不相同。没有哪一项特征与三项回复指标的关联都显著且方向相同。原发言的情感强度与回复的平均立场支持程度（0.05）和共情程度（0.03）均呈微弱的正相关，与整合复杂性则呈负相关（−0.02）。悬念和好奇心涉及两种不同的保留信息的方式。两者与立场支持均呈负相关（−0.10 和 −0.03），与其他指标的关系则有差别。悬念与共情呈负相关，好奇心与整合复杂性则呈显著的正相关（0.07）。此外，原发言越主观，回复中的共情程度越高，两者之间的关联显著（0.05）。这与一种观点相符，即表述得越主观，回复者就越容易认同原发言者。

下方的热图显示叙事性是否调节上述效应。各项交互效应都很小（&#124;β&#124; ≤ 0.03），说明促使读者投入的某些机制在很大程度上不受文本是否采用叙事形式的影响。

**图 4**　按内容匹配的数据集中，原发言里与读者投入有关的文本特征（列）与回复各项指标的平均值（行）之间的关联。[查看原文图 4](https://arxiv.org/pdf/2612.31017#page=7)

上图为投入特征的主效应，下图为叙事性与各项特征的交互效应。两图色标均为 β，刻度为 −0.10、−0.05、0.00、0.05、0.10。

| 效应 | 回复指标 | 情感强度 | 悬念 | 好奇心 | 主观性 |
| --- | --- | ---: | ---: | ---: | ---: |
| 投入特征 | 立场 | 0.05∗∗∗ | −0.10∗∗∗ | −0.03∗ | 0.01 |
| 投入特征 | 共情 | 0.03∗∗∗ | −0.05∗∗∗ | 0.01 | 0.05∗∗∗ |
| 投入特征 | 整合复杂性 | −0.02∗∗ | −0.00 | 0.07∗∗∗ | 0.01 |
| 叙事性 × 特征 | 立场 | 0.01 | 0.02∗ | −0.01 | −0.01 |
| 叙事性 × 特征 | 共情 | 0.02∗∗ | −0.03∗ | 0.02 | −0.01 |
| 叙事性 × 特征 | 整合复杂性 | −0.00 | −0.02 | 0.02∗ | −0.01∗ |

**原发言的意图与回复各项指标的关联差异很大，叙事性对这些关联有调节作用。** 原发言的意图在很大程度上影响着它所得到的回应（图 5 上图）。这些关联随意图和回复指标而有很大差异，说明读者会依照对话中不言明的规范调整自己的回应。例如，发言者明显意在说服他人时，回复的整合复杂性较高（0.12），立场支持程度（−0.19）和共情程度（−0.13）则较低。相较之下，发言者提供或寻求情感支持时，回复的立场支持程度（分别为 0.12、0.11）和共情程度（分别为 0.10、0.15）都较高，但两种意图与整合复杂性的关联方向相反（分别为 −0.04、0.07）。

我们着重讨论叙事性发挥调节作用的四种有趣情形（图 5 下图）。第一，明显的说服意图与回复的平均共情程度呈负相关，叙事性则会稍稍减弱这一趋势。原发言的叙事性每高 1 个标准差，伴随说服意图而来的共情降幅就小 0.05 个标准差。第二，叙事性也会减弱明显的说服意图与整合复杂性之间的正相关（−0.05）。这与叙事可能使读者较少进行批判性思考的解释一致（第 3 节）。第三，若发言者只是想分享自己的经历，叙事性会减弱这一意图与立场支持之间的关联（−0.04）。这意味着，讲述个人经历时，叙事性很强的写法反倒较难赢得赞同，有悖于直觉。定性分析显示，叙事性较低的陈述往往突出发言者对自身身份的说明，多用现在进行时的句式，叙事性较高的陈述则把经历写成过去发生的一件件独立的事。读者或许认为前者所提供的依据较为稳定，较少取决于一时的情境，因而更相信发言者。第四，寻求情感支持虽与三项回复指标均呈正相关，叙事性却会减弱这些关联，尤其是与立场支持（−0.07）和共情（−0.07）的关联。一种可能的解释是，受平台规范影响，读者通常愿意安慰前来求助的人，而叙事中的细节却给了读者更多可供推敲之处。这些细节往往涉及复杂而难以判断的人际处境，正是这类处境引发了 r/AITAH、r/offmychest 和 r/unpopularopinion 等子版块中的讨论。因此，读者在表示赞同或表达共情之前，或许会多作一番考虑。

**图 5**　按内容匹配的数据集中，原发言的交际意图与回复各项指标平均值之间的关联。[查看原文图 5](https://arxiv.org/pdf/2612.31017#page=7)

上图为意图的主效应，下图为意图与叙事性的交互效应。两图色标均为 β，刻度为 −0.1、0.0、0.1。

| 效应 | 回复指标 | 自我肯定 | 说服或辩论 | 提供情感支持 | 分享经历 | 提供信息 | 寻求情感支持 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 意图 | 立场 | 0.03 | −0.19∗∗∗ | 0.12∗∗∗ | 0.03 | −0.03 | 0.11∗∗∗ |
| 意图 | 共情 | 0.03 | −0.13∗∗∗ | 0.10∗∗∗ | 0.00 | 0.00 | 0.15∗∗∗ |
| 意图 | 整合复杂性 | −0.02 | 0.12∗∗∗ | −0.04∗ | −0.01 | −0.05∗ | 0.07∗∗∗ |
| 意图 × 叙事性 | 立场 | −0.01 | 0.01 | −0.04∗ | −0.04∗∗ | −0.04∗ | −0.07∗∗∗ |
| 意图 × 叙事性 | 共情 | 0.00 | 0.05∗ | 0.01 | −0.03 | −0.06∗∗ | −0.07∗∗ |
| 意图 × 叙事性 | 整合复杂性 | 0.00 | −0.05∗ | −0.04∗ | −0.03 | 0.01 | −0.04∗ |

## 7　讨论与结论

下文将结合相关研究讨论我们的发现，以及这些发现对计算社会科学研究者乃至整个叙事研究领域有何意义。

**以往研究发现的叙事性与态度、共情之间的关联，在 Reddit 上也能观察到，不过关联很微弱。** 我们发现，无论采用哪项指标衡量叙事性，叙事性越高，回复者就越倾向于支持原发言者的立场。共情也有类似的趋势，只是更弱。这些结果与以往元分析所得的结果方向一致（Braddock and Dillard 2016；Dodell-Feder and Tamir 2018）。近来围绕 r/changemyview 的几项研究结论不一（Antoniak et al. 2024；Nabhani et al. 2025, 2026）。我们的结果为叙事确能影响读者态度的观点增添了依据，也首次为这些效应提供了涵盖各类网络社区的大规模准实验证据。

**各社区的读者对叙事的反应大体相似。** 除了少数较为特殊的子版块，叙事性与读者反应之间的关联在各社区大致相似。叙事性与立场的关联在每个子版块都为正，与共情及整合复杂性的关联则几乎在各处都很微弱（第 6 节、附录 D）。既往研究已经表明，各社区讲述和接受故事的方式存在差异（Antoniak et al. 2024；Mire et al. 2025），不同读者对故事的反应也因人而异（Mazzocco et al. 2010）。不过，至少就社区而言，各处读者接受叙事的方式并没有多大差别。这或许反映了普遍的认知和心理机制在起作用（第 2 节），也可能与我们所用的数据有关。样本中的故事大多是讲给同一社区的其他成员听的。当讲述者与听众的社会人口特征或个人经历相差较大时，听众对叙事的接受情况或许会有更大差异（Hou, Daumé, and Rudinger 2026；Gerrig 2011）。

**人们在网上讲故事时，语用因素和交往规范所起的作用一直为现有研究范式所忽略。** 除了考察叙事性对读者视角的主效应，我们还做了探索性分析。分析显示，与读者投入有关的文本特征和原发言的交际意图对读者如何回复都很重要，后者尤其如此。叙事性虽能调节其中一部分效应，其作用却相对较小。这有两点启示。第一，在比较叙事与非叙事的表达方式时，不宜轻率地认定叙事格外重要。相应地，我们有理由从多个维度刻画叙事性，例如 Piper 和 Bagga（2022）便依据事件排序、能动性和世界建构来界定叙事性。我们也有理由研究各类叙事或修辞策略的影响有何不同，例如 Falk 和 Lapesa（2024）对 Reddit 上的论辩策略所作的分析。第二，值得进一步借助一般认知机制研究人们怎样理解叙事，以及叙事会产生什么影响（Graesser, Singer, and Trabasso 1994；Slater and Rouner 2002；Moyer-Gusé 2008）。这或许有助于比较网络上和现实生活中讲故事在什么情况下起作用，又是怎样起作用的。

此外，我们对读者投入的分析表明，沉浸和认同怎样影响读者的反应，比现有解释所说的更为复杂。以往研究假定，读者越投入，叙事的影响就越大，或读者的视角就越集中。但我们发现，这些效应随反应类型而异。主观性与认同有关，按理说应当使回复者接受发言者的目标，实际上却只在共情上有所体现，对立场支持并无正面影响。同样，一般认为悬念和好奇心有助于读者沉浸在叙事之中（Bilandzic et al. 2019），而沉浸又会促使读者接受信息所表达的态度。然而，这两项特征与立场支持都呈负相关，悬念尤其如此。可见，某些通常被认为能加深沉浸的叙事结构手法，放到网上反倒可能妨碍态度的传播。这也许反映了 Reddit 特有的直率风气。在这里，若想赢得赞同，对信息有所保留未必是上策。不过，我们也要提醒读者，不宜把“在网上讲故事”看作一种单一的表达方式。例如，van Laer 等人（2018）发现，在 TripAdvisor 上，以富于戏剧性的方式安排事件的先后次序，会让读者更加投入。

**如何识别和克服叙事引发视角俘获的风险。** 叙事究竟会俘获读者的视角，还是会拓展读者的视角？我们的结果尚不能完全回答这个问题，不过较为支持视角俘获的解释。故事与较高的立场支持程度和略高的共情程度有关。发言者明显想说服别人时，这种不受欢迎的做法往往使回复者较少表达共情，讲故事能稍稍缓和这一趋势。此外，故事还与整合复杂性呈负相关。然而，叙事性与共情的正相关、与整合复杂性的负相关都很微弱。我们还发现，寻求情感支持与回复中的立场支持和共情本来呈正相关，叙事性却可能减弱这两种关联。鉴于这些发现，我们应当慎下定论。最后这项发现说明，故事并非总能把读者吸引到讲述者的视角中去。今后值得探究的是，读者在什么情况下会对讲述者加以审视，而非产生认同？社区规范又如何影响这一过程？

再者，即使叙事性通常无助于整合推理，在特定的实践或情境中仍有可能发挥这一作用（Dillon and Craig 2021）。即使只站在一个人的角度看问题，也有可能弥合分歧，具体取决于故事由谁讲、讲给谁听（Kubin et al. 2021；Kalla and Broockman 2023）。人们理解社会生活的过程与故事密不可分（Mar and Oatley 2008；Antoniak, Mimno, and Levy 2019），因此，有必要进一步研究哪些叙事实践富有建设性，并设法支持这些实践。叙事情境有时能使人想得更深入，有时又会让人想得更粗浅，该怎样建立模型来更好地刻画这一过程？举例说，哪些叙事策略能引出整合复杂性较高的回复？我们在附录 G 中提供了一些初步的定性观察，但要强调的是，这个问题仍有待今后研究。

## 8　局限

这项研究有几项重要局限。第一，我们的测量方法尚不完善，部分反映了主观感受。这一点可以从作者之间的标注一致性（IAA）看出来，有些构念的标注一致性仅为中等。借助模型得到的指标同样不尽完善。因此，标注或测量中的误差可能引入细微的系统性偏差，改变我们在分析中观察到的效应大小，尽管验证程序在一定程度上减轻了这一顾虑。读者回应叙事文本与非叙事文本时，两类回复的测量误差也可能不同。例如，回复者对第一人称叙述者所表达的共情或许更容易识别。

第二，直接考察叙事特征与各项结果之间的关联，容易受到混杂因素的干扰。我们控制了若干可能造成混杂的关键因素，包括所属子版块、文本长度、内容、发言是帖子还是评论，以及发言意图，以减轻这种干扰。但内容匹配仍有不足，也可能仍有未观察到的混杂因素。我们的研究设计尚未达到随机对照试验的标准，因而不足以为因果判断提供充分依据。

第三，一些理论解释了叙事如何通过叙事沉浸等机制影响立场和观点采择等结果。我们的研究设计虽参考了这些理论，却未通过中介效应的统计分析检验这些机制。

第四，这是一项观察研究。我们只考察了那些选择回复、且评论未被删除的读者，关注的是叙事性对他们当下对话的影响（附录 F）。若采用随机实验，测量所有读者接受叙事的情况，便可避免这样的样本选择。此外，除了即时影响，还有其他值得考察的方面。长期阅读虚构作品或持续置身于其他叙事环境，或许有助于培养社会认知能力（Black et al. 2021）。由此可见，除了本研究探讨的较短期影响，也有必要对叙事的影响开展纵向研究。

最后，我们的分析仅限于英语子版块。观察到的规律未必适用于其他语言或平台。

## 伦理声明

我们仅出于研究目的分析数据。为了让用户保有对自己所发内容的控制权，我们只公开重建完整 Reddit 数据集所必需的帖子和评论 ID，不公开原始内容及可识别个人身份的信息。我们没有征求数据集中帖子和评论原作者的同意。鉴于数据集规模庞大，发言者 ID 又已作假名化处理，逐一征求作者的同意并不现实，许多情况下也无法做到。我们还注意到一种可能的滥用方式。我们发现，讲故事似乎较容易让人支持讲述者的立场。有人可能利用这一发现操纵用户，诱使他们作出有利于操纵者的回应。

## 致谢

我们用大语言模型对稿件中的部分章节作了文字编辑、概括和批判性审阅。在整个开发过程中，我们使用编程助手生成样板代码的初稿，并对照我们自己拟订的研究和软件设计方案，反复改进代码。我们还借助聊天机器人找到了以其他方式未能检索到的相关研究。我们对本稿的内容负全部责任。

本研究得到美国国防高级研究计划局（DARPA）的部分资助，合同号为 140D0426C0023。文中所述的观点、意见和研究发现均属作者，不应视为美国国防部或美国政府的官方立场或政策。本研究还得到美国国家标准与技术研究院（ROR 编号 05xpvk416，联邦资助编号 60NANB24D231）和卡内基梅隆大学（ROR 编号 05x2bcf33）人工智能测量科学与工程中心（AIMSEC）的部分资助。我们声明不存在利益冲突。

## 参考文献

Adelina, N.; Chan, C. S.; Takano, K.; Yu, P. H. M.; Wong, P. H. T.; and Barry, T. J. 2023. The stories we tell influence the support we receive: Examining the reception of support-seeking messages on Reddit. Cyberpsychol. Behav. Soc. Netw., 26(11): 823–834. 〔我们讲的故事影响我们得到的支持——考察 Reddit 用户如何回应寻求支持的发言〕

Antoniak, M.; Mimno, D.; and Levy, K. 2019. Narrative Paths and Negotiation of Power in Birth Stories. Proceedings of the ACM on Human-Computer Interaction, 3(CSCW): 88:1–88:27. 〔分娩故事的叙事路径与权力协商〕

Antoniak, M.; Mire, J.; Sap, M.; Ash, E.; and Piper, A. 2024. Where do people tell stories online? Story detection across online communities. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), 7104–7130. Stroudsburg, PA, USA: Association for Computational Linguistics. 〔人们在网上的哪些地方讲故事？跨网络社区的故事识别〕

Austin, J. L. 1975. How to do things with words: The William James lectures delivered at Harvard university in 1955. William James lectures. London, England: Oxford University Press. 〔如何以言行事——1955 年在哈佛大学所作的威廉·詹姆斯讲座〕

Baker-Brown, G.; Ballard, E. J.; Bluck, S.; de Vries, B.; Suedfeld, P.; and Tetlock, P. E. 1990. Coding manual for conceptual/integrative complexity. Technical report, University of British Columbia and the University of California Berkeley. 〔概念复杂性与整合复杂性编码手册〕

Baker-Brown, G.; Ballard, E. J.; Bluck, S.; de Vries, B.; Suedfeld, P.; and Tetlock, P. E. 1992. The conceptual/integrative complexity scoring manual. In Smith, C. P., ed., Motivation and Personality, 401–418. Cambridge: Cambridge University Press. 〔概念复杂性与整合复杂性评分手册〕

Bal, P. M.; and Veltkamp, M. 2013. How does fiction reading influence empathy? An experimental investigation on the role of emotional transportation. PLoS One, 8(1): e55341. 〔阅读虚构作品如何影响共情？关于情感沉浸作用的实验研究〕

Behler, A. M. C.; and Berry, D. R. 2022. Closing the empathy gap: A narrative review of the measurement and reduction of parochial empathy. Soc. Personal. Psychol. Compass, 16(9): e12701. 〔缩小共情差距——有关群体偏向性共情的测量与缓解方法的叙述性综述〕

Bilandzic, H.; Sukalla, F.; Schnell, C.; Hastall, M. R.; and Busselle, R. W. 2019. The narrative engageability scale: A multidimensional trait measure for the propensity to become engaged in a story. International Journal of Communication, 13: 32. 〔叙事投入倾向量表——衡量读者投入故事的倾向的多维特质量表〕

Black, J. E.; Barnes, J. L.; Oatley, K.; Tamir, D. I.; Dodell-Feder, D.; Richter, T.; and Mar, R. A. 2021. Stories and their role in social cognition. In Handbook of Empirical Literary Studies, 229–250. De Gruyter. 〔故事及其在社会认知中的作用〕

Braddock, K.; and Dillard, J. P. 2016. Meta-analytic evidence for the persuasive effect of narratives on beliefs, attitudes, intentions, and behaviors. Commun. Monogr., 83(4): 446–467. 〔叙事对信念、态度、意图和行为的说服效果——来自元分析的证据〕

Busselle, R.; and Bilandzic, H. 2009. Measuring narrative engagement. Media Psychol., 12(4): 321–347. 〔叙事投入的测量〕

Chen, M.; and Bell, R. A. 2022. A meta-analysis of the impact of point of view on narrative processing and persuasion in health messaging. Psychol. Health, 37(5): 545–562. 〔叙事视角对健康信息的叙事加工与说服效果有何影响？一项元分析〕

Cikara, M.; Bruneau, E. G.; and Saxe, R. R. 2011. Us and them: Intergroup failures of empathy. Curr. Dir. Psychol. Sci., 20(3): 149–153. 〔我们和他们——群体间的共情失灵〕

Cohen, J. 2001. Defining identification: A theoretical look at the identification of audiences with media characters. Mass Commun. Soc., 4(3): 245–264. 〔界定认同——从理论上考察受众对媒体人物的认同〕

Conway, L. G.; Conway, K. R.; Gornick, L. J.; and Houck, S. C. 2014. Automated integrative complexity: Automated integrative complexity. Polit. Psychol., 35(5): 603–624. 〔整合复杂性的自动测量——整合复杂性的自动测量〕

Conway, L. G.; Conway, K. R.; and Houck, S. C. 2020. Validating automated integrative complexity: Natural language processing and the Donald Trump Test. J. Soc. Polit. Psychol., 8(2): 504–524. 〔检验整合复杂性自动测量的效度——自然语言处理与唐纳德·特朗普测试〕

Dahlstrom, M. F. 2021. The narrative truth about scientific misinformation. Proceedings of the National Academy of Sciences, 118(15): e1914085117. 〔科学错误信息背后的叙事真相〕

Dal Cin, S.; Gibson, B.; Zanna, M. P.; Shumate, R.; and Fong, G. T. 2007. Smoking in movies, implicit associations of smoking with the self, and intentions to smoke. Psychol. Sci., 18(7): 559–563. 〔电影中的吸烟行为、吸烟与自我之间的内隐联结及吸烟意图〕

Dillon, S.; and Craig, C. 2021. Storylistening: Narrative evidence and public reasoning. London, England: Routledge. 〔听故事——叙事证据与公共推理〕

Dodell-Feder, D.; and Tamir, D. I. 2018. Fiction reading has a small positive impact on social cognition: A meta-analysis. J. Exp. Psychol. Gen., 147(11): 1713–1727. 〔阅读虚构作品对社会认知有微弱的促进作用——一项元分析〕

Eekhof, L. S.; van Krieken, K.; Sanders, J.; and Willems, R. M. 2023. Engagement with narrative characters: the role of social-cognitive abilities and linguistic viewpoint. Discourse Process., 60(6): 411–439. 〔读者对叙事人物的投入——社会认知能力与语言视角的作用〕

Falk, N.; and Lapesa, G. 2023. StoryARG: a corpus of narratives and personal experiences in argumentative texts. In Rogers, A.; Boyd-Graber, J.; and Okazaki, N., eds., Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), 2350–2372. Toronto, Canada: Association for Computational Linguistics. 〔StoryARG——论辩文本中的叙事与个人经历语料库〕

Falk, N.; and Lapesa, G. 2024. Stories and Personal Experiences in the COVID-19 Discourse. In Calzolari, N.; Kan, M.-Y.; Hoste, V.; Lenci, A.; Sakti, S.; and Xue, N., eds., Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), 15320–15340. Torino, Italy: ELRA and ICCL. 〔新冠疫情讨论中的故事与个人经历〕

Fernandez-Quintanilla, C.; and Stradling, F. 2023. Introduction: stylistic approaches to narrative empathy. J. Lit. Semant., 52(2): 103–121. 〔导论——叙事共情的文体学研究方法〕

Fiesler, C.; Jiang, J.; McCann, J.; Frye, K.; and Brubaker, J. 2018. Reddit rules! Characterizing an ecosystem of governance. Proceedings of the International AAAI Conference on Web and Social Media, 12(1). 〔Reddit 的规则！刻画一种治理生态〕

Fitzgerald, K. S.; and Green, M. C. 2017. Chapter 3. Narrative persuasion: Effects of transporting stories on attitudes, beliefs, and behaviors. In Narrative Absorption, 49–67. Amsterdam: John Benjamins Publishing Company. 〔第 3 章　叙事说服——引人入胜的故事对态度、信念和行为的影响〕

FORCE11. 2020. The FAIR Data principles. <https://force11.org/info/the-fair-data-principles/>. 〔FAIR 数据原则〕

Fu, L.; Chang, J. P.; and Danescu-Niculescu-Mizil, C. 2019. Asking the Right Question: Inferring Advice-Seeking Intentions from Personal Narratives. In Proceedings of the 2019 Conference of the North, 528–541. Minneapolis, Minnesota: Association for Computational Linguistics. 〔问对问题——根据个人叙事推断求教意图〕

Ganti, A.; Hussein, E. A. H.; Wilson, S.; Ma, Z.; and Zhao, X. 2023. Narrative Style and the Spread of Health Misinformation on Twitter. In Bouamor, H.; Pino, J.; and Bali, K., eds., Findings of the Association for Computational Linguistics: EMNLP 2023, 4266–4282. Singapore: Association for Computational Linguistics. 〔叙事风格与 Twitter 上健康错误信息的传播〕

Gebru, T.; Morgenstern, J.; Vecchione, B.; Vaughan, J. W.; Wallach, H.; Iii, H. D.; and Crawford, K. 2021. Datasheets for datasets. Communications of the ACM, 64(12): 86–92. 〔数据集说明书〕

Gerrig, R. 2011. Individual differences in readers’ narrative experiences. The Scientific Study of Literature, 1: 88–94. 〔读者叙事体验的个体差异〕

Graesser, A. C.; Singer, M.; and Trabasso, T. 1994. Constructing inferences during narrative text comprehension. Psychological Review, 101(3): 371–395. 〔理解叙事文本时如何构建推论〕

Green, M. C.; and Brock, T. C. 2000. The role of transportation in the persuasiveness of public narratives. Journal of Personality and Social Psychology, 79(5): 701–721. 〔叙事沉浸对公共叙事说服力的影响〕

Hakemulder, F.; Kuijpers, M. M.; Tan, E. S.; Bálint, K.; and Doicaru, M. M. 2017. Narrative Absorption. Linguistic Approaches to Literature. Amsterdam, Netherlands: John Benjamins Publishing. 〔叙事沉浸〕

Hartung, F.; Burke, M.; Hagoort, P.; and Willems, R. M. 2016. Taking perspective: Personal pronouns affect experiential aspects of literary reading. PLoS One, 11(5): e0154732. 〔观点采择——人称代词影响文学阅读中的体验〕

Hou, Y.; Daumé, H., III; and Rudinger, R. 2026. Intergroup Bias Predicts Expressions of Social Judgment and Empathy in the r/AmITheAsshole Reddit Community. 〔群际偏见可预测 Reddit 社区 r/AmITheAsshole 中社会判断与共情的表达〕

Houck, S. C.; Conway, L. G., III; and Gornick, L. J. 2014. Automated integrative complexity: Current challenges and future directions: Automated integrative complexity. Polit. Psychol., 35(5): 647–659. 〔整合复杂性的自动测量——当前挑战与未来方向：整合复杂性的自动测量〕

Jigsaw. 2026. Perspective API. <https://perspectiveapi.com/>. Accessed: 2026-01-26. 〔Perspective 应用程序接口〕

Johnson, D. R. 2012. Transportation into a story increases empathy, prosocial behavior, and perceptual bias toward fearful expressions. Pers. Individ. Dif., 52(2): 150–155. 〔沉浸于故事能增强共情、增加亲社会行为，并使知觉偏向恐惧表情〕

Johnson, T.; Ash, E.; Piper, A.; and Antoniak, M. 2026. Characterizing narrative content in web-scale LLM pretraining data. arXiv [cs.CL]. 〔大语言模型所用网络规模预训练数据中叙事内容的特征〕

Kalla, J. L.; and Broockman, D. E. 2023. Which narrative strategies durably reduce prejudice? Evidence from field and survey experiments supporting the efficacy of perspective-getting. Am. J. Pol. Sci., 67(1): 185–204. 〔哪些叙事策略能持久地减少偏见？实地实验和调查实验为听取他人观点的有效性提供了证据〕

Keen, S. 2006. A Theory of Narrative Empathy. Narrative, 14(3): 207–236. 〔叙事共情理论〕

Kidd, D.; and Castano, E. 2019. Reading literary fiction and Theory of Mind: Three preregistered replications and extensions of Kidd and Castano (2013). Soc. Psychol. Personal. Sci., 10(4): 522–531. 〔阅读文学小说与心理理论——三项预注册研究对 Kidd 和 Castano（2013）的重复与拓展〕

Kidd, D. C.; and Castano, E. 2013. Reading literary fiction improves theory of mind. Science (New York, N. Y.), 342(6156): 377–380. 〔阅读文学小说能提高心理理论能力〕

Krause, R. J.; and Rucker, D. D. 2020. Strategic storytelling: When narratives help versus hurt the persuasive power of facts. Pers. Soc. Psychol. Bull., 46(2): 216–227. 〔有策略地讲故事——叙事何时增强、何时削弱事实的说服力〕

Kubin, E.; Puryear, C.; Schein, C.; and Gray, K. 2021. Personal experiences bridge moral and political divides better than facts. Proc. Natl. Acad. Sci. U. S. A., 118(6): e2008389118. 〔个人经历比事实更能弥合道德与政治分歧〕

Lloyd, T.; Gosciak, J.; Nguyen, T.; and Naaman, M. 2025. AI rules? Characterizing reddit community policies towards AI-generated content. In Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems, 1–19. New York, NY, USA: ACM. 〔人工智能的规则？Reddit 各社区针对人工智能生成内容的政策特征〕

Maia, R. C. M.; Cal, D.; Bargas, J.; and Crepalde, N. J. B. 2020. Which types of reason-giving and storytelling are good for deliberation? Assessing the discussion dynamics in legislative and citizen forums. European Political Science Review, 12(2): 113–132. 〔怎样陈述理由、讲述故事才有助于审议？评估立法论坛与公民论坛中的讨论过程〕

Mar, R. A.; and Oatley, K. 2008. The function of fiction is the abstraction and simulation of social experience. Perspect. Psychol. Sci., 3(3): 173–192. 〔虚构作品的功能在于抽象和模拟社会经验〕

Mar, R. A.; Oatley, K.; and Peterson, J. B. 2009. Exploring the link between reading fiction and empathy: Ruling out individual differences and examining outcomes. In COMM, volume 34, 407–428. 〔探究阅读虚构作品与共情的联系——排除个体差异，考察阅读结果〕

Mazzocco, P. J.; Green, M. C.; Sasota, J. A.; and Jones, N. W. 2010. This story is not for everyone: Transportability and narrative persuasion. Soc. Psychol. Personal. Sci., 1(4): 361–368. 〔这个故事并不适合所有人——沉浸倾向与叙事说服〕

Mire, J.; Antoniak, M.; Wilson, S. R.; Ma, Z.; Ganti, A. R.; Piper, A.; and Sap, M. 2025. Social story frames: Contextual reasoning about narrative intent and reception. arXiv [cs.CL]. 〔社会故事框架——结合语境推断叙事意图和受众反应〕

Moyer-Gusé, E. 2008. Toward a theory of entertainment persuasion: Explaining the persuasive effects of entertainment-education messages. Commun. Theory, 18(3): 407–425. 〔论娱乐说服理论的建立——如何解释寓教于乐的信息所产生的说服效果〕

Murphy, S. T.; Frank, L. B.; Chatterjee, J. S.; and Baezconde-Garbanati, L. 2013. Narrative versus non-narrative: The role of identification, transportation and emotion in reducing health disparities: Narrative vs. Nonnarrative. J. Commun., 63(1): 116–137. 〔叙事与非叙事之比较——认同、沉浸和情绪在缩小健康差距中的作用：叙事与非叙事〕

Murphy, S. T.; Frank, L. B.; Moran, M. B.; and Patnoe-Woodley, P. 2011. Involved, transported, or emotional? Exploring the determinants of change in knowledge, attitudes, and behavior in entertainment-education. J. Commun., 61(3): 407–431. 〔是投入、沉浸，还是情绪反应？探究寓教于乐的传播中促使知识、态度和行为改变的因素〕

Nabhani, S.; Khatib, K. A.; Pianzola, F.; and Nissim, M. 2025. Storytelling in argumentative discussions: Exploring the use of narratives in ChangeMyView. In Proceedings of the 12th Argument mining Workshop, 217–227. Stroudsburg, PA, USA: Association for Computational Linguistics. 〔论辩中的故事讲述——考察 ChangeMyView 社区如何运用叙事〕

Nabhani, S.; Pianzola, F.; Al-Khatib, K.; and Nissim, M. 2026. ARGUS: Seeing the influence of narrative features on persuasion in argumentative texts. arXiv [cs.CL]. 〔ARGUS——观察论辩文本中叙事特征对说服的影响〕

Niederdeppe, J.; Roh, S.; and Shapiro, M. A. 2015. Acknowledging individual responsibility while emphasizing social determinants in narratives to promote obesity-reducing public policy: a randomized experiment. PLoS One, 10(2): e0117565. 〔推动降低肥胖率的公共政策时，如何在叙事中既承认个人责任，又强调社会决定因素——一项随机实验〕

Niederdeppe, J.; Shapiro, M. A.; and Porticella, N. 2011. Attributions of responsibility for obesity: Narrative communication reduces reactive counterarguing among liberals. Hum. Commun. Res., 37(3): 295–323. 〔肥胖的责任归因——叙事交流减少了自由派人士的反应性反驳〕

Page, R. 2018. Narratives online: Shared stories in social media. Cambridge, England: Cambridge University Press. 〔网络叙事——社交媒体上共同讲述的故事〕

Pera, A.; and Aiello, L. M. 2024. Narratives of collective action in YouTube’s discourse on veganism. Proceedings of the International AAAI Conference on Web and Social Media, 18: 1220–1236. 〔YouTube 纯素主义讨论中的集体行动叙事〕

Piper, A.; and Bagga, S. 2022. Toward a Data-Driven Theory of Narrativity. New Literary History, 54(1): 879–901. 〔构建以数据为依据的叙事性理论〕

Prinster, G. H.; Smith, C. E.; Tan, C.; and Keegan, B. C. 2024. Community Archetypes: An empirical framework for guiding research methodologies to reflect user experiences of sense of virtual community on Reddit. Proc. ACM Hum. Comput. Interact., 8(CSCW1): 1–33. 〔社区原型——指导研究方法选择的实证框架，使研究反映 Reddit 用户对虚拟社区归属感的体验〕

Progga, F. T.; and Rubya, S. 2023. “just like therapy!”: Investigating the potential of storytelling in online postpartum depression communities. In The 2023 ACM International Conference on Supporting Group Work (GROUP ’23) Companion. New York, NY, USA: ACM. 〔“简直就像接受了心理治疗！”——探究在产后抑郁网络社区中讲故事的潜力〕

Ratcliff, C. L.; and Sun, Y. 2020. Overcoming resistance through narratives: Findings from a meta-analytic review. Hum. Commun. Res., 46(4): 412–443. 〔借助叙事克服抗拒——元分析综述的发现〕

Shahsavari, S.; Holur, P.; Wang, T.; Tangherlini, T. R.; and Roychowdhury, V. 2020. Conspiracy in the time of corona: automatic detection of emerging COVID-19 conspiracy theories in social media and the news. J. Comput. Soc. Sci., 3(2): 279–317. 〔新冠疫情时期的阴谋论——自动识别社交媒体和新闻中新出现的新冠阴谋论〕

Shen, J. J.; Mire, J.; Park, H. W.; Breazeal, C.; and Sap, M. 2024. HEART-felt narratives: Tracing empathy and narrative style in personal stories with LLMs. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, 1026–1046. Stroudsburg, PA, USA: Association for Computational Linguistics. 〔发自内心的叙事（HEART）——借助大语言模型追踪个人故事中的共情与叙事风格〕

Shiller, R. J. 2019. Narrative Economics: How Stories Go Viral and Drive Major Economic Events. Princeton University Press. 〔叙事经济学——故事如何广为流传并推动重大经济事件〕

Simas, E. N.; Clifford, S.; and Kirkland, J. H. 2020. How empathic concern fuels political polarization. Am. Polit. Sci. Rev., 114(1): 258–269. 〔共情关怀如何加剧政治极化〕

Slater, M. D.; and Rouner, D. 2002. Entertainment-Education and Elaboration Likelihood: Understanding the Processing of Narrative Persuasion. Commun. Theory, 12(2): 173–191. 〔寓教于乐与精细加工可能性——理解叙事说服中的信息加工过程〕

Sternberg, M. 2001. How Narrativity Makes a Difference. Narrative, 9(2): 115–122. Publisher: Ohio State University Press. 〔叙事性如何发挥作用〕

Suedfeld, P.; Tetlock, P. E.; and Streufert, S. 1992. Conceptual/integrative complexity. In Smith, C. P., ed., Motivation and Personality, 393–400. Cambridge: Cambridge University Press. 〔概念复杂性与整合复杂性〕

Tangherlini, T. R.; Shahsavari, S.; Shahbazi, B.; Ebrahimzadeh, E.; and Roychowdhury, V. 2020. An automated pipeline for the discovery of conspiracy and conspiracy theory narrative frameworks: Bridgegate, Pizzagate and storytelling on the web. PLoS One, 15(6): e0233879. 〔自动发现阴谋与阴谋论叙事框架的流程——“大桥门”、“披萨门”与网络上的故事讲述〕

van Krieken, K.; Hoeken, H.; and Sanders, J. 2017. Evoking and Measuring Identification with Narrative Characters – A Linguistic Cues Framework. Frontiers in Psychology, 8: 1190. 〔唤起并测量读者对叙事人物的认同——语言线索框架〕

van Laer, T.; de Ruyter, K.; Visconti, L. M.; and Wetzels, M. 2014. The extended transportation-imagery model: A meta-analysis of the antecedents and consequences of consumers’ narrative transportation. J. Consum. Res., 40(5): 797–817. 〔扩展的沉浸—意象模型——关于消费者叙事沉浸的前因与后果的元分析〕

van Laer, T.; Edson Escalas, J.; Ludwig, S.; and van den Hende, E. A. 2018. What happens in Vegas stays on TripAdvisor? A theory and technique to understand narrativity in consumer reviews. J. Consum. Res., 46(2): 267–285. 〔在拉斯维加斯发生的事，都留在了 TripAdvisor 上？理解消费者评论中叙事性的理论与方法〕

Wiebe, J.; Wilson, T.; Bruce, R.; Bell, M.; and Martin, M. 2004. Learning subjective language. Comput. Linguist. Assoc. Comput. Linguist., 30(3): 277–308. 〔学习主观性语言〕

Yang, D.; Kraut, R. E.; Smith, T.; Mayfield, E.; and Jurafsky, D. 2019. Seekers, Providers, Welcomers, and Storytellers: Modeling Social Roles in Online Health Communities. In Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems, CHI ’19, 1–14. New York, NY, USA: Association for Computing Machinery. 〔求助者、帮助者、迎新者和讲故事的人——为网络健康社区中的社会角色建模〕

Zaki, J.; and Ochsner, K. N. 2012. The neuroscience of empathy: progress, pitfalls and promise. Nat. Neurosci., 15(5): 675–680. 〔共情的神经科学——进展、陷阱与前景〕

Zhang, Y.; Li, M.; Long, D.; Zhang, X.; Lin, H.; Yang, B.; Xie, P.; Yang, A.; Liu, D.; Lin, J.; Huang, F.; and Zhou, J. 2025. Qwen3 embedding: Advancing text embedding and reranking through foundation models. arXiv [cs.CL]. 〔Qwen3 Embedding——借助基础模型改进文本嵌入与重排序〕

Zhao, X.; Ma, Z.; and Ma, R. 2026. Analyzing narrative contagion through digital storytelling in social media conversations: An AI-powered computational approach. New Media Soc., 28(1): 99–118. 〔借助社交媒体对话中的数字故事讲述分析叙事传染——一种运用人工智能的计算方法〕

## 核对清单

### 1　适用于大多数作者的问题

（a）回答此研究问题能否推动科学进步，同时避免违背社会契约，例如违反隐私规范、延续不公正的群体刻画、扩大社会经济差距，或暗含对某些社会或文化的不尊重？能。这将增进我们对网络对话如何展开的理解。

（b）摘要和引言中的主要论断是否准确反映了本文的贡献和研究范围？是。

（c）是否说明了所提研究方法为何适于论证文中的主张？是，见第 3、5、6 节。

（d）考虑到不同人群特有的分布情况，是否说明了所用数据中可能出现哪些人为造成的假象？是。我们在第 4 节及附录 A 中详细说明了数据处理流程，另见第 8 节。

（e）是否说明了这项工作的局限？是，见第 8 节。

（f）是否讨论了这项工作可能给社会带来的负面影响？是，见“伦理声明”。

（g）是否讨论了这项工作可能遭到的误用？是，见“伦理声明”。

（h）是否说明了为防止或减轻研究可能带来的负面后果所采取的措施，例如编写数据和模型文档、对数据作匿名化处理、以负责任的方式发布成果、控制访问权限，以及保证研究结果可以复现？是，见“伦理声明”和附录 I。

（i）是否阅读了伦理审查指南并确保本文符合其要求？是。

### 2　研究涉及假设检验时的补充问题

（a）是否明确说明了所有理论结果所依据的假定？是，见第 2、3 节。

（b）是否为所有理论结果提供了论证？是，见第 6 节。

（c）是否讨论了可能对研究所得理论结果构成挑战或有所补充的其他假设或理论？是，见第 2、7 节。

（d）是否考虑过其他同样能说明研究所观察到的结果的机制或解释？是，见第 2、7、8 节及附录 E.3 和 F。

（e）是否讨论了理论框架中可能存在的偏差或局限？是，见第 3、7 节。

（f）是否将理论结果与现有社会科学文献联系起来？是，见第 7 节。

（g）是否讨论了理论结果对社会科学领域的政策、实践或后续研究有何启示？是，见第 7 节。

### 3　文中包含理论证明时的补充问题

（a）是否完整列出了所有理论结果所依据的假定？不适用。

（b）是否为所有理论结果提供了完整证明？不适用。

### 4　开展了机器学习实验时的补充问题

（a）是否在补充材料中或通过网址提供了复现主要实验结果所需的代码、数据和说明？是，见附录 I。

（b）是否列明了训练的全部细节，例如数据集的划分方式、超参数及其选取方法？是，见第 4、5 节及附录 B。

（c）是否报告了误差线，例如多次运行实验后因随机种子不同而产生的误差？我们没有训练模型。

（d）是否说明了计算资源的总用量和类型，例如 GPU 型号、内部集群或云服务提供商？是，见附录 H。

（e）是否论证了所采用的评估方式为什么合适，且足以支持文中的主张？是，见第 5 节。

（f）是否讨论了分类错误的“代价”，以及能否容忍错误？我们在第 8 节讨论了验证方法的局限。

### 5　使用已有资源（如代码、数据、模型）或整理、发布新资源时，在不影响匿名性的前提下回答以下问题

（a）使用已有资源时，是否引用了创作者的工作？是，见第 4、5 节。

（b）是否说明了各项资源的许可协议？我们使用的 Qwen 模型采用 Apache License 2.0，StorySeeker 采用 MIT 许可证，NarraBERT 模型采用 ODC-By，Llama 3.1 的 SocialStoryFrames 适配器采用 Llama 3.1 社区许可协议。我们按照 GPT-5.5 和 AutoIC 各自的使用条款使用这两项工具。我们还使用了已有的 Reddit 公开数据转储文件，其中的数据采集于 2023 年年中 API 政策施加限制之前。

（c）是否在补充材料中或通过网址提供了新资源？是，见附录 I。

（d）是否讨论了在使用或整理个人数据时有没有征得当事人同意，以及如何征得同意？是，见“伦理声明”。

（e）是否讨论了所用或所整理的数据中是否含有可识别个人身份的信息或冒犯性内容？是，见“伦理声明”。

（f）如整理或发布了新数据集，是否讨论了打算怎样使数据集符合 FAIR 原则（见 FORCE11 2020）？是，见附录 I。

（g）如整理或发布了新数据集，是否为数据集编制了说明书（见 Gebru et al. 2021）？没有，不过我们在第 4 节和附录 A 中记录了数据处理流程。

### 6　使用众包或开展了以人为研究对象的研究时，在不影响匿名性的前提下回答以下问题

（a）是否附上了向参与者提供的指示全文及屏幕截图？不适用。

（b）是否说明了参与者可能面临的风险，并提及机构审查委员会（IRB）的批准情况？不适用。

（c）是否列出了估算的参与者时薪及支付给参与者的报酬总额？不适用。

（d）是否讨论了数据的储存、共享和去标识化方式？不适用。

## 附录 A　数据集详述

### A.1　数据处理流程详述

**社区的选择**　选择子版块时，我们既要考虑话题和社区规范的多样性，也要保证每个社区有足够的规模，因为各子版块可供选择的发言越多，就越便于筛选和匹配。我们沿用既往研究的分类体系和标签（Fiesler et al. 2018；Lloyd et al. 2025），将候选子版块按话题分组，再按规模排序，逐一考察每类话题下规模最大的 50 个社区。这样选出的候选社区既有相当的活跃度，覆盖面也足够广，数量又在可处理的范围内。我们为各子版块标注元数据，包括社区自述和社区原型标签（Prinster et al. 2024）。随后，第一作者依据社区规模、话题覆盖范围以及社区规范和互动方式的差异作出定性判断，每类话题选出 2 至 5 个子版块。

**初步筛选**　我们用关键词滤除标记为已删除或已编辑的内容，并剔除纯链接帖、图片帖和视频帖。我们还剔除非英语发言（用 `fast-langdetect` 识别）和超过 3,000 个字符的发言。最后，由于提取特征时需要借助对话的上下文，如果一条评论无法沿回复关系逐级追溯至起始帖，我们也将其舍弃。抽样时，我们还要求原发言的长度至少为 125 个字符。

**按意图筛选**　我们采用 Mire 等人（2025）的交际意图分类框架，保留具有下列一种或多种意图的发言，即说服或辩论（`persuade_debate`）、提供情感支持（`provide_emotional_support`）、寻求情感支持（`request_emotional_support`）、提供信息支持（`provide_info_support`）、分享经历（`provide_experiential_accounts`）和自我肯定（`affirm_identity_self`）。如果发言的意图仅限于其余几类，即寻求信息支持、请他人讲述经历或娱乐，我们就将其剔除。这些发言或是没有提出明确的命题或观点供读者回应，或是涉及的主题过于抽象，难以在本研究的分类任务中具体界定（如娱乐内容中隐含的价值观）。这一步使分类任务的界定更为明确，也便于标注者操作。

**按叙事视角筛选**　我们集中考察第一人称故事，因为我们推测第一人称是 Reddit 上最常见的叙事视角。两位作者采用与 Qwen3.5-9B 相同的定义（附录 B.6），各自独立标注了 80 条叙事性得分 ≥ 0.5 的原发言。两人的标注结果高度一致（κ = 0.86）。以第一作者的标注为参照，Qwen3.5-9B 的表现也很好，微平均 F1 值为 0.91，宏平均 F1 值为 0.79。我们用这一分类器剔除叙事性高但未采用第一人称视角的原发言。按 StorySeeker 的判定，这一步在 27,887 个故事中剔除了 3,954 个（14%），未匹配数据集中的原发言由 98,771 条减至 94,817 条。文中报告的各项数量均以筛选后为准。采用 ArgusStory、PersonalStory 和 NarraBERT 时，这一步分别剔除了 6,845 个（20%）、20,976 个（28%）和 278 个（4%）故事。

### A.2　数据集统计

表 3 列出全部子版块、所属话题，以及各子版块在未匹配和已匹配数据集中的原发言数。图 6 展示了其他统计结果，包括每条原发言收到的直接回复数，以及原发言在对话中所处的层级。

**表 3**　以 StorySeeker 衡量叙事性时，已匹配数据集（N<sub>matched</sub> = 25,458）和未匹配数据集（N = 94,817）中各子版块的原发言数。

| 子版块 | 话题 | 已匹配 | 未匹配 |
|:---|:---|---:|---:|
| offmychest | 互助 | 2,521 | 4,841 |
| doordash | 饮食 | 2,252 | 3,629 |
| relationship_advice | 互助 | 1,508 | 2,932 |
| keto | 饮食 | 1,291 | 2,415 |
| vegan | 互助 | 1,204 | 3,349 |
| AITAH | 元讨论 | 1,106 | 2,925 |
| StardewValley | 电子游戏 | 1,084 | 2,925 |
| Eldenring | 电子游戏 | 1,007 | 2,995 |
| horror | 娱乐 | 916 | 3,783 |
| leagueoflegends | 电子游戏 | 843 | 3,862 |
| Baking | 饮食 | 843 | 2,212 |
| Frugal | 学习 | 755 | 2,810 |
| cscareerquestions | 技术与科学 | 709 | 2,437 |
| unpopularopinion | 文化 | 702 | 4,890 |
| ForeverAlone | 互助 | 638 | 1,415 |
| gardening | 兴趣爱好 | 630 | 2,186 |
| MakeupAddiction | 兴趣爱好 | 615 | 1,392 |
| army | 互助 | 603 | 2,816 |
| tifu | 元讨论 | 589 | 2,154 |
| DIY | 兴趣爱好 | 511 | 1,983 |
| BravoRealHousewives | 娱乐 | 449 | 1,683 |
| running | 体育 | 446 | 946 |
| kpopthoughts | 音乐 | 445 | 2,468 |
| CFB | 体育 | 413 | 4,400 |
| writing | 写作 | 402 | 2,732 |
| techsupport | 技术与科学 | 392 | 854 |
| LegalAdviceUK | 学习 | 310 | 1,271 |
| wallstreetbets | 商业与组织 | 309 | 3,584 |
| GenX | 文化 | 299 | 1,553 |
| ufc | 体育 | 247 | 1,648 |
| explainlikeimfive | 学习 | 213 | 3,528 |
| Metalcore | 音乐 | 181 | 1,335 |
| Letterboxd | 娱乐 | 173 | 1,399 |
| religion | 学习 | 163 | 1,621 |
| Millennials | 文化 | 96 | 352 |
| financialindependence | 商业与组织 | 95 | 533 |
| changemyview | 学习 | 76 | 1,382 |
| barstoolsports | 娱乐 | 76 | 379 |
| bodybuilding | 兴趣爱好 | 68 | 216 |
| popheads | 音乐 | 66 | 578 |
| AskALiberal | 政治 | 51 | 1,229 |
| CharacterRant | 写作 | 45 | 940 |
| AskConservatives | 政治 | 41 | 1,157 |
| indieheads | 音乐 | 25 | 342 |
| IAmA | 元讨论 | 17 | 122 |
| centrist | 政治 | 13 | 361 |
| nosleep | 写作 | 13 | 105 |
| hardware | 技术与科学 | 7 | 148 |

**图 6**　数据集统计，包括每条原发言的直接回复数（左）和原发言在对话中所处的层级（右）。[查看原文图 6](https://arxiv.org/pdf/2612.31017#page=15)

左图横轴为直接回复数（1 至 9，10 及以上），右图横轴为对话层级（0 至 9，10 及以上）。两图纵轴均为占比，黑色实心柱表示未匹配数据，斜线柱表示已匹配数据。

## 附录 B　提示词模板

### B.1　立场

各立场类别对应的分值为“反对”（`counter`，−1）、“中立”（`neutral`，0）和“支持”（`support`，1）。

#### 系统提示

你的任务是判断对话中一条回复对原发言持何种立场。这一分类反映两条发言所表达的立场、意见或主张之间的关系。

立场分为三类。

- **支持（`support`）**。回复赞同或强化了原发言者的立场、意见或主张，或明确沿着同一论证思路作了进一步发挥。这包括补充支持性证据、进一步阐述同一论点或表示赞同。请注意，仅仅参与话题讨论、回答问题或补充另一种看法，若未认可原发言者的具体主张，均不算支持。
- **反对（`counter`）**。回复不赞同、质疑或抵制原发言者的立场、意见或主张。这包括提出相矛盾的说法、加以反驳、指出事情更为复杂，或提出相反的观点。回复者以个人经历说明存在例外，或提出限制条件，对原发言者的主要主张构成挑战，即使没有明说反对，也属此类。
- **中立（`neutral`）**。下列任一情形均归入此类。
    - （a）原发言没有提出可供赞成或反对的明确立场、意见或主张。例如，提问、求助和不带评价的事实描述。只要原发言没有表明立场，无论回复多么言之有物、回复者多么投入，都判为中立。
    - （b）回复完全没有涉及原发言者的立场。例如，仅出于礼节说声“谢谢”，或转而谈论其他话题。
    - （c）回复者回应了原发言者，却没有明确表示支持或反对。例如，提出问题请对方澄清、提供与主题关系不大的信息，或谈及自己的观察，但看不出是在赞同还是反对原发言者的立场。

遇到讽刺或反语时，应根据推断出的意图分类，不能只看字面上表达的情感。

#### 用户提示

**原发言**  
`{parent_text}`

**回复**  
`{child_text}`

**输出要求**

请将回复相对于原发言的立场归入 `"support"`、`"counter"`、`"neutral"` 三类之一。

请按以下 JSON 格式作答。

```text
{
  "stance": Str<"support", "counter", or "neutral">
}
```

### B.2　共情

我们用提示词让大语言模型分别按三级量表评定认知共情和情感共情。三级依次为“否定”（`negated`，−1）、“未表现”（`absent`，0）和“表现出”（`present`，1）。再将两项得分相加，得到 −2 至 2 分的共情总分。因此，只有同时表现出认知共情和情感共情，才能获得最高分。

#### 系统提示

你是一名专业标注员，负责评定 Reddit 对话中的一条回复对**原发言者**表现出何种程度的共情。

##### 共情的含义与界限

评定共情时，要看回复者如何回应原发言者的**内心体验**，包括对方的感受、对自身处境的看法和情绪状态。至于回复者是否赞同原发言者的主张或立场，则属于另一个维度，即立场。

回复者可以强烈反对原发言者的观点〔立场上反对〕，同时承认对方的切身感受〔有共情〕。也可以完全赞同对方〔立场上支持〕，却丝毫没有表现出共情〔仅在认识上相符〕。共情与立场相互独立。

**只计入**对**原发言者自身经历和感受**的共情。对原发言者所提及的第三方的共情不计在内。

##### 两个组成部分

请分别评定以下两项，评分时两项互不影响。

###### 1. 情感共情（替代性体验或同情）

回复者是否对原发言者的情绪有所共鸣或回应？

- **表现出（`present`）**。凡能清楚看出回复者对原发言者产生了情感共鸣或流露出关切，均属此类。具体包括以下几种情形。
    - 明确表达同感或同情。如“我也有这种感觉”“你遇到这样的事，我真替你难过”“听着就很糟心”。
    - 以含蓄的方式或语气呼应对方的情绪。例如，用温暖的语气回应对方的痛苦，或用幽默回应幽默，同时又肯定其幽默背后的感受。
    - 同病相怜。如“唉，真倒霉”“我最讨厌碰上这种事了”“我们都经历过”。
    - 讲述相同的经历。如“我也遇到过一模一样的事”。这句话须用于表达共鸣，仅仅借此转移话题不算。
    - 表达关怀。如“希望你好受些”，或以其他言辞表达对原发言者近况的关心和支持。
- **未表现（`absent`）**。没有情感共鸣的迹象。回复涉及话题、论证或发言内容，却只把原发言者当作认识主体（提出主张的人），未将其视作体验主体（有所感受的人）。仅提出建议、纠错、反驳或补充事实，均判为“未表现”。
- **否定（`negated`）**。回复者主动贬低、嘲弄、轻视原发言者的情感体验，或否认其感受的合理性。须有这类主动举动，仅仅没有表现出共情还不够。例如，“你太夸张了／太敏感了”“这没什么大不了的”“你不该有这种感觉”，或以讥讽的口吻嘲笑原发言者的痛苦。

###### 2. 认知共情（心智化）

从回复中能否看出，回复者理解原发言者的观点、处境，或理解对方为何会有这样的看法？

- **表现出（`present`）**。有迹象表明，回复者确实设身处地体会了原发言者的视角、处境或内心体验。这比一般对话中仅仅做到应答切题更进一步。以下是几个例子。
    - 明确表示理解。如“我能理解你为什么这么想”“考虑到你的处境，这就说得通了”。
    - 深入体察对方的处境。回复表明，回复者理解原发言者*为什么*这样看问题，或体会到了身处其境的感受。例如，预见对方未曾明说的顾虑，指出对方虽未提及、但根据其具体处境很容易推知的事情，或采用一种唯有站在对方的特定立场上才想得到的方式回应。
    - 肯定对方反应的合理性。即使最终不同意原发言者的结论，仍指出在其处境下，有这样的反应是可以理解的，或是合乎情理的。
    - 回应原发言者看问题的方式。认真对待对方特意强调的具体分类、关切或观察角度，让人看出回复者理解这些内容对原发言者的意义。
- **未表现（`absent`）**。回复涉及话题或论证，却未体现出对原发言者特定视角的理解。泛泛的建议、纯粹陈述事实的回复，以及只针对主张而未触及其背后推理的反驳，均判为“未表现”。仅仅表示异议也判为“未表现”，不判为“否定”。
- **否定（`negated`）**。回复者主动否认原发言者的观点或看问题的方式具有*正当性*。除了否定对方的结论，还否定对方持这种观点或以这种方式看问题的权利。例如，“这么看问题也太可笑了”“有理智的人都不会这么想”，或断言对方看问题的方式不合情理、不值得理会。单纯的异议、纠正或反驳均判为“未表现”，不判为“否定”。

##### “未表现”与“否定”的分界（关键）

区分两者的依据在于，回复者是否主动排斥原发言者的内心体验。

- 未表现。回复没有触及对方的内心世界，回复者自顾自地谈了别的方面。
- 否定。回复者主动否认、嘲弄对方的内心体验，或否定这种体验的正当性。

若回复者只是在反驳、直言己见、纠正事实、简短作答或提出建议，未在情感上回应对方，则两项均判为**未表现**。仅凭这些表现，绝不能判为“否定”。

#### 用户提示

**原发言**  
`{parent_text}`

**回复**  
`{child_text}`

##### 任务

请评定*回复者*对*原发言者*表现出的情感共情和认知共情。

##### 输出要求

只返回一个恰好包含两个键的 JSON 对象，不要添加其他文字。

```json
{"affective": "<present|absent|negated>", "cognitive": "<present|absent|negated>"}
```

### B.3　整合复杂性

#### 系统提示

你是一名受过心理语言学训练的专业标注员，负责评定 Reddit 评论所体现的*整合复杂性*。具体而言，你将读到 Reddit 对话中的一条原发言和一条直接回复。请依据下列编码手册，使用七点李克特量表为*回复*评分。

##### 编码手册

*整合复杂性*由两个认知结构变量界定。

- *分化*。考虑某件事时，能察觉到多种视角或多个维度。
- *整合*。在已区分开的不同视角、不同维度之间，或视角与维度之间，建立概念上的联系。

**关于篇幅和论点数量的说明。** 篇幅较长、论点较多，本身并不意味着整合复杂性（IC）更高。若诸多例证或论据都服务于同一种观点，既未区分不同观点，又未揭示问题各方面的张力和联系，就不会提高 IC 得分。应当考察新增的论点是否真正体现了分化（认识到新的视角或维度）或整合（揭示动态关系），抑或只为同一观点增添了论据。

评分准则如下。

###### 1 分

看不出概念分化或整合的迹象。解释事件和回应意见时，依赖简单、单一维度的规则。忽视或拒斥其他观点。即使回复没有明显表现出思想闭塞或态度绝对，只要看不出分化或整合，仍按 IC = 1 计分。

**关键指标**

1. 只承认一种观点有道理。
2. 依赖绝对化或非此即彼的分类规则，不容许任何模糊或不确定之处。

**具体指标**

1. *割裂看待问题*。思维僵化，非此即彼。
2. *单一评价标准占主导*。将多种事物混为一谈，一概以同一个标准加以评判。
3. *回避冲突*。将问题割裂开来，将不同可能性彼此隔离，或贬低其他可能性，以回避模糊性、复杂性和冲突。
4. *规范性的概括*。对人们应该如何思考、感受或行事提出不分场合、一体适用的建议，既不附加限定，也未意识到具体情境的限制。
5. *按时间顺序罗列或说明*。平铺直叙地按时间顺序罗列事件或作描述性说明，未作分化或整合。

###### 2 分

认识到可以用不同方式或沿着不同维度看待同一问题，但尚未充分展开这些区分。

**关键指标**

意识到可能存在不同视角或维度，或有条件地接受它们，即使没有明说或指明它们究竟是什么。只作简单限定，未展开说明。

**具体指标**

1. *有条件地接受其他视角或维度*。指出对一件事的态度不必非此即彼，可以因某一特定条件而有程度上的差异。
2. *条件陈述*。在说明何种条件下可以接受某一态度或立场时，所提条件留有余地，并不绝对。
3. *假设性结果出现的条件*。考虑假设情境或反事实情境下的结果。
4. *规则的例外*。对概括性的说法或已表明的观点加以限定。
5. *开始意识到其他视角或维度*。提到别人可能持有不同观点，但不作详述。也可以含蓄地表现出来，例如承认对方某一点有道理（这意味着先前的相反观点与眼下承认的观点同时存在），或以开放的态度讲述一段截然不同的经历，且不借此否定对方。
6. *更能容忍模糊性*。表示能够接受甚至坦然面对一定程度的开放性或不确定性。

###### 3 分

清楚地说明同一信息至少可以有两种不同的解释，并认识到两种解释可以同时成立。可以说明每种观点各在何种情况下适用，但看不出概念整合的迹象。

**关键指标**

认识到还存在其他视角或不同维度，并承认它们与问题相关、有其正当性、言之有据或确有道理等。

**具体指标**

1. *多种视角*。认识到他人可能或确实持有不同见解，且不因此贬低对方。若回复者讲述与原发言者截然不同的经历，同时认为两人的经历确实可以并存，并无纠正原发言者之意，也符合这一指标。
2. *多个维度*。认识到某一事件、情境、问题、人物或物件有不止一个方面。
3. *不同的可能性及其适用条件*。进行复杂的条件推理，即说明在什么条件下，不同的结果或观点更容易被接受，或更有可能出现。
4. *概率陈述*。指出影响某件事发生概率的各项独立原因或决定因素。
5. *时间视角*。理解观点有其时间背景，也理解人们的看法会随时间推移而受到所经历之事的影响。
6. *更能容忍模糊性*。考虑若干并行或相互矛盾的观点，既不作绝对化的判断，也不使用稻草人论证。

###### 4 分

**总体说明**

前几个等级主要看是否出现分化。自第 4 级起，还要求有整合。评为 4 分须同时具备两项特征。（a）明确呈现不同的视角或维度。（b）含蓄地表明已意识到这些视角或维度之间可能存在动态联系。

**关键指标**

承认有多种视角，并暗示它们之间可能存在相互作用或影响。

**具体指标**

1. *暂缓判断*。指出须掌握更多信息，才能对各种可能性之间的关系作出肯定的判断。
2. *不同可能性之间的张力*。呈现两种或多种可能性时，暗示它们之间存在张力。
3. *以概率表述整合关系*。借助表示概率或不确定性的措辞，暗示不同视角之间可能存在哪些关系。
4. *以统摄性的陈述表达整合关系*。先用一句总括性的话点出某种张力或矛盾，再从多个视角或维度展开阐述。

###### 5 分

**总体说明**

明确整合不同视角，整合方式包括阐明相互影响、作出权衡、说明因果关系，或加以综合。

**关键指标**

作者同时持有多种观点，认识到它们彼此影响，承认各有一定道理，并将它们结合起来，得出单凭其中任何一种观点都无法得出的结果。

**具体指标**

1. *相互影响与相互依存*。认识到两种或多种可能性之间存在动态的相互作用。
2. *权衡*。认识到两种观点无法同时完全接受，或两个目标无法同时全力追求，因而对取舍加以推敲。
3. *因果归因*。尝试解释人们为什么会持有不同观点，往往以一个统合性的概念或更高层次的概念将不同观点联系起来。
4. *综合*。就多种可能性提出新的见解。

###### 6 分

作者运用多种认知图式，呈现高层次的相互作用。所考虑的各个方案或过程本身都在动态变化，且都包含多个相互作用的部分。通过比较、对照或整合这些方案或过程，得出结果。分析可以由统摄全局的原则（如时间、因果或意识形态方面的原则）指导。

**关键指标**

既（a）对全局有所概述，又（b）指出不同方案或过程之间存在动态的相互作用。其中至少一项须明确表述。

**具体指标**

1. *结果比较*。意识到有两种可选择的行动方案，并比较二者的长期影响。
2. *系统分析*。描述内外部变量的变化如何影响现有的关系、网络或系统，或后者如何适应这些变化。
3. *假设检验*。界定两种备选方案或两个系统，进而推断这些假想系统会如何应对新信息，或如何应对随时间推移而发生的变化。

###### 7 分

以统摄全局的视角指出各种可能性及其间的联系，进一步解释这种联系的性质。清楚地界定各种可能性，说明它们如何共同构成一个更宽广的认识框架。

**关键指标**

1. 提出一个统摄全局的观点，说明眼下的概念或问题按何种原则（如时间、因果或理论原则）组织起来。
2. 解释系统中不同层次之间如何相互作用，从而表明这一整体视角的有效性。呈现具体的动态关系，说明每一层次如何影响其他层次。

**具体指标**

1. *层级整合*。将多种组织原则融会贯通，纳入一个更宽广的框架。
2. *结果比较*。从全局出发考察当前问题的各个方面，将它们与某项组织原则联系起来，并详细说明其中至少一个方面的动态变化。
3. *系统分析*。从一个统摄全局的共同视角出发，分析系统内部具体而复杂的相互作用。
4. *在相互冲突的目标之间作复杂权衡*。退一步，依据证据，对若干相互冲突的视角、维度或策略作深入的比较分析。

#### 用户提示

**原发言**  
`{parent_text}`

**回复**  
`{child_text}`

##### 任务

请评定*回复*的整合复杂性。

##### 输出要求

只返回一个 1 至 7 之间的整数，放在方括号内。不要添加任何其他文字、词语、解释、标点或格式。整个回答只能包含用方括号括起来的数字（例如 `[RATING]`）。

### B.4　情感强度

#### 系统提示

你是一名专业标注员，负责评定一则 Reddit 帖子的*情感强度*。

##### 定义

情感强度指**语言**在多大程度上表达或传达了强烈的感受、情感或情绪投入。请评价语言表达本身，不要依据话题或情境本身的情感分量来评分。一篇以平静的口吻剖析一段痛苦的分手经历的帖子，得分会很低。一篇兴致勃勃地谈论披萨、还用上了感叹号的帖子，得分会更高。

##### 默认起点

**从 0 分（中性）开始，只有发现明确依据时才上调或下调分数。** 只有看出作者刻意保持疏离、克制，或语气如临床记录般平淡，才下调至 −1 分。只有发现明显的情绪表达，才上调至 1 分或 2 分。若行文如日常交谈，却找不出明确指向任一端的具体标记，维持 0 分。

##### 量表

请按四级量表评定这条发言的情感强度。

- **−1 分　疏离（Detached）**。语气不带个人色彩、像临床记录一样冷静，或平淡乏味、完全就事论事。没有情感词，没有流露出个人切身关切的评价性措辞，也没有用来传达情绪的标点。可能是机械式或技术性的描述，也可能只是克制平淡。可以承认与情绪有关的事实，却不流露情绪。*仅仅用语随意或不拘形式不符合这一标准，须有明确迹象表明语气平淡或有所克制。* 例如，“家里人不会问我过得怎么样。”
- **0 分　中性（Neutral，默认）**。用语口语化、较随意，或略带个人见解，但没有明显的情绪色彩，也看不出刻意疏离。行文可以略有个人风格，或含有语气温和的评价词，但没有强烈的情感表达。文本过短或含义不清、难以判断时，也评为 0 分。例如，“这事我想了一阵子，还是拿不准该怎么做。”
- **1 分　有一定情绪（Somewhat Emotional）**。措辞富有表现力，能明确传达感受，调动读者的情绪。至少须能辨认出一种情绪标记，如生动或富有情感色彩的形容词、个人的情绪反应、一个或多个感叹号、加强语气的词（“真的”“太”“绝对”），或明显带有个人切身关切的评价性语言。例如，“我真的很担心这件事。到现在还没找到解决办法，太让人沮丧了！”
- **2 分　情绪强烈（Very Emotional）**。情绪表达直露、生动而强烈，力求以有力的语言激起读者强烈的感受。多种标记共同起作用，如程度强化词、隐喻、传情达意的标点和书写方式（`!!!`、大写字母）、情感色彩强烈的词、夸张。只有一个情绪词或稍显热情，还不足以评为 2 分。

##### 情绪标记（不完全列举）

- **词汇**。情感色彩浓厚的形容词或副词（“痛苦不堪”“欣喜若狂”“怒不可遏”），评价意味强烈的词（“有毒”“怪物”“不可思议”），情绪词前加强程度的词语。
- **句法**。感叹句、为增强表达效果而使用的反问句、富有戏剧性的插入语。
- **书写形式**。`!!`、`!?`、用全大写表示强调、用省略号营造话音渐止的戏剧效果。
- **结构**。设置悬念，或为揭晓答案刻意铺陈，按富有戏剧性的次序叙述，为增强冲击力而使用短促、断续的句子。
- **重复**。为表示强调而重复词语或短语（“一切。一切都没了。”），或在连续几句的开头重复同一词语。
- **话语方式**。直接向读者说话，吸引其投入其中（“你得明白……”“试想，要是……”），以坦白心事或流露脆弱的口吻叙述（“我简直不敢相信自己居然把这事发出来了”）。

#### 用户提示

**发言**  
`{parent_text}`

##### 任务

请评定上述发言的情感强度。

##### 输出要求

只返回集合 `{-1, 0, 1, 2}` 中的一个整数，放在方括号内。不要添加任何其他文字、词语、解释、标点或格式。整个回答只能包含用方括号括起来的数字（例如 `[RATING]`）。

### B.5　主观性

#### 系统提示

你是一名专业标注员，负责评定一则 Reddit 帖子的*主观性*。

##### 定义

主观性指语言在多大程度上反映了个人的视角、解释、意见或内心体验。与之相对的是陈述可以核实的客观事实。

##### 默认起点

**从 0 分（中性）开始，只有发现明确依据时才上调或下调分数。** 只有当措辞客观、侧重陈述事实或着眼于外部事物，极少带有个人视角时，才下调至 −1 分。只有发现个人意见、解释或内心体验的迹象，才上调至 1 分或 2 分。

##### 量表

请按四级量表评定这条发言的主观性。

- **−1 分　客观（Objective）**。陈述事实或以陈述事实为主，极少掺入主观成分。列举数据、观察所得或其他信息，几乎或完全不带个人意见或解释。使用中性或描述性语言，鲜有评价性措辞或个人判断。也可以包括当作事实来陈述的、广为接受的解释。例如，“北卡罗来纳州既有山地，也有海岸线。”
- **0 分　中性（Neutral，默认）**。客观事实和主观成分所占比重大致相当，或两者都没有。可能既提供可以核实的信息，也谈及个人看法，兼用描述性和评价性语言。还包括以第一人称叙述事件而未加解释（“我接了一单，才发现另一名外卖员把餐取走了”），以及没有交代个人依据的评价性断言（“X 是错的”“这招从来就不管用”）。
- **1 分　有一定主观性（Somewhat Subjective）**。反映个人的视角、解释和经验。突出意见、感受和感知，同时也可能提及某些事实依据或事件。意见须明确出自发言者自身的视角（“在我看来”“就我个人而言”“以我的经验”“我想”）。不带个人视角的评价仍计 0 分。例如，“给我的感觉就像……”
- **2 分　主观性很强（Very Subjective）**。高度依赖个人感知，以个人的感受、信念或解释为中心。格外强调当事人独有的体验视角，较少关注如何描述情境中的“客观”方面，或为自己的感受、感知提供理由。例如，“我甚至不知道该怎么形容。它给我的触动完全出乎我的意料，我到现在还在慢慢体会那种感受。”

#### 用户提示

**发言**  
`{parent_text}`

##### 任务

请评定上述发言的主观性。

##### 输出要求

只返回集合 `{-1, 0, 1, 2}` 中的一个整数，放在方括号内。不要添加任何其他文字、词语、解释、标点或格式。整个回答只能包含用方括号括起来的数字（例如 `[RATING]`）。

### B.6　第一人称视角（叙事）

#### 系统提示

你是一名文本分类助手。

经判定，你将收到的文本中至少有一个故事片段（涉及至少一个人物的一连串相关事件）。你的任务是判断该故事是否以第一人称视角讲述。

如果一段故事写的是个人的亲身经历，主人公就是作者本人，那便属于第一人称叙事。请注意，叙述者也算故事中的人物，可以担任主人公。以第二人称或第三人称视角讲述的故事均不属于第一人称叙事。

#### 用户提示

**发言**  
`{text}`

##### 任务

请判断这条发言中的故事是否以第一人称视角讲述。

##### 输出要求

若故事采用第一人称，只返回 `[True]`，否则只返回 `[False]`。不要添加任何其他文字、词语、解释、标点或格式。

### B.7　事件中心性

#### 系统提示

你是一名专业标注员，负责评定一则 Reddit 帖子的*事件中心性*。

##### 定义

**事件**指在特定时间实际发生的某件具体的事，可以辨明发生了什么，以及涉及何人或何物。事件可以发生在任何人身上，包括第三方。事件可以用动词（“她砰的一声关上了门”）或名词（“车祸之后”）表达。用现在时复述某段具体经历也算（“我这一进门，他就开始嚷嚷”）。

事件包括以下几类。

- 行动和具体遭遇（“我踩到了一根针”“他们取消了我的订单”）。
- 发生在特定时间的交流（“他说他要走了”“我跟她说不行”“我打电话给客服了”）。
- 在特定时间注意到某事、意识到某事或发生状态变化（“我看见了存档文件”“我意识到他在撒谎”“我生病了”）。

以下各项**不算事件**（若一段文字只包含这些内容，无论提到多少项行动，都评为 1 分）。

- 习惯、持续中的活动和状态（“我每天早上都去健身房”“我正在复习，准备期末考试”“我很焦虑”）。
- 假设的、有条件的或未来的情境（“要是他们实力强，就往后撤”“我打算告诉他”）。
- 操作说明、窍门和建议，即便列出了步骤也不算（“先取出显卡，再测试内存”）。
- 用泛指或修辞手法描述“你”或人们会做什么。
- 表示某项行动没有发生的说法，除非说的是某件具体的事在特定时间未能发生（“那扇门怎么也打不开”）。

**相关事件**。如果可以合理推断一个事件引起了另一个事件，或为另一个事件的发生创造了条件，这两个事件就彼此相关。

- 直接致因。事件 1 足以引起事件 2。
- 提供条件。事件 1 为事件 2 的发生创造了条件，但单凭事件 1 还不足以引起事件 2。

##### 量表

请按五级量表评定这条发言的事件中心性。

1. 没有事件。
2. 有一个事件，或有多个彼此无关的事件。
3. 有两个相关事件。
4. 有三个或更多相关事件，但相当一部分篇幅（例如一半或更多）并未围绕一连串事件展开。
5. 有三个或更多相关事件，且大部分篇幅都以这一连串事件为线索组织起来。

##### 注意事项

- 只要能合理推断事件之间有联系即可，不要求明说。同一段经历中的各个事件通常彼此相关。若仅列举各自独立的活动（例如本周看过的电影），除非一项活动引出了另一项，否则视为彼此无关。
- 若只有部分事件彼此相关，只计入相关的那些事件。例如，五个事件中只有两个彼此相关，评为 3 分。
- 一段文字可以讲述好几段经历。每段经历中由相关事件组成的事件链都计入评分。
- 交代始末的文字不妨碍评为 5 分。这包括引出某段经历的背景说明（涉及什么人、通常会发生什么事），以及文末简短的感想、问题或摘要（TL;DR），如“是我做得太过分了吗？”（AITA?）、“我该怎么办？”。只要事件链构成正文的主体，就评为 5 分。

#### 用户提示

**发言**  
`{parent_text}`

##### 任务

请评定上述发言的事件中心性。

##### 输出要求

只返回集合 `{1, 2, 3, 4, 5}` 中的一个整数，放在方括号内。不要添加任何其他文字、词语、解释、标点或格式。整个回答只能包含用方括号括起来的数字（例如 `[RATING]`）。

## 附录 C　指标验证

### C.1　标注者间一致性（IAA）

**表 4**　两名标注者对 90 对发言进行标注时，在立场、共情、整合复杂性（IC）、情感强度和主观性这几项有序指标上的一致性。表中列出 Cohen 的 κ（二次加权）、Spearman 的 ρ 和 Kendall 的 τ。立场分类的宏平均 F1 值为 0.71。

| 层面 | 指标 | κ | ρ | τ |
|:---|:---|---:|---:|---:|
| 直接回复 | 立场 | 0.59 | 0.60 | 0.57 |
| 直接回复 | 共情 | 0.58 | 0.51 | 0.48 |
| 直接回复 | 整合复杂性 | 0.61 | 0.72 | 0.65 |
| 原发言 | 情感强度 | 0.55 | 0.54 | 0.53 |
| 原发言 | 主观性 | 0.67 | 0.67 | 0.64 |

第 5 节界定了用大语言模型测量的原发言和回复的各项指标。表 4 报告了两名人工标注者在这些指标上的一致性。

### C.2　与 GPT 比较

**表 5**　以 100 份人工标注为参照，评估 GPT-5.5 在立场、共情、整合复杂性（IC）、情感强度和主观性这几项有序指标上的表现。表中列出 Cohen 的 κ（二次加权）、Spearman 的 ρ、Kendall 的 τ、平均绝对误差（MAE）和均方根误差（RMSE）。立场分类的宏平均 F1 值为 0.76。

| 层面 | 指标 | κ | ρ | τ | MAE | RMSE |
|:---|:---|---:|---:|---:|---:|---:|
| 直接回复 | 立场 | 0.77 | 0.77 | 0.74 | 0.26 | 0.57 |
| 直接回复 | 共情 | 0.56 | 0.49 | 0.46 | 0.42 | 0.69 |
| 直接回复 | 整合复杂性 | 0.60 | 0.68 | 0.61 | 0.56 | 1.03 |
| 原发言 | 情感强度 | 0.66 | 0.65 | 0.62 | 0.34 | 0.58 |
| 原发言 | 主观性 | 0.78 | 0.78 | 0.74 | 0.24 | 0.51 |

为了了解 Qwen3.5-9B 与领先的专有模型相比表现如何，我们将 GPT-5.5 的结果与作为参照的人工标注作了比较（表 5）。GPT-5.5 与人工标注的一致性处于中等至较高水平（0.56–0.78）。总体而言，GPT-5.5 的表现与 Qwen3.5-9B 相近（见第 5 节），较明显的差别在于，GPT-5.5 在立场判断上表现较好（相差 0.08），而 Qwen3.5-9B 在情感强度判断上表现较好（相差 0.06）。我们在开发过程中用 Qwen3.5-9B 反复调整了提示词，因而可能对只有 Qwen3.5-9B 才会遇到的边界情形作了专门处理。这有助于解释两个模型的表现为何大致相当。

### C.3　与 AutoIC 比较

**表 6**　以 100 份人工标注为参照，评估 AutoIC 在整合复杂性（IC）测量上的表现。表中列出 Cohen 的 κ（二次加权）、Spearman 的 ρ、Kendall 的 τ、平均绝对误差（MAE）和均方根误差（RMSE）。

| 方法 | κ | ρ | τ | MAE | RMSE |
|:---|---:|---:|---:|---:|---:|
| AutoIC | 0.58 | 0.54 | 0.49 | 0.63 | 0.95 |

为进一步验证整合复杂性指标，我们还将现有的整合复杂性自动测量方法 AutoIC（Conway et al. 2014；Houck, Conway, and Gornick 2014；Conway, Conway, and Houck 2020）的结果与人工标注进行了比较（表 6）。两者的一致性属中等水平（κ = 0.58），与第 5 节所述的大语言模型测量方法相近（κ = 0.60）。我们选用大语言模型，是因为它在预测回复的整合复杂性时会考虑原发言的内容，而 AutoIC 不考虑这一点。

## 附录 D　补充结果

图 7 列出了内容匹配模型中各子版块在各项结果变量上的叙事性系数。

**图 7**　各子版块的叙事性系数（StorySeeker，内容匹配）。各系数经部分汇聚向平均值收缩。图中还标出了近似 95% 置信区间和匹配后的原发言数。虚线表示平均系数，色带表示平均系数上下各 1.96 个斜率标准差的范围。[查看原文图 7](https://arxiv.org/pdf/2612.31017#page=22)

横轴为各子版块的 β 系数。左图为立场（β = 0.082，斜率标准差 = 0.027），中图为共情（β = 0.027，斜率标准差 = 0.046），右图为整合复杂性（β = −0.038，斜率标准差 = 0.042）。

## 附录 E　稳健性检验

### E.1　其他叙事性测量方法

为检验结果对测量方法的敏感程度，我们改用另外几种叙事性指标，重复了主要分析。所用指标包括 Nabhani 等人（2026）的 ArgusStory 模型、Perspective API 的 PersonalStory 属性（Jigsaw 2026），以及根据 NarraBERT（Johnson et al. 2026）改编的综合指标。不同方法判定并剔除的非第一人称故事各有不同，因此未匹配数据集的规模也有差异。按上述三种方法得到的原发言数分别为 91,926 条（ArgusStory）、77,795 条（PersonalStory）和 98,459 条（NarraBERT）。

ArgusStory 沿用 StorySeeker 对故事的定义，但它以七名人工评分者的标注为训练数据，给出文本包含故事的概率。由于其训练材料全部来自 r/changemyview 子版块的帖子，它在其他子版块上的适用性可能有限。

按照 Perspective API 的定义，评论中如果包含“用以支持评论中所作陈述的个人经历或故事”，就属于讲述个人故事的评论。

NarraBERT 采用两级分类体系，把各个子维度归入能动性、情境和事件三个上层维度。能动性和情境的各个子维度采用五点李克特量表评分，具体由 `CLS-Lab/narrative-likert-roberta` 模型[^5]实现。该模型用单独的回归头预测每个子维度。事件维度下各子维度的评分方式与此大不相同（不采用李克特量表），这使我们难以将各项得分合并为一个综合指标。

[^5]: <https://huggingface.co/CLS-Lab/narrative-likert-roberta>

为此，我们把事件维度定义中的要点归纳成一个分级指标，衡量一段发言在多大程度上由一连串具有因果联系的事件构成。附录 B.7 中的提示词模板详细界定了这一五点量表。两位作者各自用这套量表独立评定了 39 条发言，评分结果的一致性较高（二次加权的 Cohen’s κ = 0.66）。其中一位作者的标注与 Qwen3.5-9B 的评分有中等程度的一致性（κ = 0.55）。这一结果支持我们将经此调整的事件中心性指标用于本研究，交由模型评分。

我们分两步将各个量表的预测值汇总为一项叙事性综合指标。由于 NarraBERT 的训练文本每段至多包含 200 个词元，我们计算各子维度的得分时，先把每条发言切分成连续、互不重叠的上下文窗口，逐个窗口独立评分，将预测值限定在量表的 [1, 5] 范围内，再取每条发言在每一子维度上所有窗口得分的最大值。Qwen3.5-9B 的上下文窗口较大，评定事件中心性时不需要这一步。接着，我们在上层维度分别求平均值，即分别计算能动性和情境所含各子维度的平均分。事件维度只有事件中心性一项，直接采用其得分。最后，将这三个维度的得分取平均，得到单一的叙事性综合得分，三个部分的权重相等。匹配时，综合得分 ≥ 3（量表中点）的发言归为故事。

我们分别报告了采用 ArgusStory（图 8）、PersonalStory（图 9）和改编后的 NarraBERT（图 10）得到的内容匹配结果。采用这些替代指标时，用 StorySeeker 观察到的趋势大体上依然成立。

**图 8**　对文本长度、内容和意图作不同程度的控制后，原发言的叙事性与回复的平均立场、共情及整合复杂性之间的关联。叙事性以 ArgusStory（Nabhani et al. 2026）衡量。[查看原文图 8](https://arxiv.org/pdf/2612.31017#page=24)

图中横轴为 β，刻度为 −0.13、−0.06、0.00、0.06、0.13。各组依次为立场、共情、整合复杂性。各组的显著性标记如下。

| 控制条件 | 立场 | 共情 | 整合复杂性 |
| --- | :---: | :---: | :---: |
| 控制发帖特征 | ∗∗∗ | ∗∗∗ | ∗∗∗ |
| ＋按内容匹配 | ∗∗∗ | ∗∗∗ | ∗∗∗ |
| ＋控制意图 | ∗∗∗ | ∗∗ | ∗∗∗ |

**图 9**　对文本长度、内容和意图作不同程度的控制后，原发言的叙事性与回复的平均立场、共情及整合复杂性之间的关联。叙事性以 Perspective API 的“个人故事”属性衡量。[查看原文图 9](https://arxiv.org/pdf/2612.31017#page=24)

图中横轴为 β，刻度为 −0.15、−0.08、0.00、0.08、0.15。各组依次为立场、共情、整合复杂性。各组的显著性标记如下。

| 控制条件 | 立场 | 共情 | 整合复杂性 |
| --- | :---: | :---: | :---: |
| 控制发帖特征 | ∗∗∗ | ∗∗∗ | ∗∗∗ |
| ＋按内容匹配 | ∗∗∗ | ∗∗∗ | 不显著 |
| ＋控制意图 | ∗∗∗ | ∗∗∗ | 不显著 |

**图 10**　对文本长度、内容和意图作不同程度的控制后，原发言的叙事性与回复的平均立场、共情及整合复杂性之间的关联。衡量叙事性所用的综合指标由 NarraBERT（Johnson et al. 2026）改编而来。[查看原文图 10](https://arxiv.org/pdf/2612.31017#page=24)

图中横轴为 β，刻度为 −0.12、−0.06、0.00、0.06、0.12。各组依次为立场、共情、整合复杂性。各组的显著性标记如下。

| 控制条件 | 立场 | 共情 | 整合复杂性 |
| --- | :---: | :---: | :---: |
| 控制发帖特征 | ∗∗∗ | ∗∗∗ | ∗∗ |
| ＋按内容匹配 | ∗∗∗ | 不显著 | ∗∗∗ |
| ＋控制意图 | ∗ | 不显著 | ∗∗∗ |

### E.2　匹配时采用的余弦相似度阈值

表 7 列出了构建内容匹配数据集时采用不同余弦相似度阈值得到的主要结果。

**表 7**　内容匹配模型在不同余弦相似度阈值下得到的各叙事性指标的系数（β）。∗ p < 0.05，∗∗ p < 0.01，∗∗∗ p < 0.001。[原表](https://arxiv.org/pdf/2612.31017#page=23)中，底色表示在叙事性定义相同的前提下，各项结果与参照阈值（≥ 0.60，灰色）下的结果是否一致。浅绿色表示系数方向（即正负号）相同，但统计显著性不同。深绿色表示系数方向和统计显著性均相同。

| 叙事性指标 | 匹配阈值 | 配对数 | 立场 | 共情 | 整合复杂性 |
|:---|:---|---:|---:|---:|---:|
| StorySeeker | ≥ 0.60（参照） | 12,729 | 0.08∗∗∗ | 0.03∗ | −0.04∗∗∗ |
| StorySeeker | ≥ 0.55 | 18,292 | 0.08∗∗∗ | 0.03∗∗ | −0.04∗∗∗ |
| StorySeeker | ≥ 0.65 | 6,845 | 0.08∗∗∗ | 0.01 | −0.04∗∗ |
| StorySeeker | ≥ 0.70 | 2,609 | 0.07∗∗∗ | 0.01 | −0.03∗ |
| ArgusStory | ≥ 0.60（参照） | 12,963 | 0.12∗∗∗ | 0.08∗∗∗ | −0.06∗∗∗ |
| ArgusStory | ≥ 0.55 | 19,153 | 0.11∗∗∗ | 0.08∗∗∗ | −0.06∗∗∗ |
| ArgusStory | ≥ 0.65 | 6,771 | 0.11∗∗∗ | 0.07∗∗∗ | −0.08∗∗∗ |
| ArgusStory | ≥ 0.70 | 2,551 | 0.13∗∗∗ | 0.06∗ | −0.08∗∗∗ |
| PersonalStory | ≥ 0.60（参照） | 7,726 | 0.12∗∗∗ | 0.07∗∗∗ | −0.02 |
| PersonalStory | ≥ 0.55 | 12,856 | 0.13∗∗∗ | 0.08∗∗∗ | −0.03∗∗ |
| PersonalStory | ≥ 0.65 | 3,497 | 0.11∗∗∗ | 0.07∗∗∗ | −0.01 |
| PersonalStory | ≥ 0.70 | 1,111 | 0.09∗∗∗ | 0.04 | 0.00 |
| NarraBERT | ≥ 0.60（参照） | 5,085 | 0.07∗∗∗ | 0.02 | −0.07∗∗∗ |
| NarraBERT | ≥ 0.55 | 6,843 | 0.06∗∗∗ | 0.02 | −0.08∗∗∗ |
| NarraBERT | ≥ 0.65 | 2,833 | 0.05∗∗ | 0.04 | −0.07∗∗∗ |
| NarraBERT | ≥ 0.70 | 1,137 | 0.03 | −0.01 | −0.02 |

### E.3　配对内差值

主要模型采用匹配设计，并为每一对发言设置随机截距，但估计系数的依据并不限于配对内的差异。为检验结果，我们改用每对发言在叙事性、篇幅和是否为起始帖这三方面的差值作为自变量，以相应的结果变量之差（故事减去非故事）为因变量，进行回归分析。这种做法把每对发言合并为一个数据点。为了在模型中保留子版块随机效应，同一对的两条原发言必须来自同一子版块，因此我们沿用原有的匹配方法和阈值，在各子版块内部重新配对。如表 8 所示，无论采用哪一种叙事性指标，主要结果大体上仍然成立。不过，整合复杂性的系数虽然保持原来的符号，绝对值却有所减小（采用 StorySeeker 时由 −0.04 变为 −0.02），而且采用 NarraBERT 时不再具有统计显著性。

**表 8**　余弦相似度 ≥ 0.60 时，内容匹配模型（参照，灰色）与仅用配对内差值的模型分别估计出的各叙事性指标的系数（β）。∗ p < 0.05，∗∗ p < 0.01，∗∗∗ p < 0.001。[原表](https://arxiv.org/pdf/2612.31017#page=23)中，底色表示各项结果与相同叙事性指标的参照行是否一致。浅绿色表示系数方向（即正负号）相同，但统计显著性不同。深绿色表示系数方向和统计显著性均相同。

| 叙事性指标 | 模型设定 | 配对数 | 立场 | 共情 | 整合复杂性 |
|:---|:---|---:|---:|---:|---:|
| StorySeeker | 内容匹配（参照） | 12,729 | 0.08∗∗∗ | 0.03∗ | −0.04∗∗∗ |
| StorySeeker | 配对内差值 | 10,120 | 0.08∗∗∗ | 0.03∗ | −0.02∗ |
| ArgusStory | 内容匹配（参照） | 12,963 | 0.12∗∗∗ | 0.08∗∗∗ | −0.06∗∗∗ |
| ArgusStory | 配对内差值 | 10,287 | 0.10∗∗∗ | 0.07∗∗∗ | −0.04∗ |
| PersonalStory | 内容匹配（参照） | 7,726 | 0.12∗∗∗ | 0.07∗∗∗ | −0.02 |
| PersonalStory | 配对内差值 | 5,701 | 0.10∗∗∗ | 0.06∗∗∗ | −0.01 |
| NarraBERT | 内容匹配（参照） | 5,085 | 0.07∗∗∗ | 0.02 | −0.07∗∗∗ |
| NarraBERT | 配对内差值 | 3,868 | 0.06∗∗ | 0.03 | −0.03 |

## 附录 F　回复的数量和长度

由于我们只抽取至少有一条直接回复的原发言，无法观察叙事性是否影响一条发言能否得到回复，以及哪些人会回复。在抽取的原发言中，故事收到的直接回复比与之配对的非故事多（平均分别为 3.5 条和 2.6 条）。不过，改用直接回复数的对数作为结果变量重新拟合内容匹配模型后，我们没有发现叙事性与回复数有关（p = 0.52）。此外，直接回复数与各项结果变量的相关程度都很低（&#124;r&#124; ≤ 0.07）。然而，以各条直接回复长度取对数后的平均值作为结果变量时，叙事性较高的原发言往往收到略短的回复（β = −0.04），而回复长度与整合复杂性高度相关（r = 0.56）。由于回复的长度是在原发言之后才确定的，我们没有对它加以控制。要区分回复长度与整合复杂性各自的作用，还需要进一步研究。

## 附录 G　初步定性分析：哪些叙事方式会引出整合复杂性高的回复？

我们人工查阅了约 100 条叙事性高的原发言，其中一部分收到的回复整合复杂性较高，另一部分较低。我们从中观察到几种倾向。收到的回复若有较高的整合复杂性，原发言者在描述情境或陈述观点时往往未下定论。发言者常常承认自身认识的局限，使用条件句或反事实假设，或对其他看法表现出好奇。相比之下，收到的回复若整合复杂性较低，原发言者往往语气更为肯定，似乎也较少对不同的解释感兴趣。不过，这些规律并不鲜明，内容相似的发言所获回复的整合复杂性可能相差很大，可见叙事对后续对话的影响在很大程度上取决于语境。

## 附录 H　计算资源需求

若使用 NVIDIA RTX A6000，复现本研究的结果约需 100 GPU 小时。

## 附录 I　代码与数据的发布

我们在 [GitHub 仓库](https://github.com/joel-mire/narrative-conversational-influence) 公开了代码和整理好的数据集。数据集包含抽样所得的 Reddit 帖子与评论的 ID 及相应的模型评分。代码采用 MIT 许可证，数据采用 CC BY-NC 4.0 许可协议。
