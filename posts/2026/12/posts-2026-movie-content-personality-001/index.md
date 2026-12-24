---
id: posts-2026-movie-content-personality-001
title: "◇ 电影的内容特征可以预测影迷的人格"

module: posts
submodule: "2026"
topic: movie-content-personality

type: translation
status: active
canonical: true

summary: >
  同属一种类型的电影，会吸引性格相似的观众吗？研究者将 846 部电影的情节关键词与影迷的大五人格平均得分相对照，又请另一批观众在类型相同、评分相近的影片之间作出选择。

parents: []
related: []

tags: [psychology, personality, big-five, film, media-preferences]

audience: [self, public]
languages: [zh]

maturity: stable
confidence: null

visibility: public
source_of_truth: translation
filename_policy: entrypoint

original_title: "Movies’ Content Features Predict the Personalities of Their Fans"
original_source: "Psychological Science（2026 年 12 月，第 37 卷第 12 期，第 841–859 页）"
original_publisher: "SAGE Publications"
original_url: "https://journals.sagepub.com/doi/10.1177/09567976261498023"
translation_note: >
  根据上述资料形成的中文阅读记录，供个人查阅。相关表述以原始来源为准。

extra:
  original_author: "Gideon Nave、Peter J. Rentfrow、Sudeep Bhatia"
  original_published: "2026-11-24"
  original_doi: "10.1177/09567976261498023"
  original_pages: "841–859"

rights:
  note: "© The Author(s) 2026. CC BY-NC 4.0. https://creativecommons.org/licenses/by-nc/4.0/"
  verification: "已核对期刊正式刊本授权声明及许可链接。本站作非商业性中文翻译，注明原作者、来源和改动。"
note: >
  据英文正式刊本全译。发布日期为首次在线发表日期。原图以图注及原文链接保留，另附的补充材料保留原文件链接。未独立评估原文的可靠度。

created: "2026-12-24"
updated: "2026-12-24"
---

# ◇ 电影的内容特征可以预测影迷的人格

SOURCE

[Movies’ Content Features Predict the Personalities of Their Fans](https://journals.sagepub.com/doi/10.1177/09567976261498023)

作者：Gideon Nave、Peter J. Rentfrow、Sudeep Bhatia · 来源：Psychological Science（2026 年 12 月，第 37 卷第 12 期，第 841–859 页） · 日期：2026.11.24

NOTE

根据上述资料形成的中文阅读记录，供个人查阅。相关表述以原始来源为准。

原文版权归作者所有（© 2026），依[知识共享署名—非商业性使用 4.0 国际许可协议](https://creativecommons.org/licenses/by-nc/4.0/)发布。本站据[英文正式刊本](https://doi.org/10.1177/09567976261498023)译为中文，调整了网页排版，保留图注并链接至原图所在的文章页面。另行发布的补充材料见文末原件。

---

Gideon Nave¹、Peter J. Rentfrow² ³、Sudeep Bhatia¹ ⁴

¹ 宾夕法尼亚大学沃顿商学院市场营销系  
² 剑桥大学心理学系  
³ 高丽大学心理学系  
⁴ 宾夕法尼亚大学沃顿商学院心理学系

通讯作者　Gideon Nave，宾夕法尼亚大学沃顿商学院市场营销系。电子邮箱 [gnave@wharton.upenn.edu](mailto:gnave@wharton.upenn.edu)

## 摘要

电影是娱乐和文化表达的主要形式之一，然而，电影内容与观众的心理特征如何契合，我们对此所知甚少。我们利用一个大规模跨国样本，将影片的特征和内容同在社交媒体上为影片点过赞的用户群体的大五人格得分联系起来。即使已经知道影片类型、观众的人口统计特征，以及影片的质量、受欢迎程度等属性，以关键词呈现的电影内容仍能为预测观众群体的人格特征提供额外的信息。一项在线实验（<i>N</i> = 1,018 名成年人）表明，换一批影片和参与者，这些依据影片内容所作的人格预测依然能够在参与者的选择和评价中体现出来。我们还细致地考察了人格与影片各项特征之间的对应关系，包括影片质量、受欢迎程度、类型、心理主题和特定概念。研究结果揭示了人格与电影偏好之间的系统性联系，表明人们偏爱那些能与自己的思想、情感和行为产生共鸣的内容。本研究使人们有可能依据内容特征，对大规模受众的心理特征作自动化评估，也有助于理解人格如何影响媒介偏好。

**关键词**　人格、电影偏好、文本分析、机器学习

电影是最有影响力的文化媒介之一。它将视觉、听觉和叙事融为一体，成为世界各地的人们共有的体验。电影使观众沉浸在故事之中（[Green & Brock, 2000](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr11-09567976261498023)），又满足了他们在心理和社会交往方面的需要（[Katz et al., 1973](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr16-09567976261498023)），从而在情感和认知两方面调动观众。电影在文化上影响广泛，题材多样，因而很适合用来考察人格与媒介选择模式之间的关系。影片的主题和基调各不相同，所吸引的观众也很可能存在系统性的差异。

按照交互作用论的观点，人们在选择职业、爱好和人际关系时，会寻求那些能使自身的需要和性情得到强化与印证的事物。由此很自然地可以推想，人们同样会受到与自己性格相契合的内容的吸引。以往的实证研究检验了这一推论，发现人格特质与人们对不同类型内容的偏好之间存在相关（[Golbeck & Norris, 2013](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr9-09567976261498023)，[Hall, 2005](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr12-09567976261498023)，[Möller & Karppinen, 1983](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr21-09567976261498023)，[Rentfrow et al., 2011](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr25-09567976261498023)，[Weaver, 1991](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr33-09567976261498023)、[2003](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr34-09567976261498023)，[Weaver et al., 1993](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr35-09567976261498023)）。

尽管已有这些进展，一些重要问题仍未解决。首先，以往研究的结论是否有效、能否推广，尚未得到充分证实。此前的研究规模小，统计功效有限，衡量媒介偏好又有赖于参与者自述。这类测量容易受到需求特征的影响，所得结果与人们在较为自然的环境中的行为可能存在系统性差异。例如，参加实验室研究的人可能会把自己对暴力或性内容的喜爱说得轻一些。

第二个局限在于，研究者通过询问参与者对各类影片的喜爱程度来评估媒介偏好，这种做法有明显的缺陷。其一，影片类型的划分很宽泛，对于应该分成多少类、包括哪些类型，也没有共识。各项研究所用的类型，少则六种（[Weaver, 1991](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr33-09567976261498023)），多则十八种（[Rentfrow et al., 2011](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr25-09567976261498023)）。其二，把复杂而多维的内容归入少数几个大类，会丢失重要信息。例如，按照互联网电影资料库（IMDb）的分类，《早安越南》（*Good Morning Vietnam*，1987）和《大空头》（*The Big Short*，2015）同属三个完全相同的类型。前者讲述越战期间一名在美军电台主持音乐节目的 DJ 的故事，后者讲的却是一群在 2008 年金融危机爆发前做空房地产市场的投资者。单凭类型，既无法顾及这两部电影在内容上的重大差异，也无从把握更细微的信息。

第三，类型划分过于宽泛，使人很难评估内容的一般属性，例如质量和受欢迎程度。因而，研究者往往忽视了这些属性与偏好之间的关系。倘若不考虑这些属性，我们就很难判断，除了这些较宽泛且彼此相关的指标之外，观察到的人格与内容偏好之间的关联是否还反映了更具体的内容特征。譬如，外倾者也许偏爱热门影片，因为这种影片能为人们的交往提供共同的文化参照。而受欢迎程度本身又往往因类型而异（如纪录片与动作片），这便使我们很难解释按影片类型观察到的关联。

为克服这些局限，我们采用了 Facebook 应用 myPersonality 的数据。约有 350 万名用户通过这一应用填写了人格问卷，并同意与研究者分享自己的 Facebook 数据。我们将所有在 Facebook 上为同一部电影点过赞的用户的大五人格得分取平均值，由此得到每部影片的五维影迷群体人格剖面（Aggregate Fan Personality Profile，AFPP）。这样汇总数据之后，我们便可以影片为分析单位，将影片本身的特征同观众群体的心理构成直接联系起来。为了刻画这些特征，我们利用 [IMDb](https://www.imdb.com/) 提供的资料，从多个维度详尽地描述每一部影片。这个数据库收录了 500 多万个影视条目，所提供的信息包括票房收入、影评人评分等元数据，影片的类型归属，以及用户编写的情节关键词。后者描述的是“作品中出现的任何值得注意的物件、概念、风格或动作”。

[图 1](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig1-09567976261498023)概括了我们构造本研究主要变量的方法。我们采用了一个规模大、构成多样的样本，通过人们在网上主动表达的观影态度来了解他们的偏好，同时考虑了影片质量和商业成绩等往往遭到忽视的重要因素。在第一项研究（研究 1a）中，我们建立了机器学习模型，利用情节关键词预测影迷群体人格剖面。结果表明，在已有影片类型、元数据和影迷人口统计特征的基础上，情节关键词仍能提高预测能力。我们又通过一项在线实验（研究 1b）表明，即使换一批电影和观众，改用其他方法测量偏好，这些依据内容所作的人格预测仍能在观众的偏好中得到体现。

[在原文中查看图 1](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig1-09567976261498023)

<a id="fig1-09567976261498023"></a>**图 1　数据结构与主要研究变量概览。** 我们的研究数据集（电影与人格数据集）汇集了两个来源中有关 846 部影片的资料。其一是 Facebook 应用 myPersonality，约有 350 万名用户通过它填写了心理问卷，并分享个人资料供研究使用。其二是全球最受欢迎的电影网站 IMDb。数据集包含以下变量。影迷平均人格剖面（AFPP）是一个五维向量，表示为各部影片点过赞的所有 myPersonality 用户在大五人格各项特质上的平均 <i>z</i> 分数。影迷平均人口统计特征（AFDP）是一个三维向量，表示这些用户的平均年龄、女性所占比例，以及自述有伴侣者所占比例。此外，元数据变量表示质量评分、票房收入等影片的一般特征。类型是一个 21 维二元向量，表示每部影片所属的类型。关键词是表示每部影片情节关键词的二元向量。降维后的关键词向量有 100 维，计算时先将各片的关键词向量投影到 100 个潜在维度上，再将投影向量的长度归一化。这些潜在维度是对 IMDb 关键词矩阵进行奇异值分解（SVD）得到的。该矩阵表示 IMDb 的 54,972 个影视条目及其所对应的关键词。

研究 2 细致地梳理了电影内容特征与人格特质之间的对应关系，借此阐明背后的机制。我们先考察影片类型、元数据和人口统计因素如何与观众的人格特质相对应，继而用情节关键词量化影片内容中的心理主题。具体而言，我们采用“语言探究与词频统计”（LIWC，[Pennebaker et al., 2001](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr24-09567976261498023)）这一框架，量化各部影片在焦虑、朋友、休闲等具有明确心理含义的类别上的差异。随后，我们分析了这些依据 LIWC 确定的主题以及单个关键词与影迷群体人格剖面之间的关系。分析显示，影片的内容与影迷的思维、感受和行为方式相契合。例如，以社交为题材的影片吸引外倾的观众，充满焦虑相关内容的影片则容易引起神经质得分较高者的共鸣。综上所述，我们的研究表明，影片内容可以预测观众的群体人格剖面，也细致地揭示了人格与影片内容特征之间的对应关系。

## 研究透明度声明

### 一般事项

**利益冲突**　全体作者声明不存在利益冲突。**经费来源**　本研究得到沃顿商学院院长研究基金及沃顿行为实验室（WBL）的资助。**人工智能**　我们用 ChatGPT-4o（OpenAI）辅助调试分析代码和编辑文稿（如改正打字错误、调整行文衔接），全文均由作者撰写。研究及论文写作过程中未使用其他人工智能辅助技术。**伦理审查**　研究 1a 和研究 2 仅对经过匿名化处理的二手数据进行分析，无须伦理审批。研究 1b 经宾夕法尼亚大学伦理委员会批准（编号 823184）。

### 研究 1a 的披露事项

**预注册**　我们在数据收集完毕、尚未进行分析时，将研究目标与假设、研究方法和分析方案预先登记在[开放科学框架平台（OSF）](https://doi.org/10.17605/OSF.IO/EBCA9)。初步分析完成后、开展补充分析之前，我们又对[补充分析作了预注册](https://doi.org/10.17605/OSF.IO/CS7ZM)。实际研究与预注册方案有所出入，详情记载于[本研究的 OSF 页面](https://osf.io/72rsp)。**材料**　这项二次分析未涉及任何研究材料。**数据**　[全部原始数据均已公开](https://osf.io/72rsp)。**分析脚本**　[全部分析脚本均已公开](https://osf.io/72rsp)。**计算可复现性**　本刊 STAR 团队经独立核验，确认论文正文中报告的结果可通过计算复现，核验范围不包括[补充材料](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)。**开放科学框架（OSF）**　为长期保存，我们将 OSF 上的全部文件[登记存档](https://osf.io/9nwxy/)。

### 研究 1b 的披露事项

**预注册**　我们在收集数据之前，将研究目标与假设、研究方法和分析方案预先登记在 [OSF](https://doi.org/10.17605/OSF.IO/4GFUY)。实际研究与预注册方案一致。**材料**　全部研究材料均已在 [OSF](https://osf.io/j2qar) 公开。**数据**　全部原始数据均已在 [OSF](https://osf.io/j2qar) 公开。**分析脚本**　全部分析脚本均已在 [OSF](https://osf.io/j2qar) 公开。**计算可复现性**　本刊 STAR 团队经独立核验，确认论文正文中报告的结果可通过计算复现，核验范围不包括[补充材料](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)。**开放科学框架（OSF）**　为长期保存，我们将 OSF 上的全部文件[登记存档](https://osf.io/zcd6f/)。

### 研究 2 的披露事项

**预注册**　本研究各部分均未预注册。**材料**　这项二次分析未涉及任何研究材料。**数据**　全部原始数据均已在 [OSF](https://osf.io/72rsp) 公开。**分析脚本**　全部分析脚本均已在 [OSF](https://osf.io/72rsp) 公开。**计算可复现性**　本刊 STAR 团队经独立核验，确认论文正文中报告的结果可通过计算复现，核验范围不包括[补充材料](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)。**开放科学框架（OSF）**　为长期保存，我们将 OSF 上的全部文件[登记存档](https://osf.io/zcd6f/)。

#### 研究 1a　根据电影内容预测观众的人格

在研究 1a 中，我们从几个方面描述一部电影，既考虑评分、票房等一般特征，也考虑影迷群体的人口统计特征和影片的类型归属，还用情节关键词来衡量影片的内容。我们考察了电影内容能否预测影迷群体的人格剖面，以及在已有上述其他变量的情况下，电影内容能否为预测提供额外的信息。

#### 数据来源与测量

##### myPersonality 数据库

myPersonality 是一款于 2007 至 2012 年间运行的 Facebook 应用（[Kosinski et al., 2013](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr17-09567976261498023)）。用户可以在应用中填写科研问卷，并获得有关测验结果的反馈。约有 700 万名用户至少填写过一份问卷，其中约一半自愿与应用分享自己在 Facebook 上的个人数据，供学术研究使用。myPersonality 的数据包括“赞”，即用户对各类内容（如好友的动态、照片，以及电影等各类事物的专页）持肯定态度的数字记录。用户给某部电影的专页点赞，也就选择了在自己的 Facebook 动态消息中直接接收有关这部影片的资讯（如短片、图片和营销信息）（[L. K. John et al., 2017](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr13-09567976261498023)）。本研究的主要分析采用群体层面的汇总数据，即以每部电影为单位，汇总为其点赞的用户的人格与人口统计特征。我们没有识别任何用户的个人身份，也没有对单个用户建模或做预测。myPersonality 的样本来源地域广泛，42% 的参与者居住在美国以外，有 44 个国家各有 1,000 多人作答。收集数据时，参与者的平均年龄为 23.5 岁，女性占 63%（[Stillwell & Kosinski, 2012](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr31-09567976261498023)）。

##### 电影与人格数据集

本研究的主要数据集（即电影与人格数据集）涵盖 846 部电影。我们按影片汇总了社交媒体上影迷的心理特征和人口统计特征（取自 myPersonality），再将其与评分、类型、情节关键词等影片特征（取自 IMDb）结合起来。筛选影片时，我们先从 myPersonality 数据库的 Facebook 点赞记录中剔除两类条目，即 Facebook 未归入电影相关类别的条目，以及点赞用户不足 250 人的条目。随后，我们按片名在 IMDb 上自动检索其余每个条目，只纳入该网站数据库收录的影片。最后，我们对自动检索未能找到的影片逐一进行人工核查。凡因拼写差异或打字错误而未能与 IMDb 条目匹配的影片，我们都予以纳入（例如将“Singing in the rain”与 IMDb 的《雨中曲》〔*Singin’ in the Rain*〕条目匹配）。我们也纳入了系列电影。遇到系列电影时，我们将相应的数值归到该系列第一部影片的 IMDb 条目下（例如将“The twilight saga”与《暮光之城》〔*Twilight*〕匹配）。如果 Facebook 上的同一点赞条目对应多个 IMDb 编号，我们就将它与评论数最多的条目匹配（例如将“Phantom of the opera”与 1998 年版影片的 IMDb 编号匹配）。我们排除了电影台词（如“supercalifragilistic”）和角色（如“Eeyore”）这两类条目。最终的数据集包含 846 部长片，myPersonality 用户在这些影片的 Facebook 专页上共点了 994,175 次赞。平均每部电影有 <i>U</i> = 1,172 名不同的用户点赞（<i>SD</i> = 1,829，最多 18,597 人，最少 252 人）。

##### 影迷群体人格剖面（AFPP）

myPersonality 应用采用国际人格题库（IPIP）问卷（20 至 100 题）测量用户的大五人格特质。这份问卷遵循 [Goldberg 等人（2006）](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr10-09567976261498023)对大五人格的界定。我们以整个 myPersonality 数据库为基准，将各项测量结果转换为 <i>z</i> 分数，再对数据集中的每部影片，分别计算给其专页点赞的所有用户在大五人格各维度上的 <i>z</i> 分数均值，从而得到该片的五维影迷群体人格剖面（AFPP）。因此，每个 AFPP 都以大量用户的数据为基础（最少 252 人，<i>M</i> = 1,172 人）。由于参与计算的用户越多，单部影片均值的预期标准误就越小，即使个体间差异很大，群体层面的估计仍具有较高的精度。每部影片的 AFPP 都单独计算，同一名用户的数据因而可能计入多部影片的群体剖面。不过，这并不影响分析的有效性，因为我们关注的是电影特征与观众群体人格剖面之间的关联，并不据此对个人作出推断。

作为一种组织和归纳人格特质的框架，大五人格模型已得到广泛验证，至今仍在心理学研究中占据主导地位（[O. P. John et al., 2008](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr14-09567976261498023)）。研究表明，大五人格涵盖了个体差异中相当大一部分变异。例如，[Bainbridge 等人（2022）](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr2-09567976261498023)发现，自尊、冲动性和坚毅等常用心理量表与大五人格各维度的关联，其强度不亚于这些维度本身的下位特质与相应维度的关联。此外，先前有关心理定向的研究（[Matz et al., 2017](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr19-09567976261498023)）表明，依据 myPersonality 数据集（即本研究所用的数据集）中的大五人格特质均值来设计大规模行为干预，能够取得成效。这说明这些均值在影响现实行为结果方面具有实用价值。

[补充材料](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)中的[图 S1](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)展示了全部影片在 AFPP 五个维度上的得分分布。就各片影迷群体得分的平均值而言，与 myPersonality 全体用户的平均水平相比，影迷的开放性较高，尽责性和外倾性较低。这一结果符合预期，因为开放性与喜爱艺术有关（[Chamorro-Premuzic et al. 2009](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr4-09567976261498023)），而看电影是一种无需社交互动的休闲活动（因而可能吸引尽责性和外倾性较低的人）。[图 S2](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)汇总了电影与人格数据集中 AFPP 五个维度之间的相关。以个人为单位测量时，大五人格特质两两之间的相关通常很弱，但以电影为单位比较各项特质的均值（即 AFPP 各维度）时，则可见一定的相关。开放性和神经质彼此正相关，两者均与尽责性、外倾性和宜人性负相关，后三个维度又彼此正相关。这些相关的强度适中，表明 AFPP 的每个维度都反映了值得关注的独特变异。最后，[补充材料](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)中的[表 S1](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)列出了数据集中 AFPP 每个维度上得分最高和最低的各 10 部电影。

##### 影迷群体人口统计特征

对于每部电影，我们以给该片专页点赞的 myPersonality 用户为对象，计算其平均年龄、女性比例及自报有伴侣者的比例，由此得到该片的影迷群体人口统计特征（AFDP）。[图 S3](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)展示了各部影片在 AFDP 各个维度上的数值分布。

##### IMDb

[IMDb](https://www.imdb.com/)是一个在线数据库，收录电影、电视节目、家庭录像、电子游戏和网络流媒体节目等方面的资料。截至 2025 年，IMDb 是全球最受欢迎的电影网站，每月独立访客超过 2.5 亿。网站收录了 500 多万部作品的演职员信息、情节梗概、趣闻、预告片、剧照集和票房收入等资料。

##### 元数据

对于电影与人格数据集中的每部影片，我们都从 IMDb 提取了（a）平均评分，（b）评分次数，（c）上映年份，（d）预算（取对数），（e）总票房收入（取对数），（f）投资回报率（ROI，以净利润除以预算再乘以 100），（g）片长（分钟），（h）关键词数量，（i）语言（86 种语言，采用虚拟变量编码），（j）国家（40 个国家，采用虚拟变量编码）这十项信息。我们称这组变量为*元数据*。[补充材料](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)中的[表 S2](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)列出了这些变量的汇总统计量，[图 S4](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)给出了它们的分布。我们使用 Python 的 Iterative Imputer，以链式方程多重插补法（MICE）填补缺失值。该方法通过一系列回归模型迭代估计缺失值，依据观测数据对每个存在缺失值的变量作出预测。<sup id="fnref1"><a href="#fn1-09567976261498023">1</a></sup>

##### 电影类型

IMDb 共设 21 种电影类型（如冒险片、剧情片），电影与人格数据集中的每部影片平均归入三个类型（<i>SD</i> = 1.26）。我们用一个 <i>G</i> 维二元向量表示每部电影的类型信息（<i>G</i> 取自英文 genre）。如果 IMDb 将某部电影归入类型 *g*，该片类型向量的第 *g* 维就取值 1，否则取值 0。[补充材料](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)中的[表 S3](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)汇总了所有电影类型，以及电影与人格数据集中归入各类型的影片数量。

##### 情节关键词

关键词是附在影片条目下的一个小写单词（如 *police*，警察）或由几个单词组成的短语（如 *time travel*，时间旅行）。IMDb 用户添加这些关键词，方便其他用户检索和发现影片。IMDb 网站将关键词界定为“作品中出现的任何值得注意的物件、概念、风格或动作”。尽管 IMDb 平台将其称为“情节关键词”，但这些词所指的内容可能超出传统情节梗概的范围，往往还包括与制作、风格或主题有关的元素（如 *cult director*，邪典导演），未必与影片的故事情节有直接关系。电影与人格数据集中的每部影片平均有 168 个关键词（<i>SD</i> = 100.1，最多 865 个，最少 7 个）。

##### IMDb 关键词矩阵

我们的分析采用了 [Bhatia 与 Stewart（2018）](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr3-09567976261498023)的数据集。他们于 2014 年从 IMDb 网站抓取了与 44,972 部作品相关的 160,322 个不重复的关键词。2018 年，我们更新了这一数据集，补入另外 9,067 部电影的关键词。这些影片选自当时 IMDb 上投票数最多的长片，筛选时排除了 myPersonality 数据库已收录的影片，以及 IMDb 上没有情节关键词的影片。更新后的数据集称为 IMDb 关键词数据集，包含 <i>K</i> = 190,297 个不重复的关键词。我们用一个 <i>K</i> 维二元向量表示每部作品的关键词（<i>K</i> 取自英文 keywords）。如果 IMDb 用关键词 *k* 描述这部影片，第 *k* 维就取值 1，否则取值 0。我们利用 IMDb 关键词数据集中各部作品的关键词向量构建 IMDb 关键词矩阵。矩阵的每一行代表 IMDb 收录的一部作品，由一个关键词向量构成。由此得到的矩阵大小为 54,972 部作品 × 190,297 个关键词。

##### 关键词降维

我们采用与以往研究（[Bhatia & Stewart, 2018](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr3-09567976261498023)，[Kosinski et al., 2013](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr17-09567976261498023)）相似的做法，对 IMDb 关键词矩阵作奇异值分解（SVD），保留前 100 个分量，以降低矩阵的维数。随后，我们将电影与人格数据集中所有作品的关键词向量投影到这 100 个潜在维度上，并对所得投影向量的长度作 L2 归一化。我们将每部影片的关键词向量经投影、归一化后得到的向量称为*降维后的关键词向量*。

#### 统计分析

##### 根据情节关键词预测影迷的人格

我们采用“留一法”交叉验证，分别预测 AFPP 的五个维度。每次从电影与人格数据集中留出一部影片，用其余所有影片的数据，采用最小绝对收缩与选择算子（LASSO）拟合正则化线性回归模型，并记录模型对留出影片的预测值。我们用以下四组变量的不同组合训练模型，即各部影片的（a）降维后的关键词向量、（b）AFDP、（c）元数据和（d）类型。纳入后三组变量，是为了判断在已有其他影片描述信息的情况下，情节关键词能否提供额外的预测信息，并非要识别特定影片特征的因果效应。我们将预测准确度定义为各部影片的实际值与预测值之间的皮尔逊相关系数（[Kosinski et al., 2013](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr17-09567976261498023)，[Nave et al., 2018](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr22-09567976261498023)）。本文报告的主要结果来自正则化参数 λ = 0.001 的 LASSO 回归。作为稳健性检验，我们还报告了采用其他参数值的 LASSO 回归结果，以及采用不同参数值的岭回归结果。

##### 数据获取

训练预测模型所用的数据和代码可在本研究的 OSF 页面（<https://bit.ly/2IgijkS>）获取。

##### 预注册

分析数据之前，我们在 <https://bit.ly/2IgijkS> 注册了分析方案。预注册的 10 项假设分为两组。我们预计，利用降维后的关键词向量预测 AFPP 的五个维度时，每一维度的预测都优于随机猜测。在已知 AFDP 和元数据变量的情况下，加入这些向量还会进一步提高对每一维度的预测能力。对全部预注册假设的检验均显示，效应达到统计显著水平。本文报告的主要结果所依据的分析有几处与预注册方案不同，本研究的 OSF 页面（<https://osf.io/72rsp>）对此作了详细说明。

#### 结果

首先，我们训练了五个模型，根据各部影片降维后的关键词向量预测其 AFPP。[图 2](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig2-09567976261498023)将各部影片 AFPP 的实际值与样本外预测值绘在一起，便于对照。预测最准确的是外倾性，<i>r</i>(846) = .67，95% 置信区间（CI）= [.63, .71]，<i>p</i> < .001。其次为神经质，<i>r</i>(846) = .66，95% CI = [.62, .70]，<i>p</i> < .001。宜人性的 <i>r</i>(846) = .64，95% CI = [.60, .68]，<i>p</i> < 0.001。开放性的 <i>r</i>(846) = .64，95% CI = [.60, .68]，<i>p</i> < .001。尽责性的 <i>r</i>(846) = .55，95% CI = [.50, .59]，<i>p</i> < .001。可见，这些模型能够利用影片内容所含的信息预测大五人格的全部五个维度，样本外方差解释率从 <i>R</i>² = 30% 到 <i>R</i>² = 45% 不等。

[在原文中查看图 2](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig2-09567976261498023)

<a id="fig2-09567976261498023"></a>**图 2　影迷群体人格的观测值与预测值。** 每个数据点代表一部电影。图中的线表示拟合的回归线及相应的 95% 置信区间。

[图 3](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig3-09567976261498023)展示了分别使用类型、元数据、AFDP、降维后的关键词向量以及这些变量的不同组合所建模型的样本外方差解释率（<i>R</i>²）。对于所有人格特质，只用降维后的关键词向量建立的模型，其预测准确度均显著高于只用元数据（Steiger <i>t</i> 检验，所有 <i>p</i> < .02）或只用类型（Steiger <i>t</i> 检验，所有 <i>p</i> < .001）建立的模型。对于其中三项特质，只用降维后的关键词向量建立的模型的预测准确度也显著高于只用 AFDP 建立的模型（Steiger <i>t</i> 检验，开放性 <i>p</i> < .02，外倾性和宜人性均为 <i>p</i> < .001）。与使用类型相比，使用情节关键词训练模型时，开放性的预测准确度提升尤为明显，样本外方差解释率提高了 200%（Δ<i>R</i>² = 27%）。对其他特质的预测也有明显改善，样本外方差解释率提高了 35% 至 55%（Δ<i>R</i>² = 10%–15%）。此外，在包含其他全部变量的模型中加入情节关键词后，所有维度的预测准确度均显著提高（Steiger <i>t</i> 检验，所有 <i>p</i> < .01），样本外方差解释率的增量介于 Δ<i>R</i>² = 4% 和 Δ<i>R</i>² = 12% 之间。

[在原文中查看图 3](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig3-09567976261498023)

<a id="fig3-09567976261498023"></a>**图 3　影迷群体人格的样本外方差解释率。** 各数值表示不同影片的实际值与预测值之间的 <i>R</i>²。每种颜色代表一个用不同变量子集训练的模型。误差线表示 95% 置信区间。

为考察不同的分析方法会在多大程度上影响结论，我们又做了几项分析。首先，我们分别采用 λ = {0.0001, 0.001, 0.01} 的 LASSO 回归、α = {0.01, 0.1, 1, 10, 100} 的岭回归以及普通最小二乘（OLS）回归重复分析。结果证实，在这些模型设定下，关键词能预测 AFPP 的全部五个维度，并且在其他各组变量之外还能提供额外信息。应一位审稿人的建议，我们还检验了两种非线性方法，即 α = {0.01, 0.1, 1, 10, 100} 的支持向量回归（SVR）和 α = {0.01, 0.1, 1, 10, 100} 的多层神经网络（MLN）。尽管在某些设定下，部分非线性模型优于线性模型，但改善幅度很小。我们的主要结论依然成立，即关键词可以预测 AFPP 的全部五个维度，并且能在其他各组变量之外提供额外的预测信息（见[表 S4](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)）。<sup id="fnref2"><a href="#fn2-09567976261498023">2</a></sup>

其次，我们考察了以下问题。如果计算 SVD 维度所用的数据与训练和测试预测模型所用的数据完全不重叠，结论是否依然成立？为此，我们将电影与人格数据集中各部电影的关键词向量投影到另一组 100 个潜在维度上，得到另一组降维后的关键词向量，再用它们重复分析。为求得这些维度，我们从截至 2018 年 IMDb 上投票数最多的 10,000 部长片中剔除电影与人格数据集已收录的影片，对其余影片的关键词矩阵作奇异值分解。<sup id="fnref3"><a href="#fn3-09567976261498023">3</a></sup>在这一设定下，我们的结论仍然成立（见[表 S5](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)）。

### 研究 1b　研究结果能否推广到其他参与者、其他电影和其他偏好测量方法

研究 1b 是一项预注册的在线实验（<i>N</i> = 1,018）。我们另取一组样本，选用上映时间较近、受欢迎程度较低的电影，并采用 Facebook 点赞以外的方式测量偏好，以检验研究 1a 依据电影内容所作的人格预测，能否在参与者按个人喜好选片时得到印证。具体而言，群体层面的模型预测，有些影片对高开放性人群和低开放性人群的吸引力有所不同。我们考察的是，开放性不同的参与者对这些影片的偏好是否也呈现出系统性差异。为此，我们用研究 1a 的模型为原训练数据未收录的影片预测影迷群体人格剖面（AFPP），再从中选出若干对影片。每对影片类型相同、质量相近，但模型预测两者会吸引开放性水平不同的观众。参与者看过影片的海报和预告片后，通过选择影片和给预告片评分来表达自己的偏好。

#### 材料与方法

##### 预测另一批电影的影迷人格

我们用研究 1a 的模型，另为原电影与人格数据集未收录的 9,067 部电影预测了影迷群体人格剖面。这批电影取自 IMDb 上截至 2018 年评分人数最多的 10,000 部电影，其中已收录于电影与人格数据集的影片和没有关键词的影片均已剔除。我们已将这些预测结果公开（<https://osf.io/72rsp/>），以便今后的研究考察在不同的影片样本和情境中，依据电影内容所作的人格预测有多稳健，又有何实际用途。

##### 选取实验用影片

我们从上述 9,067 部电影中预先选出四对影片，均在 2012 年以后上映，每部影片在 IMDb 上的评分人数均不足 50,000 人（相比之下，电影与人格数据集中的影片平均每部有超过 250,000 名用户评分）。每对影片在 IMDb 上的类型划分完全相同（例如，两部影片都归入喜剧和剧情两个类别，且均无其他类别），质量评分也相近（满分 10 分，相差不足 1 分）。不过，根据关键词模型的预测，每对影片中有一部对开放性较高的人更有吸引力，另一部则会吸引开放性处于平均水平的人。我们选择开放性作为考察的特质，是因为研究 1a 表明，在各项特质中，开放性最难凭影片类型来预测（见[图 3](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig3-09567976261498023)）。[补充材料](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)中的[表 S6](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)列出了研究中所用的各对影片及其特征。

##### 行为任务

我们从四对影片中为每位参与者随机抽取一对。参与者在知情同意后，按随机顺序看了这两部影片的海报、IMDb 上的文字简介和预告片。（每支预告片长约 2 分 30 秒，YouTube 链接见[表 S6](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)。）我们请参与者按 5 星制为每支预告片打分，表明自己有多喜欢它，并回答此前是否看过两部电影中的任何一部，以及更想看哪一部（也可以不作选择）。随后，参与者填写了大五人格量表第二版（BFI-2，[Soto & John, 2017](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr29-09567976261498023)），并报告了自己的性别和年龄。任务约需 10 分钟，每位参与者获得 1.25 美元的报酬。

##### 样本与排除标准

我们通过 Prolific Academic 平台招募了 1,200 名居住在美国、年龄在 19 至 61 岁之间的参与者。我们在预算允许的范围内尽量扩大了样本量。按这一样本量，在 α = .05 的显著性水平下进行双侧检验，对于小至 <i>f</i>² = 0.1 的效应，统计功效可达 90%。参与者须勾选方框确认自己并非机器人，并正确回答一道注意力检查题，方能开始作答。未完成问卷的参与者以及自述此前看过其中任一部影片的参与者均不纳入分析。本研究经宾夕法尼亚大学机构审查委员会批准，所有参与者均已知情同意。

##### 统计分析

与研究 1a 一样，我们在分析前将参与者的大五人格得分标准化。为减小人格得分中极端值的影响，我们按预注册方案，以均值上下各 2.5 个标准差（<i>SD</i>）为界，对超出这一范围的大五人格得分作缩尾处理。作为补充的稳健性检验，我们还报告了未经缩尾处理时的效应估计值。

我们主要关注的因变量是选片结果，用一个二元指标表示。参与者若选择了预计会吸引高开放性观众的影片（下称高开放性影片），则记为 1，其余情形（即选择了低开放性影片，或对两部影片没有偏好）记为 0。为检验参与者的开放性与选片结果之间的关系，我们以选片结果为因变量，以参与者的开放性为自变量，进行逻辑回归分析，并控制性别、年龄以及影片配对的固定效应。为进一步检验结果的稳健性，我们还报告了控制大五人格其余四项特质的模型，以及剔除对两部影片没有偏好的参与者之后的模型。

为量化开放性与参与者给预告片所打分数之间的关系，我们分别以高开放性影片和低开放性影片的预告片评分为因变量，采用与选片分析相同的解释变量，进行线性回归分析。为了直观地呈现结果，我们又按参与者的开放性得分将样本分为五等份，绘图展示各组在行为表现上的差异。

##### 预注册

在收集数据之前，我们已在 OSF 上注册了[实验和分析方案](https://bit.ly/3rIHFvZ)。我们遵循了预注册方案，另以不同的模型设定检验了结果的稳健性。

##### 数据与代码的获取

本研究的 OSF 页面提供数据和代码。

#### 结果

[图 S5](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)展示了参与者各项大五人格特质的分布。按预注册的排除标准筛选后，共有 1,018 名参与者纳入主要分析（平均年龄为 31.4 岁，<i>SD</i> = 4.6 岁，其中 584 人为女性，15 人为非二元性别者）。[图 S6](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)展示了选片结果和预告片评分的分布。

我们先用逻辑回归模型，根据参与者的开放性得分预测其选片结果，并控制年龄和性别（[表 1](https://journals.sagepub.com/doi/10.1177/09567976261498023#table1-09567976261498023) 的 A、B 两列）。如我们所料，开放性的效应显著，β = 0.17，95% 置信区间为 [0.04, 0.30]，<i>t</i>(1010) = 2.61，<i>p</i> < .01。这意味着开放性每提高 1 个标准差，选择高开放性影片的胜算便增加 19%。在控制了大五人格的其余四项特质后，以及在我们检验过的其他所有模型设定下，这一效应依然成立（[表 S7](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)）。[图 4a](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig4-09567976261498023)按开放性得分将参与者分成五等份，直观地展示了这一效应。得分较高的几组参与者更有可能选择高开放性影片，得分较低的几组参与者选择这类影片的可能性则较小。

<style>
.markdown-body .film-results {max-width:100%; overflow-x:auto; margin:0 0 1.2em; scrollbar-width:thin;}
.markdown-body .film-results table {display:table; width:100%; margin:0; min-width:44rem; font-variant-numeric:tabular-nums; border-collapse:collapse}
.markdown-body .film-results th,.markdown-body .film-results td {padding:.58em .75em; border-color:var(--border,#657486); text-align:center; vertical-align:middle}
.markdown-body .film-results th {font-weight:600}
.markdown-body .film-results tbody th {width:20%;text-align:left}
.markdown-body .film-results tbody td {white-space:nowrap}
.markdown-body .film-keywords table {min-width:46rem; table-layout:fixed}
.markdown-body .film-keywords tbody td {white-space:normal; text-align:left; vertical-align:top}
.markdown-body .film-keywords small {display:inline-block; font-size:.88em; opacity:.86; line-height:1.35; overflow-wrap:anywhere}
.markdown-body .film-results tbody tr:hover td {box-shadow:inset 0 0 0 50em rgba(128,148,178,.08)}
.markdown-body p a {overflow-wrap:anywhere}
.markdown-body a[id^="bibr"],.markdown-body a[id^="fn"] {scroll-margin-top:2em}
</style>

**表 1　研究 1b 的回归结果**

<div id="table1-09567976261498023" class="film-results" tabindex="0" role="region" aria-label="表 1　研究 1b 的回归结果">
<table>
<thead>
<tr><th colspan="7">因变量</th></tr>
<tr><th></th><th colspan="2" scope="colgroup">选片结果</th><th colspan="2" scope="colgroup">高开放性影片预告片评分</th><th colspan="2" scope="colgroup">低开放性影片预告片评分</th></tr>
<tr><th></th><th colspan="2" scope="colgroup">逻辑回归</th><th colspan="2" scope="colgroup">OLS 回归</th><th colspan="2" scope="colgroup">OLS 回归</th></tr>
<tr><th></th><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">D</th><th scope="col">E</th><th scope="col">F</th></tr>
</thead>
<tbody>
<tr><th scope="row">开放性</th><td>0.170<a href="https://journals.sagepub.com/doi/10.1177/09567976261498023#table-fn2-09567976261498023"><sup>&#42;&#42;&#42;</sup></a><br>(0.065)</td><td>0.139<a href="https://journals.sagepub.com/doi/10.1177/09567976261498023#table-fn2-09567976261498023"><sup>&#42;&#42;</sup></a><br>(0.068)</td><td>0.140<a href="https://journals.sagepub.com/doi/10.1177/09567976261498023#table-fn2-09567976261498023"><sup>&#42;&#42;&#42;</sup></a><br>(0.037)</td><td>0.107<a href="https://journals.sagepub.com/doi/10.1177/09567976261498023#table-fn2-09567976261498023"><sup>&#42;&#42;&#42;</sup></a><br>(0.039)</td><td>−0.041<br>(0.040)</td><td>−0.092<a href="https://journals.sagepub.com/doi/10.1177/09567976261498023#table-fn2-09567976261498023"><sup>&#42;&#42;</sup></a><br>(0.041)</td></tr>
<tr><th scope="row">是否控制大五人格的其余四项特质</th><td>否</td><td>是</td><td>否</td><td>是</td><td>否</td><td>是</td></tr>
<tr><th scope="row">观测数</th><td>1,018</td><td>1,018</td><td>1,018</td><td>1,018</td><td>1,018</td><td>1,018</td></tr>
<tr><th scope="row">对数似然值</th><td>−695.5</td><td>−687.6</td><td>−1,600.1</td><td>−1,593.9</td><td>−1,670.5</td><td>−1,653.1</td></tr>
<tr><th scope="row">赤池信息准则</th><td>1,407.1</td><td>1,399.2</td><td>3,216.1</td><td>3,211.9</td><td>3,356.9</td><td>3,330.1</td></tr>
</tbody>
</table>
</div>

注　各回归模型以电影偏好的测量指标为结果变量，以开放性水平（<i>z</i> 分数）和控制变量为探索性变量。所有模型均控制了性别、年龄和影片配对的固定效应。括号内为标准误。OLS 指普通最小二乘法。

<sup>&#42;&#42;</sup> <i>p</i> < .05。<sup>&#42;&#42;&#42;</sup> <i>p</i> < .01。

[在原文中查看图 4](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig4-09567976261498023)

<a id="fig4-09567976261498023"></a>**图 4　研究 1b 的结果。** 样本按开放性得分分为五等份，图（a）显示各组中选择高开放性影片的参与者所占的比例（第 1 组得分最低，第 5 组最高）。图（b）显示各组对高开放性影片预告片的平均评分（最高为五星）。误差线表示 95% 置信区间。

接着，我们用普通最小二乘法估计回归模型，以量化参与者的开放性与其预告片评分之间的关系（[表 1](https://journals.sagepub.com/doi/10.1177/09567976261498023#table1-09567976261498023) 的 C 至 F 列）。如我们所料，开放性与高开放性影片的预告片评分呈正相关，β = 0.14，95% 置信区间为 [0.07, 0.21]，<i>t</i>(1010) = 3.74，<i>p</i> < .0002。开放性与低开放性影片的预告片评分呈负相关，但未达到统计显著水平，β = −0.04，95% 置信区间为 [−0.12, 0.04]，<i>t</i>(1010) = −1.01，<i>p</i> > .31。控制了大五人格的其余四项特质后，这一关系便达到统计显著水平，β = −0.09，95% 置信区间为 [−0.17, −0.01]，<i>t</i>(1010) = −2.22，<i>p</i> < .03。[图 4b](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig4-09567976261498023)直观地展示了这一效应。在按开放性得分划分的五组中，与得分较低的几组相比，得分较高的几组给高开放性影片预告片打的分数更高。控制大五人格的其余四项特质后，以及在我们检验过的其他所有模型设定下，这些效应依然成立（[表 S8](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)）。

### 研究 2　电影内容特征与影迷人格的对应关系

研究 2 探讨电影内容与影迷人格之间的联系是如何形成的。我们先考察了电影的一般特征（类型、影迷群体人口统计特征及元数据）与影迷群体人格剖面之间的对应关系，并依据以往的研究解释所得结果。随后，我们通过文本分析，量化不同心理主题在电影中的呈现程度，考察这些主题以及各个情节关键词与人格维度之间的联系。

#### 材料与方法

##### 测量指标

除去语言和国家这两项元数据，研究 2 采用的数据结构与研究 1 相同（见[图 1](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig1-09567976261498023)）。我们排除了这两个变量，因为与预测相比，这部分分析更侧重借助线性回归模型中各变量的权重来解释结果。在我们的数据集中，语言和国家都采用虚拟变量编码，在简单回归中会导致过拟合。

##### 数据获取

数据和代码可在[本研究的 OSF 页面](https://bit.ly/2IgijkS)获取。

#### 统计分析

##### 估计影迷群体人格与元数据、人口统计特征及电影类型之间的关联

我们分别以电影与人格数据集中影迷群体人格剖面（AFPP）的五个维度为因变量，估计了五个普通最小二乘（OLS）回归模型。所有模型都以各部电影的影迷群体人口统计特征（AFDP）的各个维度（年龄、性别、伴侣关系状况）、元数据变量和电影类型为解释变量。为处理多重假设检验问题，我们采用邦费罗尼（Bonferroni）校正，将统计显著性水平 α 设为 0.05/31，其中 31 是每个模型中解释变量的个数。由于大多数电影分属多种类型，我们可以把类型向量的所有维度都纳入模型而不引入共线性。每个类型维度的回归系数都可理解为，与没有类型信息的电影相比，属于该类型的电影在相应 AFPP 维度上的得分差异。

##### 估计影迷群体人格与单个情节关键词之间的关联

我们将 IMDb 上最常见的 1,000 个关键词投影到降维后的 100 维关键词空间中，将第 <i>k</i> 个关键词在奇异值分解（SVD）所得的第 <i>d</i> 个维度上的载荷记为 <i>L</i><sub><i>k,d</i></sub>。接着，我们按研究 1a 所述的方法拟合 LASSO 回归模型，在控制所有 AFDP 变量和元数据变量的条件下，用这些降维后的关键词向量预测电影与人格数据集中全部影片的 AFPP。我们将第 <i>d</i> 个维度与特质 <i>t</i> 对应的回归系数记为 <i>βb</i><sub><i>d,t</i></sub>，用下式量化每种人格特质 <i>t</i> 与关键词 <i>k</i> 之间的关系。

<div id="equation1" style="text-align:center;overflow-x:auto;padding:0.55em 0 1.2em" role="math" aria-label="公式 1，β 零 t，加上 d 从 1 至 100 的 β d t 与 L k d 的乘积之和">
<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" style="font-size:1.08rem">
  <mstyle displaystyle="true">
    <msub><mi>β</mi><mrow><mn>0</mn><mo>,</mo><mi>t</mi></mrow></msub><mo>+</mo>
    <munderover><mo>∑</mo><mrow><mi>d</mi><mo>=</mo><mn>1</mn></mrow><mn>100</mn></munderover>
    <msub><mi>β</mi><mrow><mi>d</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>⋅</mo>
    <msub><mi>L</mi><mrow><mi>k</mi><mo>,</mo><mi>d</mi></mrow></msub><mo>.</mo>
  </mstyle>
</math>　（1）
</div>

从概念上说，假如一部电影只有一个关键词 <i>k</i>，那么上述关系所表示的，就是这部电影在特质 <i>t</i> 上的预测得分。例如，外倾性与关键词“朋友”之间的联系，反映的是当“朋友”成为界定一部电影的唯一关键词时，该片影迷的预期外倾性水平。

##### 影迷群体人格与电影心理主题之间的关联

我们估计了每部电影的情节关键词与“语言探究与词频统计”（LIWC）中 33 个词汇类别的关联程度。<sup id="fnref4"><a href="#fn4-09567976261498023">4</a></sup> LIWC 是一种语言分析程序，常用于研究语言与包括人格在内的心理变量之间的关系（例如 [Yarkoni, 2010](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr37-09567976261498023)）。我们通过计算一部电影的情节关键词与 LIWC 词典中各词的语义相似度，来估计这些关联。为此，我们先用 word2vec 为每部电影的各个情节关键词生成 300 维词嵌入向量（[Mikolov et al., 2013](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr20-09567976261498023)），再将所有关键词的向量取平均，得到一个代表该片的 300 维向量。随后，我们将这部电影与某一 LIWC 类别中各词的相似度相加，由此计算每部电影与每个 LIWC 类别之间的余弦相似度。最后，我们以电影为单位，在控制 AFDP 各维度和元数据变量后，计算 LIWC 各类别与 AFPP 各维度之间的线性偏相关，以估计两者的联系。为处理多重假设检验问题，我们采用邦费罗尼校正，将每个系数的显著性检验水平 α 设为 0.05/33，其中 33 是针对每种特质计算的偏相关系数的个数。

#### 结果

##### 影迷群体人格与元数据、人口统计特征及电影类型之间的关系

我们分别以各部电影在 AFPP 五个维度上的得分为因变量，以相应的元数据、AFDP 和电影类型为解释变量，估计了五个 OLS 回归模型。[图 5](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig5-09567976261498023)列出了标准化回归系数，经邦费罗尼校正后达到 <i>p</i> < .05 显著性水平的系数以粗体标出（回归结果见[表 S9 和表 S10](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)）。结果显示，电影的各项属性与影迷人格之间的关联各有其特点。

[在原文中查看图 5](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig5-09567976261498023)

<a id="fig5-09567976261498023"></a>**图 5　电影特征与影迷人格之间的关系。** 图中用五个回归模型的标准化系数来估计这些关系，各模型以 AFPP 的一个维度为因变量（见[表 S9](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)）。解释变量包括电影类型、影迷群体人口统计特征及元数据。校正后 <i>p</i> 值达到 .05 显著性水平的系数以粗体标出。ROI 代表投资回报率，AFPP 代表影迷群体人格剖面，AFDP 代表影迷群体人口统计特征。

我们发现了电影的一般特征（以元数据变量量化）与人格维度之间的若干新联系。评分较高、票房收入较低的电影更受开放性高的人喜爱。这与开放性高的人审美较为敏锐、认知需求和求异需求较强的发现相符（[Dollinger, 2003](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr5-09567976261498023)）。另一方面，票房收入较高的电影，其影迷在与从众有关的几项特质（[Roccas et al., 2002](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr26-09567976261498023)），即尽责性、宜人性和外倾性上，得分也较高。

在比较不同电影时，我们还发现了人格维度与人口统计因素之间的联系。AFPP 与年龄之间的关联模式，与个体进入成年期后大五人格特质通常呈现的变化轨迹相似（[Soto et al., 2011](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr30-09567976261498023)）。其中最引人注目的是，较年长的人喜欢的电影，影迷的尽责性也较高。年龄与开放性之间的正向关联较弱，与神经质之间则呈负向关联。

有七种电影类型与人格维度显著相关，每种类型与大五人格特质之间的关联模式都各具特点（见[图 5](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig5-09567976261498023)及[表 S9、S10](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)）。多数效应量处于较小至中等的范围。估计电影类型与人格的这些关联时，我们控制了 AFDP（如性别构成），因此这些关联反映了人口统计构成以外的差异。与人格关联最强的是对体育片的偏好，而以往关于人格与电影偏好的研究尚未考察过这种偏好。犯罪片影迷的外倾性得分较高，宜人性得分较低。科幻片和奇幻片的影迷往往开放性得分较高，外倾性和尽责性得分较低，而恐怖片影迷的神经质得分较高，宜人性和外倾性得分较低。在讨论部分，我们将结合以往的人格研究进一步解释这些发现。

##### 电影主题、概念与影迷人格之间的联系

[图 6](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig6-09567976261498023)展示了以电影为单位计算的 AFPP 各维度与本研究所考察的心理主题之间的相关性（更详尽的结果见[表 S11](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)）。[表 2](https://journals.sagepub.com/doi/10.1177/09567976261498023#table2-09567976261498023)和[表 3](https://journals.sagepub.com/doi/10.1177/09567976261498023#table3-09567976261498023)分别列出对大五人格各维度正向和负向预测作用最强的 20 个关键词。我们计算了大五人格特质与 33 个心理主题之间共 165 个相关系数。经邦费罗尼校正后，仍有 66 个（40%）在 α 为 .05 的水平上达到统计显著，55 个（33%）在 .01 的水平上达到显著。我们观察到的相关性有些不易解释，但从总体上看，电影内容与影迷的心理倾向相契合。

[在原文中查看图 6](https://journals.sagepub.com/doi/10.1177/09567976261498023#fig6-09567976261498023)

<a id="fig6-09567976261498023"></a>**图 6　电影主题与影迷群体人格之间的关系。** 我们控制 AFDP 和元数据后，通过偏相关估计这些关系。图中仅列出部分相关系数。全部相关系数及其显著性见[表 S11](https://journals.sagepub.com/doi/10.1177/09567976261498023#supplementary-materials)。AFDP 代表影迷群体人口统计特征，Anx 代表焦虑，Bio 代表生物学范畴，LIWC 代表语言探究与词频统计。

**表 2　对大五人格各维度正向预测作用最强的 20 个关键词**

<div id="table2-09567976261498023" class="film-results film-keywords" tabindex="0" role="region" aria-label="表 2　大五人格正向预测关键词">
<table>
<thead><tr><th scope="col">开放性</th><th scope="col">尽责性</th><th scope="col">外倾性</th><th scope="col">宜人性</th><th scope="col">神经质</th></tr></thead>
<tbody>
<tr><td>骷髅<wbr>（76%）<br><small lang="en">skeleton</small></td><td>爱情<wbr>（69%）<br><small lang="en">love</small></td><td>约会<wbr>（78%）<br><small lang="en">dating</small></td><td>爱情<wbr>（59%）<br><small lang="en">love</small></td><td>骷髅<wbr>（70%）<br><small lang="en">skeleton</small></td></tr>
<tr><td>超现实主义<wbr>（76%）<br><small lang="en">surrealism</small></td><td>坠入爱河<wbr>（67%）<br><small lang="en">falling-in-love</small></td><td>分手<wbr>（75%）<br><small lang="en">break-up</small></td><td>约会<wbr>（58%）<br><small lang="en">dating</small></td><td>精神失常<wbr>（66%）<br><small lang="en">insanity</small></td></tr>
<tr><td>城堡<wbr>（74%）<br><small lang="en">castle</small></td><td>赤膊男子<wbr>（66%）<br><small lang="en">bare-chested-male</small></td><td>挚友<wbr>（75%）<br><small lang="en">best-friend</small></td><td>动作英雄<wbr>（57%）<br><small lang="en">action-hero</small></td><td>尖叫<wbr>（66%）<br><small lang="en">screaming</small></td></tr>
<tr><td>雕像<wbr>（74%）<br><small lang="en">statue</small></td><td>婚礼<wbr>（66%）<br><small lang="en">wedding</small></td><td>刑满释放者<wbr>（74%）<br><small lang="en">ex-convict</small></td><td>坠入爱河<wbr>（57%）<br><small lang="en">falling-in-love</small></td><td>黑暗<wbr>（66%）<br><small lang="en">darkness</small></td></tr>
<tr><td>通奸<wbr>（73%）<br><small lang="en">adultery</small></td><td>前男女友关系<wbr>（65%）<br><small lang="en">ex-boyfriend-ex-girlfriend-relationship</small></td><td>前男女友关系<wbr>（74%）<br><small lang="en">ex-boyfriend-ex-girlfriend-relationship</small></td><td>麦克风<wbr>（57%）<br><small lang="en">microphone</small></td><td>邪恶<wbr>（66%）<br><small lang="en">evil</small></td></tr>
<tr><td>钥匙<wbr>（73%）<br><small lang="en">key</small></td><td>浓密的胸毛<wbr>（65%）<br><small lang="en">hairy-chest</small></td><td>脱衣舞俱乐部<wbr>（73%）<br><small lang="en">strip-club</small></td><td>硬汉<wbr>（57%）<br><small lang="en">tough-guy</small></td><td>火炬<wbr>（66%）<br><small lang="en">torch</small></td></tr>
<tr><td>幻觉<wbr>（72%）<br><small lang="en">hallucination</small></td><td>性交时接吻<wbr>（65%）<br><small lang="en">kissing-while-having-sex</small></td><td>腐败警察<wbr>（72%）<br><small lang="en">corrupt-cop</small></td><td>遭到解雇<wbr>（57%）<br><small lang="en">fired-from-the-job</small></td><td>恶魔<wbr>（66%）<br><small lang="en">demon</small></td></tr>
<tr><td>婚外情<wbr>（71%）<br><small lang="en">extramarital-affair</small></td><td>联邦调查局探员<wbr>（64%）<br><small lang="en">fbi-agent</small></td><td>坠入爱河<wbr>（72%）<br><small lang="en">falling-in-love</small></td><td>前男女友关系<wbr>（57%）<br><small lang="en">ex-boyfriend-ex-girlfriend-relationship</small></td><td>怪物<wbr>（66%）<br><small lang="en">monster</small></td></tr>
<tr><td>倒放镜头<wbr>（71%）<br><small lang="en">reverse-footage</small></td><td>求婚<wbr>（64%）<br><small lang="en">marriage-proposal</small></td><td>定格镜头<wbr>（71%）<br><small lang="en">freeze-frame</small></td><td>乐队<wbr>（57%）<br><small lang="en">band</small></td><td>毁容<wbr>（65%）<br><small lang="en">disfigurement</small></td></tr>
<tr><td>邪典导演<wbr>（71%）<br><small lang="en">cult-director</small></td><td>伊利诺伊州芝加哥<wbr>（63%）<br><small lang="en">chicago-illinois</small></td><td>大男子主义<wbr>（71%）<br><small lang="en">machismo</small></td><td>道歉<wbr>（57%）<br><small lang="en">apology</small></td><td>超自然力量<wbr>（65%）<br><small lang="en">supernatural-power</small></td></tr>
<tr><td>不忠<wbr>（71%）<br><small lang="en">infidelity</small></td><td>联邦调查局<wbr>（63%）<br><small lang="en">fbi</small></td><td>床上性爱<wbr>（71%）<br><small lang="en">sex-in-bed</small></td><td>吉他<wbr>（56%）<br><small lang="en">guitar</small></td><td>自残<wbr>（65%）<br><small lang="en">self-mutilation</small></td></tr>
<tr><td>感情不忠<wbr>（71%）<br><small lang="en">unfaithfulness</small></td><td>角色说“我爱你”<wbr>（63%）<br><small lang="en">character-says-i-love-you</small></td><td>脱衣舞者<wbr>（70%）<br><small lang="en">stripper</small></td><td>拳斗<wbr>（56%）<br><small lang="en">fistfight</small></td><td>大鼠<wbr>（64%）<br><small lang="en">rat</small></td></tr>
<tr><td>梦境段落<wbr>（70%）<br><small lang="en">dream-sequence</small></td><td>女上位<wbr>（63%）<br><small lang="en">woman-on-top</small></td><td>比基尼<wbr>（70%）<br><small lang="en">bikini</small></td><td>唱歌<wbr>（56%）<br><small lang="en">singing</small></td><td>死而复生<wbr>（64%）<br><small lang="en">back-from-the-dead</small></td></tr>
<tr><td>异兽<wbr>（70%）<br><small lang="en">creature</small></td><td>约会<wbr>（63%）<br><small lang="en">dating</small></td><td>健身房<wbr>（70%）<br><small lang="en">gym</small></td><td>分手<wbr>（56%）<br><small lang="en">break-up</small></td><td>幽灵<wbr>（64%）<br><small lang="en">ghost</small></td></tr>
<tr><td>精神失常<wbr>（70%）<br><small lang="en">insanity</small></td><td>比基尼<wbr>（63%）<br><small lang="en">bikini</small></td><td>年长女性与年轻男性的恋情<wbr>（70%）<br><small lang="en">older-woman-younger-man-relationship</small></td><td>棒球<wbr>（56%）<br><small lang="en">baseball</small></td><td>变形<wbr>（64%）<br><small lang="en">transformation</small></td></tr>
<tr><td>命运<wbr>（70%）<br><small lang="en">destiny</small></td><td>前夫与前妻的关系<wbr>（63%）<br><small lang="en">ex-husband-ex-wife-relationship</small></td><td>汽车旅馆<wbr>（70%）<br><small lang="en">motel</small></td><td>歌曲<wbr>（56%）<br><small lang="en">song</small></td><td>异兽<wbr>（64%）<br><small lang="en">creature</small></td></tr>
<tr><td>剑<wbr>（70%）<br><small lang="en">sword</small></td><td>交火<wbr>（63%）<br><small lang="en">shootout</small></td><td>调情<wbr>（70%）<br><small lang="en">flirting</small></td><td>鲜花<wbr>（56%）<br><small lang="en">flowers</small></td><td>毒药<wbr>（63%）<br><small lang="en">poison</small></td></tr>
<tr><td>毒药<wbr>（70%）<br><small lang="en">poison</small></td><td>棒球<wbr>（63%）<br><small lang="en">baseball</small></td><td>朋友<wbr>（70%）<br><small lang="en">friend</small></td><td>计算机<wbr>（56%）<br><small lang="en">computer</small></td><td>贯穿身体<wbr>（63%）<br><small lang="en">impalement</small></td></tr>
<tr><td>录音<wbr>（70%）<br><small lang="en">recording</small></td><td>半自动手枪<wbr>（62%）<br><small lang="en">semiautomatic-pistol</small></td><td>友谊<wbr>（70%）<br><small lang="en">friendship</small></td><td>进食<wbr>（56%）<br><small lang="en">eating</small></td><td>斩首<wbr>（63%）<br><small lang="en">decapitation</small></td></tr>
<tr><td>魔法<wbr>（70%）<br><small lang="en">magic</small></td><td>分手<wbr>（62%）<br><small lang="en">break-up</small></td><td>毒贩<wbr>（70%）<br><small lang="en">drug-dealer</small></td><td>武术<wbr>（56%）<br><small lang="en">martial-arts</small></td><td>尖叫声<wbr>（63%）<br><small lang="en">scream</small></td></tr>
</tbody>
</table>
</div>

注　假定一部电影只有表中这一个关键词，括号中的百分数表示该片相应人格特质的预测得分在电影与人格数据集的全部影片中所处的百分位。例如，一部电影若只有“超现实主义”这一个关键词，其开放性得分预计会高于数据集中 76% 的电影。

**表 3　对大五人格各维度负向预测作用最强的 20 个关键词**

<div id="table3-09567976261498023" class="film-results film-keywords" tabindex="0" role="region" aria-label="表 3　大五人格负向预测关键词">
<table>
<thead><tr><th scope="col">开放性</th><th scope="col">尽责性</th><th scope="col">外倾性</th><th scope="col">宜人性</th><th scope="col">神经质</th></tr></thead>
<tbody>
<tr><td>爱情<wbr>（30%）<br><small lang="en">love</small></td><td>骷髅<wbr>（34%）<br><small lang="en">skeleton</small></td><td>骷髅<wbr>（16%）<br><small lang="en">skeleton</small></td><td>自残<wbr>（30%）<br><small lang="en">self-mutilation</small></td><td>乌兹冲锋枪<wbr>（31%）<br><small lang="en">uzi</small></td></tr>
<tr><td>比基尼<wbr>（31%）<br><small lang="en">bikini</small></td><td>超现实主义<wbr>（37%）<br><small lang="en">surrealism</small></td><td>怪物<wbr>（22%）<br><small lang="en">monster</small></td><td>血腥场面<wbr>（31%）<br><small lang="en">gore</small></td><td>交火<wbr>（32%）<br><small lang="en">shootout</small></td></tr>
<tr><td>棒球<wbr>（32%）<br><small lang="en">baseball</small></td><td>城堡<wbr>（37%）<br><small lang="en">castle</small></td><td>大鼠<wbr>（23%）<br><small lang="en">rat</small></td><td>浑身是血<wbr>（31%）<br><small lang="en">covered-in-blood</small></td><td>消声器<wbr>（32%）<br><small lang="en">silencer</small></td></tr>
<tr><td>坠入爱河<wbr>（32%）<br><small lang="en">falling-in-love</small></td><td>精神失常<wbr>（37%）<br><small lang="en">insanity</small></td><td>幽灵<wbr>（24%）<br><small lang="en">ghost</small></td><td>精神失常<wbr>（31%）<br><small lang="en">insanity</small></td><td>半自动手枪<wbr>（34%）<br><small lang="en">semiautomatic-pistol</small></td></tr>
<tr><td>赤膊男子<wbr>（32%）<br><small lang="en">bare-chested-male</small></td><td>邪典导演<wbr>（39%）<br><small lang="en">cult-director</small></td><td>超自然力量<wbr>（24%）<br><small lang="en">supernatural-power</small></td><td>死亡<wbr>（31%）<br><small lang="en">death</small></td><td>多方持枪对峙<wbr>（35%）<br><small lang="en">mexican-standoff</small></td></tr>
<tr><td>浓密的胸毛<wbr>（35%）<br><small lang="en">hairy-chest</small></td><td>雕像<wbr>（39%）<br><small lang="en">statue</small></td><td>死而复生<wbr>（24%）<br><small lang="en">back-from-the-dead</small></td><td>割喉<wbr>（32%）<br><small lang="en">throat-slitting</small></td><td>飞车追逐<wbr>（35%）<br><small lang="en">car-chase</small></td></tr>
<tr><td>伊利诺伊州芝加哥<wbr>（35%）<br><small lang="en">chicago-illinois</small></td><td>怪物<wbr>（39%）<br><small lang="en">monster</small></td><td>死亡<wbr>（24%）<br><small lang="en">death</small></td><td>女性正面裸体<wbr>（32%）<br><small lang="en">female-frontal-nudity</small></td><td>机枪<wbr>（35%）<br><small lang="en">machine-gun</small></td></tr>
<tr><td>婚礼<wbr>（36%）<br><small lang="en">wedding</small></td><td>异兽<wbr>（40%）<br><small lang="en">creature</small></td><td>精神失常<wbr>（24%）<br><small lang="en">insanity</small></td><td>地下室<wbr>（32%）<br><small lang="en">basement</small></td><td>枪战<wbr>（35%）<br><small lang="en">gunfight</small></td></tr>
<tr><td>联邦调查局探员<wbr>（36%）<br><small lang="en">fbi-agent</small></td><td>幻觉<wbr>（40%）<br><small lang="en">hallucination</small></td><td>科学家<wbr>（26%）<br><small lang="en">scientist</small></td><td>黑暗<wbr>（32%）<br><small lang="en">darkness</small></td><td>狙击步枪<wbr>（35%）<br><small lang="en">sniper-rifle</small></td></tr>
<tr><td>事故<wbr>（36%）<br><small lang="en">accident</small></td><td>钥匙<wbr>（40%）<br><small lang="en">key</small></td><td>恶魔<wbr>（26%）<br><small lang="en">demon</small></td><td>乱伦<wbr>（32%）<br><small lang="en">incest</small></td><td>AK-47<wbr>（35%）<br><small lang="en">ak-47</small></td></tr>
<tr><td>约会<wbr>（37%）<br><small lang="en">dating</small></td><td>魔法<wbr>（41%）<br><small lang="en">magic</small></td><td>异兽<wbr>（26%）<br><small lang="en">creature</small></td><td>尸体<wbr>（33%）<br><small lang="en">corpse</small></td><td>卧底<wbr>（35%）<br><small lang="en">undercover</small></td></tr>
<tr><td>交火<wbr>（37%）<br><small lang="en">shootout</small></td><td>邪典电影<wbr>（41%）<br><small lang="en">cult-film</small></td><td>自残<wbr>（27%）<br><small lang="en">self-mutilation</small></td><td>杀死动物<wbr>（33%）<br><small lang="en">killing-an-animal</small></td><td>脱衣舞俱乐部<wbr>（35%）<br><small lang="en">strip-club</small></td></tr>
<tr><td>半自动手枪<wbr>（37%）<br><small lang="en">semiautomatic-pistol</small></td><td>收音机<wbr>（41%）<br><small lang="en">radio</small></td><td>实验室<wbr>（27%）<br><small lang="en">laboratory</small></td><td>骷髅<wbr>（33%）<br><small lang="en">skeleton</small></td><td>大男子主义<wbr>（35%）<br><small lang="en">machismo</small></td></tr>
<tr><td>联邦调查局<wbr>（37%）<br><small lang="en">fbi</small></td><td>毁容<wbr>（41%）<br><small lang="en">disfigurement</small></td><td>超现实主义<wbr>（27%）<br><small lang="en">surrealism</small></td><td>鲜血飞溅<wbr>（33%）<br><small lang="en">blood-splatter</small></td><td>防弹衣<wbr>（35%）<br><small lang="en">bulletproof-vest</small></td></tr>
<tr><td>床上性爱<wbr>（37%）<br><small lang="en">sex-in-bed</small></td><td>倒放镜头<wbr>（41%）<br><small lang="en">reverse-footage</small></td><td>撤离<wbr>（27%）<br><small lang="en">evacuation</small></td><td>肢体残损<wbr>（33%）<br><small lang="en">mutilation</small></td><td>警方交火<wbr>（36%）<br><small lang="en">police-shootout</small></td></tr>
<tr><td>警方交火<wbr>（37%）<br><small lang="en">police-shootout</small></td><td>勇气<wbr>（41%）<br><small lang="en">bravery</small></td><td>自我牺牲<wbr>（27%）<br><small lang="en">self-sacrifice</small></td><td>邪恶<wbr>（33%）<br><small lang="en">evil</small></td><td>脱衣舞者<wbr>（36%）<br><small lang="en">stripper</small></td></tr>
<tr><td>性交时接吻<wbr>（38%）<br><small lang="en">kissing-while-having-sex</small></td><td>成长<wbr>（41%）<br><small lang="en">coming-of-age</small></td><td>梦境段落<wbr>（27%）<br><small lang="en">dream-sequence</small></td><td>血<wbr>（33%）<br><small lang="en">blood</small></td><td>特警队<wbr>（36%）<br><small lang="en">swat-team</small></td></tr>
<tr><td>特警队<wbr>（38%）<br><small lang="en">swat-team</small></td><td>唱机<wbr>（41%）<br><small lang="en">record-player</small></td><td>毒药<wbr>（27%）<br><small lang="en">poison</small></td><td>刺伤<wbr>（34%）<br><small lang="en">stabbing</small></td><td>汽车爆炸<wbr>（36%）<br><small lang="en">exploding-car</small></td></tr>
<tr><td>隔着衣服可见乳头<wbr>（38%）<br><small lang="en">nipples-visible-through-clothing</small></td><td>德国的<wbr>（41%）<br><small lang="en">german</small></td><td>洞穴<wbr>（27%）<br><small lang="en">cave</small></td><td>女性背面裸体<wbr>（34%）<br><small lang="en">female-rear-nudity</small></td><td>拳斗<wbr>（36%）<br><small lang="en">fistfight</small></td></tr>
<tr><td>挚友<wbr>（38%）<br><small lang="en">best-friend</small></td><td>吸烟<wbr>（41%）<br><small lang="en">cigarette-smoking</small></td><td>溺水<wbr>（27%）<br><small lang="en">drowning</small></td><td>尖叫<wbr>（34%）<br><small lang="en">screaming</small></td><td>警方追逐<wbr>（37%）<br><small lang="en">police-chase</small></td></tr>
</tbody>
</table>
</div>

注　假定一部电影只有表中这一个关键词，括号中的百分数表示该片相应人格特质的预测得分在电影与人格数据集的全部影片中所处的百分位。例如，一部电影若只有“棒球”这一个关键词，其开放性得分预计至多高于数据集中 32% 的电影。

神经质与负面情绪、焦虑和愤怒等主题相关。在预测神经质最有力的关键词中，有“邪恶”“黑暗”和“尖叫”等，这进一步印证了上述发现。神经质还与健康、宗教和死亡等主题相关。“精神失常”“毁容”和“自残”等关键词对神经质也有很强的预测作用。这提示我们，这些关联之所以出现，可能是因为涉及心理苦痛的电影会吸引神经质较高的观众。相反，对低神经质预测作用最强的关键词，指向影片中出现的武器（“乌兹冲锋枪”“AK-47”“消声器”）和战斗人员（“狙击手”“特警队”）。这些元素通常出现在动作场面密集、主人公情绪稳定的电影中（如《碟中谍》）。这些发现提示，神经质较高的人更愿意看能映照自身负面情绪的电影，较少主动寻找能让自己暂时忘却这些情绪的电影。

开放性与负面情绪的关联同神经质与负面情绪的关联性质相近，只是效应较小。与神经质不同的是，开放性还与正面情绪相关。开放性也与宗教、死亡和权力等主题相关。这些主题常见于黑色喜剧、政治讽刺片和触及禁忌话题的电影（如《巨蟒与圣杯》《怒犯天条》《我很在乎》）。预测高开放性的关键词中有“邪典导演”“不忠”和“通奸”，这也支持上述解释。开放性还与认知过程相关（其中与“洞察”主题的关联最强）。另一些具有预测作用的关键词（“超现实主义”“幻觉”）反映出这一特质与审美敏感性及创造力的联系。对低开放性预测作用最强的关键词（如“婚礼”“棒球”）常见于轻松愉快的主流电影。这提示我们，开放性高的人认知需求和求异需求更为强烈（[Dollinger, 2003](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr5-09567976261498023)），会避开这类电影。

宜人性的特点是亲和行为和回避冲突（[van de Vliert & Euwema, 1994](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr32-09567976261498023)）。宜人性与正面情绪呈正相关，与负面情绪呈负相关。它还与成就、休闲、金钱和工作等较轻松、乐观的主题呈正相关，与死亡和健康等较阴暗、沉重的主题呈负相关。对宜人性预测作用最强的关键词涉及人际关系（“约会”“爱情”）、休闲活动（“吉他”“棒球”），以及令人看得痛快的动作场面和人物（“拳斗”“动作英雄”）。另一方面，宜人性与性和身体这两个主题呈负相关。对低宜人性预测作用最强的关键词涉及暴力（“浑身是血”“杀死动物”）和与性有关的画面（“女性正面裸体”）。

在所有特质中，外倾性与“朋友”这一主题的关联最强。对这一特质预测作用最强的关键词涉及各种形式的社会交往（如“挚友”“约会”）。外倾性还与性这一主题呈正相关，与焦虑呈负相关，这与既往研究所报告的外倾者性欲较强、焦虑程度较低的发现相符（[Jylhä & Isometsä, 2006](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr15-09567976261498023)、[Schenk & Pfrang, 1986](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr27-09567976261498023)）。饮食和休闲等主题也与外倾性有关。具有预测作用的关键词中有“汽车旅馆”“脱衣舞俱乐部”等，提示这些关联可能源于用餐和度假时的社交活动。

另一方面，与偏内倾的影迷群体人格剖面关联最强的，是认知过程和死亡、宗教等严肃主题。对内倾性预测作用最强的关键词分别涉及以下三类题材。（a）幻想（“怪物”“幽灵”），这与内倾者在想象和幻想测验中得分较高的发现相符（[Feist & Barron, 2003](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr8-09567976261498023)）。（b）科学（“实验室”“大鼠”），这与内倾者对科学研究类职业的兴趣相符（[Feist, 2012](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr7-09567976261498023)）。（c）战争（“撤离”“自我牺牲”），这是过去几十年间获奖影片（如《拯救大兵瑞恩》）中较为严肃的题材之一。

最后，尽责性与各类情绪、认知和知觉过程均呈负相关。出乎我们意料的是，我们没有观察到尽责性与工作、成就这两个主题之间的相关性，尽管有几个能预测这一特质的关键词（“婚礼”“棒球”）反映了一种井然有序、可以预期的生活方式。尽责性反映个体遵循社会规范的程度（[Roccas et al., 2002](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr26-09567976261498023)），因此可以设想，认同现状的情节主题或许更能让尽责性高的观众感到愉快。对低尽责性预测作用最强的关键词涉及不稳定状态、道德冲突和幻想（“精神失常”“毁容”“异兽”），也与这些发现相呼应。

## 讨论

迄今为止，关于人格与电影偏好之间关系的研究，大多规模较小，依靠参与者自述喜欢哪些类型的影片。为克服这些局限，我们对影片及其内容特征作了细致的描述，又从一个规模大、构成多样的样本中，找出通过实际行为表达电影偏好的社交媒体用户，将这些描述同用户群体的人格特征联系起来。这样一来，我们既在大规模样本中验证了以往按影片类型得出的研究结果，又发现了一些只有直接分析内容特征才看得出来的细微差别。

在影片类型及其他特征之外，用情节关键词来描述电影，能提高对影迷群体人格剖面（AFPP）的预测准确度。一项在线实验显示，面对上映时间较近的影片，人们的选择和评价也反映了模型所作的预测。这表明，在个性化营销和内容推荐等现实决策情境中，这类预测也有用处。这些发现提供了大规模的证据，证实即便离开参与者的自述和宽泛的类型划分，人格与偏好之间的联系依然存在。同时，依据影片内容建立的模型能从中提取更多有助于预测的信息，单凭影片类型无法获得这些信息。

以往研究表明，可以从个人留下的数字足迹推断其人格特质（如 [Kosinski et al., 2013](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr17-09567976261498023)），从而根据人格特点为个人定制内容、实施行为干预（[Matz et al., 2024](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr18-09567976261498023)）。我们的研究从相反的方向补充了这一做法。以往是从行为推测人格，我们则根据内容特征预测影迷群体人格剖面，借此判断新内容可能吸引的观众在人格上有怎样的构成。为便于进一步检验和应用这一方法，我们公布了另外 9,067 部电影的影迷群体人格剖面预测结果（研究 1b，见“材料与方法”一节），并邀请研究者在其他情境中检验这些预测。

研究 2 考察了影迷群体人格剖面与元数据、影片类型及主题内容的对应关系。我们首先发现了人格与影片一般特征之间的关联，以往关于人格与媒介的研究很少涉及这些特征。开放性与评分较高而票房收入较低的影片相关，尽责性、宜人性和外倾性则与影片的受欢迎程度相关。这些发现表明，与人格相契合的，既有一部影片的内容，也有这部影片在更广阔的文化环境中所处的位置。由此可见，考察内容与人格的关联时，有必要弄清元数据之外的因素能说明什么。

以往采用小样本和自陈法的研究观察到人格与媒介之间存在某些联系。我们的几项结果以大规模行为数据证实了这些联系。外倾性与以社交为主的内容相关，这与早先的发现一致（[Hall, 2005](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr12-09567976261498023)，[Weaver, 1991](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr33-09567976261498023)）。开放性与抽象、不落俗套的主题相关，其中也包括触及禁忌的内容。这与 [Rentfrow 等人（2011）](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr25-09567976261498023)提出的娱乐偏好中的审美和黑暗两个维度相吻合。同样，恐怖片吸引了宜人性较低、神经质较高的观众，相关领域的研究在类型层面也发现过类似的关联（[Scrivner & Christensen, 2021](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr28-09567976261498023)）。

另一些发现虽属首次，从理论上看却不难理解。犯罪片影迷的外倾性较高、宜人性较低，这与既有研究发现的同犯罪行为相关的人格剖面相符（[O’Riordan & O’Connell, 2014](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr23-09567976261498023)）。较低的宜人性还与暴力和性内容相关。以往宽泛的类型划分无法直接测量这些关联。此前这一领域的研究未曾考察过体育片，而综合各项人格特质来看，体育片与人格的关联最强。体育片影迷的开放性和神经质得分较低，尽责性、外倾性和宜人性得分较高。这与研究者在考察体育活动和体育迷群体时所观察到的人格差异一致（[Donavan et al., 2005](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr6-09567976261498023)，[Wilson & Dishman, 2015](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr36-09567976261498023)）。

最后，还有几项新发现不那么符合直觉。神经质与焦虑及负面情绪主题有较强的关联。这提示我们，人们或许倾向于选择与自身心境相符的内容，而非避开令人不安的题材。此外，尽责性与工作或成就主题并不呈正相关，却与情绪性内容以及在认知上较为复杂的内容呈负相关。这使我们能够进一步修正原先的设想，更准确地理解讲求条理、重视规范的观众如何接触和使用媒介。

综合来看，这些发现有两方面的意义。从预测的角度看，依据内容特征可以预估电影观众的整体人格构成，这一点可用于刻画受众特征和推荐内容。从理论的角度看，有些理论认为，人格影响人们对媒介的选择，进而影响各类内容所吸引的受众构成。我们的结果与这些理论相符。不过，本研究的分析无法确定这种因果关系，对上述解释应持审慎态度。

本研究有几项局限，尚有问题留待今后研究。首先，正如上文所说，我们的发现无法说明因果关系。认为一个人的性格会影响他的电影趣味，是合乎情理的。然而，媒介效果研究（[Adorno & Horkheimer, 1997](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr1-09567976261498023)）提示我们，接触媒介也可能给人的内心世界留下持久的影响。此外，尽管我们的分析纳入了以往研究没有考虑的协变量，仍然无法控制所有可能同时关联人格与电影偏好、从而使二者产生非因果性相关的因素。其次，我们虽然将电影偏好同稳定的人格特质联系起来，具体情境也会影响偏好。研究情境如何影响电影偏好时，考察人格与情境变量之间的交互作用或许会有所裨益。

第三，人格特质与电影主题之间的关联会随时间而改变。因此，我们认为这一方法可以大规模应用。不过，面对时代和文化的变迁，要保持预测的准确性，可能还得定期重新校准。例如，旧金山一度是 20 世纪 60 年代反主流文化和嬉皮士运动的象征，到了 21 世纪初，它已成为全球科技中心。因此，以 20 世纪 60 年代的旧金山为背景的电影，很可能吸引尽责性较低的观众，而以 21 世纪头十年的旧金山为背景的影片，或许更能吸引尽责性较高的人。

第四，尽管我们没有理由认为研究结果取决于参与者、材料或情境的特征，这些结果能推广到何种程度仍值得继续探究。具体来说，用来计算影迷群体人格剖面的样本相对年轻，且女性占多数，这可能影响某些观众群体人格剖面的绝对数值，也进一步说明了在不同样本和平台上检验结果能否推广的价值。虽然我们在分析中控制了已观测到的观众人口统计特征（年龄、性别及有无伴侣），样本中未观测到的特征仍可能影响群体剖面。今后的研究应在更多样的人群中考察这些规律是否稳健。尤其需要指出，研究 1b 只考察了开放性这一项人格特质。我们选择它，是因为在研究 1a 中，单凭影片类型最难预测的就是开放性。因此，这项实验的结果应理解为对这一方法的一次有针对性的验证，其范围并未涵盖大五人格的全部特质。随着流媒体视频服务日益普及，我们将更容易深入研究人格与实际观影行为以及观众对不同内容的情绪反应之间的关系。

最后，电影的复杂程度远非情节关键词所能尽述。把演员阵容、视听特征等更多影片信息纳入模型，预测的准确度很可能还会提高。我们期待今后的研究能借助更丰富的数据，更好地理解和预测电影观众的人格。

## 致谢

感谢 Dylan Manfredi 协助开展研究。感谢 Eric Bradlow、Joshua Eliashberg、Nadja C. Furtner 和 Olivier Toubia 对本文早期稿本提出意见。

## 作者的 ORCID 标识符

Gideon Nave　[0000-0001-6251-5630](https://orcid.org/0000-0001-6251-5630)  
Peter J. Rentfrow　[0000-0002-9068-2118](https://orcid.org/0000-0002-9068-2118)

## 脚注

**利益冲突声明**　作者声明，在本文的署名和发表方面不存在利益冲突。

**经费来源**　本研究得到沃顿商学院院长研究基金和沃顿行为实验室的支持。G. Nave 感谢 Carlos de la Cruz 和 Rosa de la Cruz 一直以来的支持。S. Bhatia 获美国国家科学基金会资助（项目编号 SES-1847794）。

<a id="fn1-09567976261498023"></a>[1](#fnref1)　元数据中存在缺失值的变量有预算（缺 85 项）、收入（缺 236 项）、投资回报率（缺 258 项）和片长（缺 31 项）。

<a id="fn2-09567976261498023"></a>[2](#fnref2)　正如所料，在变量众多的分析中，普通最小二乘回归模型因过拟合而表现不佳。过拟合源于元数据变量过多，其中包括表示影片出品国家和语言的虚拟变量。

<a id="fn3-09567976261498023"></a>[3](#fnref3)　在这项分析中进行奇异值分解时，我们排除了 [Bhatia 与 Stewart（2018）](https://journals.sagepub.com/doi/10.1177/09567976261498023#bibr3-09567976261498023) 的整个数据集。自 2014 年该数据集建立以来，IMDb 的片名命名规则已有变化，使我们无法逐一辨认其中的所有影片。因此，我们无法保证已从中排除电影点赞数据集里的每一部影片。

<a id="fn4-09567976261498023"></a>[4](#fnref4)　LIWC 的类别超过 33 个。我们去掉了语法类别（如代词），只保留具有主题和语义内容的类别。

## 开放科学实践

本文采用的开放科学实践详见正文引言末尾的“研究透明度声明”。

## 研究信息披露

*经办编辑*　Julia Rohrer

*主编*　Simine Vazire

*作者分工*

**Gideon Nave**　构思研究，整理数据，正式分析，开展调查，设计方法，管理项目，撰写初稿。

**Peter J. Rentfrow**　构思研究，审阅和修订文稿。

**Sudeep Bhatia**　构思研究，正式分析，设计方法，开发软件，验证结果，审阅和修订文稿。

## 参考文献

<a id="bibr1-09567976261498023"></a>Adorno T. W., Horkheimer M. (1997). _Dialectic of enlightenment_. Verso. 〔启蒙辩证法〕

<a id="bibr2-09567976261498023"></a>Bainbridge T. F., Ludeke S. G., Smillie L. D. (2022). Evaluating the Big Five as an organizing framework for commonly used psychological trait scales. _Journal of Personality and Social Psychology_, 122(4), 749. <https://doi.org/10.1037/pspp0000395> 〔以大五人格为框架整合常用心理特质量表的可行性评估〕

<a id="bibr3-09567976261498023"></a>Bhatia S., Stewart N. (2018). Naturalistic multiattribute choice. _Cognition_, 179, 71–88. <https://doi.org/10.1016/j.cognition.2018.05.025> 〔自然情境中的多属性选择〕

<a id="bibr4-09567976261498023"></a>Chamorro-Premuzic T., Reimers S., Hsu A., Ahmetoglu G. (2009). Who art thou? Personality predictors of artistic preferences in a large UK sample: The importance of openness. _British Journal of Psychology_, 100(3), 501–516. <https://doi.org/10.1348/000712608x366867> 〔你是谁？英国大样本中预测艺术偏好的人格因素及开放性的重要性〕

<a id="bibr5-09567976261498023"></a>Dollinger S. J. (2003). Need for uniqueness, need for cognition, and creativity. _The Journal of Creative Behavior_, 37(2), 99–116. <https://doi.org/10.1002/j.2162-6057.2003.tb00828.x> 〔独特性需要、认知需要与创造力〕

<a id="bibr6-09567976261498023"></a>Donavan D. T., Carlson B. D., Zimmerman M. (2005). The influence of personality traits on sports fan identification. _Sport Marketing Quarterly_, 14(1), 31–42. <https://doi.org/10.1177/106169340501400104> 〔人格特质对体育迷身份认同的影响〕

<a id="bibr7-09567976261498023"></a>Feist G. J. (2012). Predicting interest in and attitudes toward science from personality and need for cognition. _Personality and Individual Differences_, 52(7), 771–775. <https://doi.org/10.1016/j.paid.2012.01.005> 〔从人格与认知需要预测人们对科学的兴趣和态度〕

<a id="bibr8-09567976261498023"></a>Feist G. J., Barron F. X. (2003). Predicting creativity from early to late adulthood: Intellect, potential, and personality. _Journal of Research in Personality_, 37(2), 62–88. <https://doi.org/10.1016/s0092-6566(02)00536-6> 〔从成年早期到晚期预测创造力：智力、潜能与人格〕

<a id="bibr9-09567976261498023"></a>Golbeck J., Norris E. (2013, August 25–28). _Personality, movie preferences, and recommendations_ [Conference session]. Proceedings of the 2013 IEEE/ACM International Conference on Advances in Social Networks Analysis and Mining, Niagara, Ontario, Canada (pp. 1414–1415). <https://doi.org/10.1145/2492517.2492572> 〔人格、电影偏好与推荐〕

<a id="bibr10-09567976261498023"></a>Goldberg L. R., Johnson J. A., Eber H. W., Hogan R., Ashton M. C., Cloninger C. R., Gough H. G. (2006). The international personality item pool and the future of public-domain personality measures. _Journal of Research in Personality_, 40(1), 84–96. <https://doi.org/10.1016/j.jrp.2005.08.007> 〔国际人格题库与公有领域人格测量工具的未来〕

<a id="bibr11-09567976261498023"></a>Green M. C., Brock T. C. (2000). The role of transportation in the persuasiveness of public narratives. _Journal of Personality and Social Psychology_, 79(5), 701–721. <https://doi.org/10.1037/0022-3514.79.5.701> 〔沉浸体验在公共叙事说服力中的作用〕

<a id="bibr12-09567976261498023"></a>Hall A. (2005). Audience personality and the selection of media and media genres. _Media Psychology_, 7(4), 377–398. <https://doi.org/10.1207/s1532785xmep0704_4> 〔受众人格与媒介及媒介类型的选择〕

<a id="bibr13-09567976261498023"></a>John L. K., Emrich O., Gupta S., Norton M. I. (2017). Does “liking” lead to loving? The impact of joining a brand’s social network on marketing outcomes. _Journal of Marketing Research_, 54(1), 144–155. <https://doi.org/10.1509/jmr.14.0237> 〔“点赞”能带来喜爱吗？加入品牌社交网络对营销成效的影响〕

<a id="bibr14-09567976261498023"></a>John O. P., Naumann L. P., Soto C. J. (2008). Paradigm shift to the integrative Big Five trait taxonomy: History, measurement, and conceptual issues. In John O. P., Robins R. W., Pervin L. A. (Eds.), _Handbook of personality: Theory and research_ (3rd ed., pp. 114–158). Guilford Press. 〔走向整合性大五人格特质分类体系的范式转变：历史、测量与概念问题〕

<a id="bibr15-09567976261498023"></a>Jylhä P., Isometsä E. (2006). The relationship of neuroticism and extraversion to symptoms of anxiety and depression in the general population. _Depression and Anxiety_, 23(5), 281–289. <https://doi.org/10.1002/da.20167> 〔一般人群中神经质和外倾性与焦虑及抑郁症状的关系〕

<a id="bibr16-09567976261498023"></a>Katz E., Blumler J. G., Gurevitch M. (1973). Uses and gratifications research. _The Public Opinion Quarterly_, 37(4), 509–523. <https://doi.org/10.1086/268109> 〔使用与满足研究〕

<a id="bibr17-09567976261498023"></a>Kosinski M., Stillwell D., Graepel T. (2013). Private traits and attributes are predictable from digital records of human behavior. _Proceedings of the National Academy of Sciences of the United States of America_, 110(15), 5802–5805. <https://doi.org/10.1073/pnas.1218772110> 〔从人类行为的数字记录可以预测个人的私密特质与属性〕

<a id="bibr18-09567976261498023"></a>Matz S. C., Beck E. D., Atherton O. E., White M., Rauthmann J. F., Mroczek D. K., Kim M., Bogg T. (2024). Personality science in the digital age: The promises and challenges of psychological targeting for personalized behavior-change interventions at scale. _Perspectives on Psychological Science_, 19(6), 1031–1056. <https://doi.org/10.1177/17456916231191774> 〔数字时代的人格科学：以心理定向大规模开展个性化行为改变干预的前景与挑战〕

<a id="bibr19-09567976261498023"></a>Matz S. C., Kosinski M., Nave G., Stillwell D. J. (2017). Psychological targeting as an effective approach to digital mass persuasion. _Proceedings of the National Academy of Sciences_, 114(48), 12714–12719. <https://doi.org/10.1073/pnas.1710966114> 〔心理定向是数字媒介中开展大规模说服的有效方法〕

<a id="bibr20-09567976261498023"></a>Mikolov T., Sutskever I., Chen K., Corrado G. S., Dean J. (2013). Distributed representations of words and phrases and their compositionality. In Burges C. J. C., Bottou L., Welling M., Ghahramani Z., Weinberger K. Q. (Eds.), _Advances in neural information processing systems_ (Vol. 26, pp. 3111–3119). Curran Associates. 〔词与短语的分布式表征及其组合性〕

<a id="bibr21-09567976261498023"></a>Möller K. E. K., Karppinen P. (1983). Role of motives and attributes in consumer motion picture choice. _Journal of Economic Psychology_, 4(3), 239–262. <https://doi.org/10.1016/0167-4870(83)90029-6> 〔动机与属性在消费者选择电影时的作用〕

<a id="bibr22-09567976261498023"></a>Nave G., Minxha J., Greenberg D. M., Kosinski M., Stillwell D., Rentfrow J. (2018). Musical preferences predict personality: Evidence from active listening and Facebook likes. _Psychological Science_, 29(7), 1145–1158. <https://doi.org/10.1177/0956797618761659> 〔音乐偏好可以预测人格：来自主动聆听与 Facebook 点赞的证据〕

<a id="bibr23-09567976261498023"></a>O’Riordan C., O’Connell M. (2014). Predicting adult involvement in crime: Personality measures are significant, socio-economic measures are not. _Personality and Individual Differences_, 68, 98–101. <https://doi.org/10.1016/j.paid.2014.04.010> 〔预测成年人是否参与犯罪：人格指标具有显著预测力，社会经济指标则不显著〕

<a id="bibr24-09567976261498023"></a>Pennebaker J. W., Francis M. E., Booth R. J. (2001). _Linguistic inquiry and word count: LIWC_. Lawrence Erlbaum. 〔语言探究与词频统计（LIWC）〕

<a id="bibr25-09567976261498023"></a>Rentfrow P. J., Goldberg L. R., Zilca R. (2011). Listening, watching, and reading: The structure and correlates of entertainment preferences. _Journal of Personality_, 79(2), 223–258. <https://doi.org/10.1111/j.1467-6494.2010.00662.x> 〔听、看与读：娱乐偏好的结构及其相关因素〕

<a id="bibr26-09567976261498023"></a>Roccas S., Sagiv L., Schwartz S. H., Knafo A. (2002). The Big Five personality factors and personal values. _Personality & Social Psychology Bulletin_, 28(6), 789–801. <https://doi.org/10.1177/0146167202289008> 〔大五人格因素与个人价值观〕

<a id="bibr27-09567976261498023"></a>Schenk J., Pfrang H. (1986). Extraversion, neuroticism, and sexual behavior: Interrelationships in a sample of young men. _Archives of Sexual Behavior_, 15(6), 449–455. <https://doi.org/10.1007/bf01542309> 〔外倾性、神经质与性行为：青年男性样本中三者的关系〕

<a id="bibr28-09567976261498023"></a>Scrivner C., Christensen K. A. (2021). _Scaring away anxiety: Therapeutic avenues for horror fiction to enhance treatment for anxiety symptoms_. <https://osf.io/preprints/psyarxiv/7uh6f_v3> 〔把焦虑吓跑：利用恐怖虚构作品改善焦虑症状治疗效果的途径〕

<a id="bibr29-09567976261498023"></a>Soto C. J., John O. P. (2017). The next Big Five Inventory (BFI-2): Developing and assessing a hierarchical model with 15 facets to enhance bandwidth, fidelity, and predictive power. _Journal of Personality and Social Psychology_, 113(1), 117–143. <https://doi.org/10.1037/pspp0000096> 〔新一代大五人格量表（BFI-2）：构建并评估包含 15 个下位特质的层级模型，以提高测量的广度、精确度和预测力〕

<a id="bibr30-09567976261498023"></a>Soto C. J., John O. P., Gosling S. D., Potter J. (2011). Age differences in personality traits from 10 to 65: Big Five domains and facets in a large cross-sectional sample. _Journal of Personality and Social Psychology_, 100(2), 330–348. <https://doi.org/10.1037/a0021717> 〔10 至 65 岁人群人格特质的年龄差异：大规模横断面样本中的大五人格维度及其下位特质〕

<a id="bibr31-09567976261498023"></a>Stillwell D. J., Kosinski M. (2012, June 25). _myPersonality project: Example of successful utilization of online social networks for large-scale social research_. Proceedings of the ACM Workshop on Mobile Systems for Computational Social Science (MobiSys) (No. 59), Low Wood Bay, Lake District, United Kingdom. <http://www.davidstillwell.co.uk/articles/Stillwell_and_Kosinski_(2012)_myPersonality_Introduction.pdf> 〔myPersonality 项目：成功利用在线社交网络开展大规模社会研究的实例〕

<a id="bibr32-09567976261498023"></a>van de Vliert E., Euwema M. C. (1994). Agreeableness and activeness as components of conflict behaviors. _Journal of Personality and Social Psychology_, 66(4), 674–687. <https://doi.org/10.1037/0022-3514.66.4.674> 〔冲突行为的两个组成要素：宜人性与主动性〕

<a id="bibr33-09567976261498023"></a>Weaver J. B. III. (1991). Exploring the links between personality and media preferences. _Personality and Individual Differences_, 12(12), 1293–1299. <https://doi.org/10.1016/0191-8869(91)90203-n> 〔探讨人格与媒介偏好之间的联系〕

<a id="bibr34-09567976261498023"></a>Weaver J. B. III. (2003). Individual differences in television viewing motives. _Personality and Individual Differences_, 35(6), 1427–1437. <https://doi.org/10.1016/s0191-8869(02)00360-4> 〔电视观看动机的个体差异〕

<a id="bibr35-09567976261498023"></a>Weaver J. B. III, Brosius H.-B., Mundorf N. (1993). Personality and movie preferences: A comparison of American and German audiences. _Personality and Individual Differences_, 14(2), 307–315. <https://doi.org/10.1016/0191-8869(93)90128-P> 〔人格与电影偏好：美国观众与德国观众的比较〕

<a id="bibr36-09567976261498023"></a>Wilson K. E., Dishman R. K. (2015). Personality and physical activity: A systematic review and meta-analysis. _Personality and Individual Differences_, 72, 230–242. <https://doi.org/10.1016/j.paid.2014.08.023> 〔人格与身体活动：系统综述与元分析〕

<a id="bibr37-09567976261498023"></a>Yarkoni T. (2010). Personality in 100,000 words: A large-scale analysis of personality and word use among bloggers. _Journal of Research in Personality_, 44(3), 363–373. <https://doi.org/10.1016/j.jrp.2010.04.001> 〔十万词中的人格：对博客作者的人格与用词所作的大规模分析〕

## 补充材料

<a id="supplementary-materials"></a>

本文的补充材料可由下方链接获取。

凡按[知识共享许可协议](https://creativecommons.org/licenses/)开放获取的文章，其全部补充材料适用与文章相同的许可协议。

对于非开放获取的文章，全部补充材料均适用非独占许可。如需再次使用补充材料的全部或部分内容，应直接向版权声明中注明的著作权人申请许可。

Gideon Nave、Peter J. Rentfrow 和 Sudeep Bhatia 发表在《Psychological Science》上的论文《电影的内容特征可以预测影迷的人格》所附的[补充材料原件（Word，10.03 MB）](https://journals.sagepub.com/doi/suppl/10.1177/09567976261498023/suppl_file/sj-docx-1-pss-10.1177_09567976261498023.docx)。

## 版权与许可

© 2026 原作者。本文依据[知识共享署名—非商业性使用 4.0 国际许可协议](https://creativecommons.org/licenses/by-nc/4.0/)发布。凡依照 [SAGE 开放获取页面](https://us.sagepub.com/en-us/nam/open-access-at-sage)所列方式注明原作出处者，均可将本作品用于非商业用途，并可在此范围内复制与传播，无须另行取得许可。
