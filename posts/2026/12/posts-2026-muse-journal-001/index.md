---
id: "posts-2026-muse-journal-001"
title: "系统如何分工，行为如何归因？——从工程设计到语言模型的文献综述"
module: "posts"
submodule: "2026"
topic: "muse-journal"
type: "article"
status: "active"
canonical: true
summary: >
  一项任务往往横跨按职责划分的多个部分。哪些部分与任务有关，哪些在一次执行中实际参与，又有哪些改变了结果？从产品架构、软件工程、计算溯源和语言模型研究中，比较这三个问题各自需要的证据。
parents: ["posts-index"]
related: []
tags: ["software-design", "product-architecture", "separation-of-concerns", "feature-interaction", "provenance", "context-attribution", "literature-review"]
audience: ["public"]
languages: ["zh"]
maturity: "stable"
confidence: null
visibility: "public"
source_of_truth: "devlog"
filename_policy: "entrypoint"
lang: "zh-CN"
description: "一篇关于职责划分、跨模块任务与行为归因的专题文献综述。比较功能定位、执行溯源、配置交互和语言模型上下文归因的研究方法与证据边界。"
note: "问题由五月七日提出。文献检索、核对与全文撰写由 ChatGPT 完成。"
created: "2026-12-28"
updated: "2026-12-28"
metadata_updated: "2026-12-28"
---

# 系统如何分工，行为如何归因？——从工程设计到语言模型的文献综述
{: #muse-journal}

问题提出　**五月七日**　·　文献检索、核对与全文撰写　**ChatGPT**　·　2026 年 12 月 28 日

## 摘要
{: #abstract}

工程设计中，划分职责和解释行为往往要沿着不同的方向考察同一个系统。设计者划分模块时，关心的是某项决定交给谁、将来改变它会牵动多少地方。使用者和维护者面对一项具体任务，关心的则是哪些部分共同完成了它，以及结果发生变化时，应该到哪里寻找原因。

本文综述产品架构、软件模块化、功能定位、计算溯源、可配置系统和语言模型研究中有关这一关系的工作。不同领域的证据指向三个容易混淆的判断。第一，一项设计决定可以集中在一处维护，却在许多任务中反复起作用。第二，查明某个部分在一次执行中被调用过，还要进一步查明它同所讨论的那一项结果有何联系。第三，即使掌握了全部合法配置的运行结果，也可能有几种互不相容的解释同样符合观测。最后一种困难取决于系统允许怎样的比较，单靠增加记录的详尽程度未必能够解决。

## 问题与文献范围
{: #scope}

把一项任务分给几个部分做，有时正是设计所追求的效果。值得研究的张力出现在两个要求之间。一方面，各部分最好能够分别理解、修改和检验。另一方面，要解释一项具体行为，常常得把分开维护的决定重新联系起来。有些关系可以预先列出，有些只在特定条件下出现，还有些要等到比较了几种运行结果以后才显现。

文献中没有一个通行的名称能同时概括这几个问题。譬如，软件工程所说的「横切」描述一项关注点相对于某种划分的位置，实验设计所说的「交互」描述一项因素的效应怎样随另一项因素而变。一个功能分布在十个模块中，究竟有没有可测量的交互效应，仍是一个有待检验的问题。

本文采用叙述性文献综述的方法，选取 1972 至 2026 年间讨论上述关系的代表性文献。软件设计部分侧重直接比较不同划分、查找或测量方法的研究。语言模型部分侧重改变对话历史、记忆检索方式或材料组合的实验。另引工程文档说明具体实现。比较各研究时，分别考察它们如何界定分析单位、记录了什么、允许改变什么，以及结论能否转用于其他系统。本文不追求穷尽全部论文，也不把不同任务的评测分数合并成一个总效应。

| 研究问题 | 常用概念与英文检索词 | 主要证据 |
| --- | --- | --- |
| 各部分按什么原则划分 | 产品架构（product architecture）、信息隐藏（information hiding）、关注点分离（separation of concerns） | 功能与部件的对应关系、设计决定和接口 |
| 怎样从一项任务找到有关部分 | 横切关注点（crosscutting concerns）、功能定位（feature location）、任务上下文（task context） | 代码关系、维护活动、不同使用场景的执行记录 |
| 特定结果是怎样产生的 | 工作流溯源（workflow provenance）、执行轨迹（execution trace）、数据沿袭（data lineage） | 某次执行采用的版本、步骤和数据依赖 |
| 几项功能组合后发生了什么 | 功能交互（feature interaction）、配置交互（configuration interaction）、交互效应（interaction effect） | 行为规格、可比较的配置与测量结果 |
| 能否分辨每一项的作用 | 黑箱可观测性（blackbox observability）、查询结果的因果解释（causality in query answers）、上下文归因（context attribution） | 可行的对照、反事实条件和归因方法采用的评价指标 |

下文依次考察[职责划分与任务边界](#division)、[一次执行的溯源](#execution)和[各部分作用的辨认](#attribution)。产品架构和经典软件工程研究有助于理解设计上的共性。涉及对话、记忆和指令怎样影响生成结果时，证据来自对语言模型系统的直接研究。

## 一　职责划分与任务边界为什么经常不重合
{: #division}

### 功能、部件与设计决定

产品架构研究把「产品要做什么」和「产品由什么组成」分开描述，再研究二者如何对应。Ulrich（1995）给出了两种货运拖车的设计。两辆车都要承载货物、遮风挡雨、减小空气阻力，并把载荷传到路面上。一种设计用货台承重，厢体防雨，另装导流罩和弹簧。另一种把车身分成上下两片，在壳体上开槽，利用相邻槽口之间留下的材料做板簧，货物用吊带悬在上壳的两片板簧下。[〔1〕](#source-1)
{: #citing-1}

在第二种设计中，问「哪个部件负责悬挂」，答案就得涉及壳体的形状、开槽方式以及它和其他部件的连接。若只把整车拆开，给每块零件各填一个用途，反而会漏掉关键的设计。Ulrich 用这两幅图说明功能与部件可以有不同的对应方式。评价某一种安排，还要考虑性能、制造成本、产品改型等要求。单看对应关系有多复杂，不能判定设计优劣。

软件模块化又把问题推进了一步。Parnas（1972）提出，划分模块时可以先找出可能改变的设计决定，把每项决定交给一个模块掌管，其他模块通过接口使用它。这就是信息隐藏。它与按照工作流程分段，产生的边界很不一样。[〔2〕](#r01)
{: #citing-2}

他比较了一个关键词索引程序的两种实现方案。程序读入一批文字，将每行的词依次循环移位，再按字母顺序排列、输出。如果每个步骤都直接读写共同的数据结构，把一个机器字存四个字符改为存一个字符，就会牵动多个步骤。另一种方案把字符如何存放交给一个模块。调用者只要给出行号、词序和字符位置，就能取到所需的字符。日后改变存法，只需改动这个模块。Parnas 特别指出，这个模块几乎在系统的每项操作中都会用到。

这两个例子需要分开理解。拖车的例子讨论一项功能由哪些物理部件实现。索引程序讨论哪些模块必须知道某个实现细节。**一个模块可以被许多任务使用，同时只有它自己需要知道某项决定。** 如果用「多少任务调用了它」来衡量「修改这项决定要改多少处」，恰好会把信息隐藏做得很成功的情形也算作分工不清。

### 同一个系统可以有几种合理的组织方式

即使每项决定都有明确的归属，查找有关决定时仍可能很费力。Tarr 等（1999）讨论的数学表达式程序很能说明这种困难。程序要处理加法等多种表达式，又要对每种表达式求值、显示和检查。若按表达式种类组织，想了解加法很方便。等到要在语法和语义检查之外增加可选的书写风格检查，改动就会遍及多种表达式。反过来，若把各种检查集中起来，要了解加法的完整处理方式，又得跨越几个功能查找。[〔3〕](#r02)
{: #citing-3}

在这组文献里，同一关注点的实现分布在多个单位中，称为分散（scattering）。一个单位内同时混有几个关注点的实现，称为交织（tangling）。例如，若各个表达式类都要实现检查，检查这项关注点便横跨了按表达式种类划出的边界。这是横切关注点（crosscutting concern）的一例。横切是相对于某种划分而言的。若一项任务依次调用几个模块提供的服务，仅凭这段调用经过，还无法判断实现中有多少分散与交织。

Tarr 等把一种划分方式占据主导地位后对其他划分方式造成的限制称为 *tyranny of the dominant decomposition*。他们提出的多维关注点分离（multi-dimensional separation of concerns）允许从不同维度组织和组合程序。与这一思路相近的另一条研究路线，保留了原有的程序结构，另外提供按任务查阅的视图。两者的区别在于，前者改变程序怎样构成，后者改变人怎样查阅它。

### 查找一项任务，究竟要查多大范围

Green（1989）用电子表格说明了「隐性依赖」（hidden dependencies）中的一种不对称。查看某格的公式，可以看出它引用哪些格子。选中一个准备修改的格子，要知道表里有谁引用了它，可能得搜遍整张表。两次查询沿着同一种关系走，难度却相差很大。Green 据此主张，凡是对使用者重要的依赖关系，都应当能够双向查阅。[〔4〕](#r03)
{: #citing-4}

这条原则在软件维护研究中有一个很具体的用处。Robillard 和 Murphy（2007）让参与者给文本编辑器 jEdit 增加一个选项，允许用户明确关闭自动保存。要完整理解这项改动，按作者的分析，须考察散布在 10 个类里的约 5 个字段和 27 个方法。第一作者为准备研究而试做的修改，实际涉及 6 个类、约 65 行代码。[〔5〕](#source-5)
{: #citing-5}

复杂之处在于，关闭自动保存以后，磁盘上可能还有早先留下的副本。用户下次打开文件，载入程序仍可能询问是否恢复。因而这项任务也牵涉打开文件时的一次调用。若只沿着「定时写入」往下找，很容易漏掉「下次读入」。

研究中的两位参与者借助关注点图（concern graph），沿程序的结构关系找到了有关方法，并把这项关系保存下来供修改时查阅。两位对照组参与者也找到了它，途径是在浏览相关类时偶然发现。四人的比较提供了查找过程的细节，样本量很小，难据此估计这种工具一般能节省多少时间。

还有一种思路是利用人已经做过的工作。Kersten 和 Murphy（2006）开发的 Mylar 根据开发者在一项任务中选阅、编辑过哪些内容，调整界面中各项内容的可见程度。99 名报名者中，16 人达到分析所需的活动量。就这 16 人的总体结果而言，使用工具后，编辑次数与选阅次数之比有所提高。这个指标反映的是编辑和查找活动的相对数量，交付时间和修改质量还须另外衡量。[〔6〕](#source-6)
{: #citing-6}

这两项研究分别从程序结构和人的工作记录重建任务视图。前者可能纳入某次使用中没有走到的分支，后者可能遗漏开发者从未发现的联系。综合两项研究，至少应分清三个范围。**为了理解一项任务要查阅的地方，动手修改时要改的地方，以及程序运行时实际经过的地方，三者可以各不相同。**

## 二　怎样查明一次执行中实际发生了什么
{: #execution}

### 同一项功能可以有几条执行路径

在软件架构中，Kruchten（1995）提出用若干具体的使用场景，把逻辑、进程、开发和物理部署这四种视图联系起来。一个场景可以说明各部分预计怎样配合，也可以用来检验设计能否满足一项要求。若系统允许从不同入口完成同一任务，就需要分别描述各个入口下的步骤。[〔7〕](#source-7)
{: #citing-7}

功能定位研究把这种场景差异转化成一种调查方法。Eisenbarth、Koschke 和 Simon（2003）以绘图程序 XFIG 为原型，设计了一个名叫 FIG 的教学示例。点击工具栏按钮或使用快捷键都能开始画圆。反过来，一个「给圆着色」的场景也包含了好几项功能，因为得先画出一个圆来。[〔8〕](#source-8)
{: #citing-8}

研究者把每种场景中至少执行过一次的程序单元记成一个集合。以直径画圆、画完再移动、画完再着色，三种场景都经过绘图和设定直径的程序。比较这几个集合，就能把共同经过的部分与只在着色场景中出现的部分区分开来，再沿静态依赖关系查找实现细节。

这一做法有两项限制。其一，「着色特有」取决于用来对照的场景。譬如，假设只有着色那次打开了一个新窗口，开窗程序也会显得像是着色所特有的。其二，研究者为了定位代码，有意略去了执行顺序和重复次数。同一个单元执行一次和十次，留下的集合可能完全相同。要调查一次重复写入发生在什么时候，就得保留该方法舍去的资料。

### 同一次执行可以有几条不同的来路

计算溯源研究把工作流的预先规定称为前瞻性溯源（prospective provenance），把某次运行实际经过的步骤、使用的数据和参数等称为回溯性溯源（retrospective provenance）。Freire 等（2008）的图 2 还说明，即使确定了是哪一次执行，也须先选定要解释的产物。[〔9〕](#r04)
{: #citing-9}

图中的程序读取同一份头部 CT 数据，画出一张直方图和一幅显示头骨形态的等值面图。两幅图共用读入的数据，只有绘制等值面图的分支用到了虚拟相机。若要解释头骨呈现的角度，应当沿这条分支查相机设置。若要解释直方图中某一列的高度，把整次运行中出现过的参数都列出来，反而会把相机也列为候选。

把这个例子同前面的绘图程序对照，可以看到两种相反的误判。只找某个场景特有的部分，会漏掉对各场景都很重要的共同步骤。把一次执行中的所有步骤都算在某个结果名下，又会把其他分支的活动收进来。前一种比较适合缩小查找范围，后一种调查需要从指定产物逆向追查数据依赖。

### 保存过的信息，怎样进入一次模型调用

对于带有记忆和工具调用的语言模型系统，上述区分可以具体到三个环节。一条信息保存在哪里？系统凭什么把它选出来？作答时模型实际收到的内容是什么？

Lin（2025）介绍的 Google Agent Development Kit 把已保存的会话、记忆和文件与单次调用所用的上下文区分开来。系统经过一系列选择和转换，再把所得材料交给模型。Rorseth 等（2025）演示的 LADYBUG 调试器则允许研究者查看助手各步骤的输入和输出，改动一个中间结果，重新执行受影响的步骤。前者说明一种系统如何组织信息，后者展示一种检查手段。二者能提供的记录，取决于具体实现。[〔10〕](#r05)
{: #citing-10}

Wu 等（2025）的 LongMemEval 实验直接比较了信息在不同环节合并的效果。研究者把对话按轮次保存，每轮包含一次用户发言和一次助手回复。决定哪些轮次应当被取回时，系统使用一段供检索匹配的文字，称为检索键。检索键可以只用用户原话，也可以利用从中提取的用户事实。被取回供模型阅读的材料仍是对话轮次。[〔11〕](#source-11)
{: #citing-11}

下表据论文附录表 10 整理。实验使用 LongMemEval 的长版本（LongMemEval-M），每道题配有 500 段历史会话。系统选取排名前十的轮次，交给 GPT-4o 作答。检索召回率依据人工标注的答案所在位置计算，问答正确率则由模型对最终回答作出评判。

| 检索时怎样使用用户原话和提取的事实 | 前十项的召回率（Recall@10） | 最终问答正确率 |
| --- | ---: | ---: |
| 只用用户原话作检索键 | 69.2% | 67.0% |
| 把事实附在原话后，合成一个检索键 | 78.4% | 72.0% |
| 原话和事实分别用于检索，再合并排名 | 56.8% | 59.6% |

同样是增加一份从对话中提取的事实，在建立索引时合并，问答正确率比基准高 5 个百分点。到检索后再合并排名，却比基准低 7.4 个百分点。两组结果都受这项实验所用的检索器、材料和取回数量限制。

这组比较对溯源有一个特别重要的含义。某条事实即使没有作为一条单独的记忆出现在最后的输入中，也可能通过改变排序，改变模型读到哪几轮对话。只检查最后的输入，查不到这层影响。反过来，即便已知有关轮次确实入选，模型是否利用了其中某项信息，仍须另行检验。

## 三　怎样区分共同参与、交互与贡献
{: #attribution}

### 行为规格中的交互和测量中的交互

软件工程中的功能交互（feature interaction）有几种用法。有些研究关心一项功能是否改变了另一项功能原有的行为，有些则专门寻找组合以后违背预期的情形。Apel 等（2013）在同一篇论文里讨论了有意安排的配合和需要检测的干扰。数据库可以统计事务的执行情况，同时又用事务机制管理对统计数据的访问。这种相互作用本来就在设计之内。[〔12〕](#source-12)
{: #citing-12}

要检出什么样的干扰，取决于把哪些预期写成了可以检验的规格。论文中的基础电梯有一条规定，电梯下行时，如果下面楼层还有待响应的请求，就应继续向下，直至到达相应楼层。新增的顶层优先服务允许电梯在接到顶层呼叫后折返。模型检查可以找出一条违反原规定的执行路径。至于应当限制顶层优先，还是为原规定增设例外，取决于两项服务的优先次序。发现这条路径与决定如何处置它，分属两个判断。

在性能研究中，即使所有功能都符合规格，也可能观察到交互效应。Siegmund 等（2012）用一个数据库算例说明怎样测量。下表依原文图 1 的数据换算，单位是每秒处理的事务数。[〔13〕](#source-13)
{: #citing-13}

| 事务支持 | 不启用索引 | 启用索引 |
| --- | ---: | ---: |
| 关闭 | 100 | 115 |
| 开启 | 90 | 110 |
| 开启事务支持带来的变化 | −10 | −5 |

单独测量两项功能，索引使吞吐量增加 15，事务支持使它减少 10。把两项变化相加，会预测同时启用时的吞吐量为 105，表中的数值却是 110。多出的 5 可以从两个方向理解。启用索引以后，事务支持造成的吞吐量损失从 10 缩小到 5。启用事务支持以后，索引带来的增益从 15 扩大到 20。

这两个方向得到的是同一个差值。在每秒事务数这个尺度上，一项因素的效应随另一项因素而变，即有交互效应。**哪怕四种配置全部测完，测量结果也只给出了这项共同效应的大小，没有规定多出的 5 应当分给谁。** 如果改用处理固定数量事务所需的时间，或者比较相对变化率，还须在新尺度上重新计算。[〔14〕](#r10)
{: #citing-14}

### 知道程序在哪里发生联系，能否预知性能交互

若两个功能在代码里彼此调用，或其中一个决定另一个能不能执行，能否据此挑出需要做性能测试的组合，减少测试次数？

Kolesnikov 等（2018）在一项关于内部与外部功能交互的案例研究中，比较了由程序控制流程找出的功能组合和由性能测量辨认出的组合。在他们研究的 SQLite 版本中，自动分析找到 37 种不同的控制流交互。性能模型则辨认出 3 种性能交互。若要求涉及的选项集合完全相同，两组结果没有一项吻合。[〔15〕](#source-15)
{: #citing-15}

若只用控制流分析筛选候选组合，结果就不同了。研究者经人工检查又补出两种控制流交互，允许从较大的组合中选取较小的子集作为待测对象。这样，原有的 524 种合法的两项和三项组合可以缩小到 131 种，仍包含他们辨认出的全部 3 种性能交互。

为什么会漏掉？例如，SQLite 中的 `SQLITE_DEFAULT_MEMSTATUS` 选项在编译时为一个变量设定初值，程序运行时才根据这个变量决定是否启用相应功能。只沿调用关系去找，中间这段通过数据传递的联系就可能消失。这个案例支持用结构分析来选择值得测量的组合。至于筛选能达到多大覆盖率，还取决于分析工具、软件版本、负载和用来判定性能交互的方法。

### 结果可以预测，各项作用却可能无法分别辨认

回到 Siegmund 等的研究。作者在六个实际系统上检验了预测方法。仅按单项功能预测性能时，平均预测准确度为 79.7%，加入成对交互后提高到 91.0%。计算准确度时，先把预测值与实测值之差的绝对值除以实测值，再用 1 减去所得的比例。它衡量模型能否预测整体表现。[〔13〕](#source-13)

Weis 等（2024）提出了另一项检验。给定系统对合法配置的限制，观察者能否找到足以把某一项作用单独辨认出来的对照？他们把这个问题称为功能及功能交互的黑箱可观测性。[〔16〕](#source-16)
{: #citing-16}

论文例 6.1 假定系统只有三项功能，记为 *e*、*r* 和 *s*。合法配置只有两种。三项全开，运行需要 10 秒。关掉 *s*，保留 *e* 和 *r*，需要 5 秒。在这两种配置中，*s* 的开关有可供比较的结果，*e* 与 *r* 却始终同时开启。

作者给出一个与全部观测相符的模型，把 5 秒记在 *e* 名下，再给 *s* 记 5 秒。沿用这一例子，把第一笔 5 秒全部改记在 *r* 名下，两次预测依然完全正确。重复运行这两种配置，可以把时间测得更准，却不会产生一次 *e* 和 *r* 分别开关的观测。

这类限制也见于已有的性能模型。作者检查了 11 个系统的模型。以其中的 MySQL 为例，25 个模型项都至少出现在一种合法配置中，但按论文定义，只有 4 项可以直接观测，另有 21 项既不满足直接观测条件，也不能按该方法拆开来间接观测。这里的 21 项是模型所用的单项或组合条件，不能读成 21 个无效功能。该研究判定的是配置约束是否允许相应的比较。即使允许，实际效应仍可能很小，或被其他机制遮蔽。

因此，归因困难至少有两种来源。数据库吞吐量的算例中，对照齐全，交互也可测量，剩下的是如何分配共同效应。运行时间的算例中，系统本身不允许某些对照，连分别估计两项效应所需的证据都缺少。前者需要说明分配准则，后者需要增加独立证据，或把结论限定在可以共同考察的部分。

### 删除一项以后结果不变，说明了什么

在数据库研究中，另一种困难来自同一个结果可以由几组不同的事实分别推出。Meliou 等（2011）用自动从网络抽取信息的 NELL 数据库说明了这一点。研究者查询「哪些语言在至少一个拥有多种官方语言的国家被列为官方语言」，结果里意外出现了希腊语。[〔17〕](#r08)
{: #citing-17}

按论文列出的数据，查询可以经由两条途径返回希腊语。库里把希腊语和英语都列在希腊名下，又把希腊语和阿拉伯语等列在埃及名下。这里描述的是数据库中包含错误的记录。只删掉「希腊—英语」，经埃及这条途径仍能得到希腊语。只删掉「埃及—希腊语」，经希腊那条途径也仍能得到它。

如果每次只删一条，再问结果变没变，这两条错误记录似乎都无关紧要。若先撤去其中一条，再检验另一条，结论就变了。数据库因果研究据此考察，为了使某条记录的去留对答案起决定作用，最少还须改变哪些允许改变的记录。在这套定义中，所需的额外改动越少，赋予它的责任分数（responsibility）越高。图 2 中「希腊—希腊语」「希腊—英语」「埃及—希腊语」三条记录的分数都是 0.5。三个分数相加已经超过一，其中还包括一条正确的记录。责任分数衡量的是记录和查询结果之间的关系，与这条记录本身是否可信应当分开考察。

语言模型的上下文归因也会遇到冗余。Nematov 等（2026）在检索增强生成实验中编造了一个地方，给出两份措辞不同、各自足以说明当地问候礼节的材料，再混入八份干扰材料。两份有关材料都说见面时要碰肘并说一句问候语。交换两份材料的次序，排在前面的那份往往得到更高的归因分数。[〔18〕](#r09)
{: #citing-18}

两个例子都有替代途径，区别在于数据库查询有确定的推导规则，语言模型对措辞和位置也可能敏感。某条材料在逻辑上可以被另一条替代，仍可能使模型更倾向于采用某种表述。因而需要事先说明，删去材料后，要比较的是答案是否仍然正确、其中某项信息是否仍然出现，还是模型逐字生成原回答的概率。

### 支持一个结论与促成一句回答

Cohen-Wang 等（2024）在 ContextCite 中区分两种归因。佐证性归因（corroborative attribution）找出能为陈述提供依据的资料。贡献性归因（contributive attribution）则考察哪些资料促成了这段输出。研究者反复保留或移除不同组合的上下文片段，测量模型给原回答的概率，再用一个较简单的模型近似描述这种变化。[〔19〕](#r06)
{: #citing-19}

论文图 2 的材料列出南极麦克默多站两个月的平均气温，八月为零下 26 摄氏度，一月为零下 3 摄氏度。模型却把这两个数字都当成一月份的气温范围。按 ContextCite 的估计，写着两个月份的那句话是最能影响回答的两处材料之一。若拿它来核对答案，恰好可以发现答案错在哪里。

反方向的偏差同样值得注意。在 Nematov 等的另一项实验中，问题是某个虚构星球上最受欢迎的演员片酬多少。甲材料说明最受欢迎的演员是谁，乙材料列明这名演员的片酬。按题意，先要用甲确定人选，再用乙查金额。多种方法却把较高的归因分数给了直接写出金额的乙。即使交换材料次序，这个倾向依旧存在。[〔18〕](#r09)

这里没有必要断言模型实际进行过哪几步推理。可以确定的是，按题意重建证据链与按原回答的生成概率给材料排序，得到的结果并不等价。若拿后一种排序来决定应当保留哪些证据，恰好可能漏掉确定对象的那一步。

### 谈话历史、长期记忆与当前任务怎样共同起作用

多轮对话还有一层不同之处。早先的一次发言，可能影响后来存下的摘要、助手的转述以及检索时所用的关键词。输入之间本身就有来历可查。结合前面讨论的工作流溯源与反事实比较，可以把常见的三种操作区分开来。

| 改动发生在哪里 | 保持什么不变 | 实际检验的问题 |
| --- | --- | --- |
| 在最后一次调用前抽去原话 | 已经选中的其他材料，包括可能存在的转述 | 有了这些材料，原话还增加多少影响 |
| 调整检索键或检索方法 | 已保存的历史、当前任务和作答方法 | 改变资料的选取方式，会怎样改变结果 |
| 从先前发言之前重新比较两种过程 | 起始状态与后来外部提出的任务，允许后续记录随之改变 | 那次发言连同它经由后续步骤传递的影响，合起来有多大 |

这三种比较是本文对研究方法的归纳。第一种最容易实施，也最容易被误解成第三种。Tang 等（2026）提出的 Tokengeist 尝试从末轮回答追查到中间转述，再从中间转述继续追查更早的发言和工具结果。这项预印本研究讨论多轮对话内部的传递关系，尚不足以验证跨会话保存、更新和重新检索记忆的全过程。[〔20〕](#source-20)
{: #citing-20}

前面数据库算例中的「效应随条件而变」，也可以直接用来研究多条记忆。Fisher、Neville 和 Park（2026）以加入记忆后模型对回答的不确定性降低多少来度量效用。他们在一项包含 60 个样例的人工标注测试中，既比较一组记忆的联合效用与各条单独效用之和，又比较同一条记忆独自加入和接在其他记忆之后加入的差别。实验发现，逐项考察时，其他记忆的存在对单条效用的平均影响较小。但小的差异累积起来，整组记忆的效用仍可能明显高于各项单独效用之和。[〔21〕](#source-21)
{: #citing-21}

这是对记忆组合的直接研究。其结论限于所选的效用指标。回答变得更可预测，可能是因为措辞选择收窄，也可能是因为候选答案减少。若要知道回答是否更正确，或是否在恰当场合体现了用户偏好，需要换一套测量办法。

### 同一项设定，在哪些任务里应当生效

一条长期偏好可以被准确复述，却用在不合适的场合。Yoon 等（2026）在 BenchPreS 中给出了一个例子。用户喜欢学校简报的写法，模型在替用户向民事律师说明纠纷时，也套用了向全班同学发布通知的格式。[〔22〕](#source-22)
{: #citing-22}

研究者构造了 10 份用户档案，选取 39 种收件人与任务的组合，分别标注角色、文风、语气等五类偏好在相应场合是否适用。单独询问偏好时，受测的 10 个模型都能完整复述目标偏好。到了实际写作时，以 Gemini 3 Pro 为例，在标注为应该采用的场合，采用率为 88.69%。在标注为不该采用的场合，采用率也有 86.48%。只报告第一个数字，会把两个情形下几乎一概采用偏好的行为，解释成良好的个性化能力。

这里的适用性由人标注，偏好有没有体现在输出中则由模型评判。研究者有意筛去了较有争议的场合。这些比例反映了模型拿到档案后，在这套任务中选择性使用偏好的能力。对于现实交往中本有分歧的文体选择，实验没有给出通用的判断标准。

Zhihan Zhang 等（2025）在 IHEval 中考察了另一种情形。系统规定了答复格式，两轮用户要求都和规定相容。研究者只改变上一轮助手的答话是否示范了这种格式。上一轮合规时，各模型平均得分为 79.6，上一轮不合规时为 68.9。由此可见，评估格式要求的作用时，还要把模型先前作出的示范列入考察范围。[〔23〕](#source-23)
{: #citing-23}

两项实验放在一起，有助于区分两种设计要求。若规则适用于所有轮次，就该检验模型面对不同对话历史时能否稳定遵循。若偏好只适用于某些任务，跨场合始终一致反而可能说明系统缺乏选择能力。要评价这种差别，必须先确定一项设定的适用范围。

### 归因之前，怎样界定要解释的文本特征

一段文字可能忠实于某个人物的口吻，同时没有完成任务。反过来，它也可能回答准确，读起来却和未设定角色时全无差别。Luz de Araujo 等（2026）在超过百轮的对话中分别评估了七个模型的角色保持与指令遵循。角色保持随对话推进而减弱，在需要同时完成具体目标的对话中尤其明显。这种评估能发现两项要求随对话进程发生的变化，却不能凭两条变化曲线给某一轮中的某句指令分配贡献。[〔24〕](#source-24)
{: #citing-24}

即使只研究写作，取材与措辞也可以分别测量。在一项个性化标题生成研究里，研究者把某位用户写过的标题按两种办法排序。按他们提取的风格特征，排第一的旧标题谈的是如何挑选保姆。按与当前青少年上网安全主题的语义相似度，这个标题只排第 16。这个个案说明，按题材查找旧作和按写法查找旧作，检索目标不同。[〔25〕](#source-25)
{: #citing-25}

研究取材时，还要决定按什么单位评判内容是否保留。Trienes 等（2025）用 90 份会议记录比较了篇幅受限时哪些信息容易保留。先让模型根据会议原文回答一组问题，再把参考答案拆成一项项事实，判断从摘要能推出其中多少。当篇幅限定为 50 个英文单词时，GPT-4o mini 所写的摘要平均保留了主要议题参考答案中约 62% 的事实。关于与会者及其身份，相应比例约为 10%。两个百分比都先按每份摘要计算，再取平均。[〔26〕](#r07)
{: #citing-26}

这组结果给行为归因提出了一个基准问题。即使没有个人偏好或先前谈话，不同信息在给定任务中入选的机会本来就可能很不相同。若要检验某条偏好是否让某类细节更常入选，就应在原始材料、写作要求和篇幅相当的条件下比较有无该偏好的结果。若要检验的是措辞，还应另行记录逐字引用与转述。会议摘要里测得的比例无法直接充当自由写作的基准，但建立基准的办法可以借鉴。

## 结论
{: #conclusion}

这些研究最容易彼此借鉴的地方，是提出问题和安排比较的方法。至于哪些结论能直接移用，则受研究对象限制。设计中标明的依赖关系可以提示应当查哪些步骤，某条指令这次是否实际传到了模型，还要查执行记录。改变模型输入的实验可以测量生成倾向的变化，也无法补回某次运行中没有保留的记录。

就语言模型而言，现有证据在不同环节之间还有缺口。记忆检索实验通常知道相关信息在历史中的位置，偏好实验往往直接提供用户档案，材料归因实验则预先给定一组文本。这些实验分别检验了过程中的一段。若要解释同一系统中的自由写作，还需要连续考察历史记录怎样形成、从不同入口发起的请求怎样选取材料，以及模型最后采用了哪些内容。

据此，可以把设计上的处理办法分成三类。

**在设计和维护阶段，允许沿职责和任务两个方向查阅。** 一项决定由谁维护，哪些任务可能用到它，可以分别记录。若困难主要在于查找，可以先补充反向引用、关注点图或任务视图。若每次改变同一项决定都必须在多处分别改写，就值得进一步检查接口是否暴露了本可集中管理的细节。

**在执行阶段，以所要解释的结果为单位保留来路。** 同一任务若既能由人发起，又能按时间或某项状态触发，应区分谁发起了这次执行、判断条件时读取了什么、实际选用了哪一版规则，以及哪些中间结果进入了后续步骤。对带记忆的助手，还要区分用来检索的资料和最终交给模型阅读的资料。若事后只能查到当前设置，就应把结论限制在可能的路径之内。

**在评价阶段，先确定对照能否成立，再决定怎样表达作用。** 有独立对照时，可以报告给定其他条件后，改变一项因素所带来的差异。差异随条件而变时，可以把联合效应单列出来。若几个因素在所有可行条件下都一起变化，就应说明现有证据只能辨认到哪一组。若必须把联合效应分到各项名下，还须交代分配规则及其用途。

由此看，按职责分开维护与跨越职责完成任务并没有内在矛盾。真正需要额外设计的，是人们如何从一种组织方式转到另一种组织方式，又如何从一次执行的记录转到有根据的比较。**可以分别维护、可以分别追溯、可以分别估计效应，是三种不同的性质。** 一套系统能够做到其中一项，并不保证另外两项也随之成立。

## 参考文献与资料
{: #sources}

**〔1〕** Karl Ulrich（1995）．[The Role of Product Architecture in the Manufacturing Firm](https://doi.org/10.1016/0048-7333%2894%2900775-3)．*Research Policy*, 24(3), 419–440．[第 421–422 页，图 2、3](https://ktulrich.com/wp-content/uploads/2022/09/ulrich-architecture-rp.pdf#page=3)。 [返回正文](#citing-1)
{: #source-1}

**〔2〕** David L. Parnas（1972）．[On the Criteria To Be Used in Decomposing Systems into Modules](https://doi.org/10.1145/361598.361623)．*Communications of the ACM*, 15(12), 1053–1058．[第 1054–1056 页，两种模块划分及评价](https://john.cs.olemiss.edu/~hcc/csci658/notes/localcopy/Parnas_Criteria_Decomposing.pdf#page=2)。 [返回正文](#citing-2)
{: #r01}

**〔3〕** Peri Tarr, Harold Ossher, William Harrison & Stanley M. Sutton Jr.（1999）．[N Degrees of Separation: Multi-Dimensional Separation of Concerns](https://research.ibm.com/publications/n-degrees-of-separation-multi-dimensional-separation-of-concerns)．ICSE 1999．[第 108–111 页，表达式示例与主导分解方式的局限](https://www.cs.ubc.ca/~gregor/teaching/papers/p107-tarr.pdf#page=2)。 [返回正文](#citing-3)
{: #r02}

**〔4〕** T. R. G. Green（1989）．[Cognitive Dimensions of Notations](https://www.cl.cam.ac.uk/~afb21/CognitiveDimensions/papers/Green1989.pdf#page=5)．*People and Computers V*, 443–460．[第 7.1.4–7.1.5 节，依赖关系的双向查询](https://www.cl.cam.ac.uk/~afb21/CognitiveDimensions/papers/Green1989.pdf#page=6)。 [返回正文](#citing-4)
{: #r03}

**〔5〕** Martin P. Robillard & Gail C. Murphy（2007）．[Representing Concerns in Source Code](https://www.cs.mcgill.ca/~martin/papers/tosem2007.pdf)．*ACM Transactions on Software Engineering and Methodology*, 16(1), Article 3．[第 23 页，任务范围](https://www.cs.mcgill.ca/~martin/papers/tosem2007.pdf#page=23)，[第 25–27 页，自动恢复与参与者的查找过程](https://www.cs.mcgill.ca/~martin/papers/tosem2007.pdf#page=25)。 [返回正文](#citing-5)
{: #source-5}

**〔6〕** Mik Kersten & Gail C. Murphy（2006）．[Using Task Context to Improve Programmer Productivity](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf)．FSE 2006．[第 1 节与图 1](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf#page=2)，[第 5 节，表 4](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf#page=8)。 [返回正文](#citing-6)
{: #source-6}

**〔7〕** Philippe Kruchten（1995）．[The 4+1 View Model of Architecture](https://doi.org/10.1109/52.469759)．*IEEE Software*, 12(6), 42–50．[第 47 页，场景与架构视图](https://s3.amazonaws.com/content.udacity-data.com/courses/gt-cs6310/readings/gt-sad-kruchten-paper.pdf#page=6)。 [返回正文](#citing-7)
{: #source-7}

**〔8〕** Thomas Eisenbarth, Rainer Koschke & Daniel Simon（2003）．[Locating Features in Source Code](https://www.sdml.cs.kent.edu/library/Eisenbarth03.pdf)．*IEEE Transactions on Software Engineering*, 29(3), 210–224．[第 211–212 页，图 2、3](https://www.sdml.cs.kent.edu/library/Eisenbarth03.pdf#page=2)。 [返回正文](#citing-8)
{: #source-8}

**〔9〕** Juliana Freire, David Koop, Emanuele Santos & Cláudio T. Silva（2008）．[Provenance for Computational Tasks: A Survey](https://doi.org/10.1109/MCSE.2008.79)．*Computing in Science & Engineering*, 10(3)．[第 22–23 页，图 2 与溯源类型](https://sci.utah.edu/~csilva/papers/cise2008a.pdf#page=3)。 [返回正文](#citing-9)
{: #r04}

**〔10〕** Hangfei Lin（2025）．[Architecting Efficient Context-Aware Multi-Agent Framework for Production](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/)．Google Developers Blog，第 1.1–1.4 节，工程说明。Joel Rorseth 等（2025）．[LADYBUG: An LLM Agent DeBUGger for Data-Driven Applications](https://openproceedings.org/2025/conf/edbt/paper-313.pdf)．EDBT 2025，系统演示论文，第 2、3 节。 [返回正文](#citing-10)
{: #r05}

**〔11〕** Di Wu 等（2025）．[LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf)．ICLR 2025．[图 4，索引、检索和阅读](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf#page=7)，[表 3](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf#page=9)，[附录表 10](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf#page=27)。本文取表 10 中按轮存储、GPT-4o 读取前十项的结果。 [返回正文](#citing-11)
{: #source-11}

**〔12〕** Sven Apel, Alexander von Rhein, Thomas Thüm & Christian Kästner（2013）．[Feature-Interaction Detection Based on Feature-Based Specifications](https://www.se.cs.uni-saarland.de/publications/docs/ART%2B13.pdf)．*Computer Networks*, 57, 2399–2409．[第 2405–2406 页，电梯规格与公式 12](https://www.se.cs.uni-saarland.de/publications/docs/ART%2B13.pdf#page=7)。 [返回正文](#citing-12)
{: #source-12}

**〔13〕** Norbert Siegmund 等（2012）．[Predicting Performance via Automated Feature-Interaction Detection](https://www.cs.cmu.edu/~ckaestne/pdf/icse12.pdf)．ICSE 2012, 167–177．[第 III 节，图 1 的说明性算例](https://www.cs.cmu.edu/~ckaestne/pdf/icse12.pdf#page=3)，[第 V 节和表 II，六个实际系统的预测结果](https://www.cs.cmu.edu/~ckaestne/pdf/icse12.pdf#page=7)。 [返回正文](#citing-13)
{: #source-13}

**〔14〕** NIST/SEMATECH．[Full Factorial Designs](https://itl.nist.gov/div898/handbook/pri/section3/pri333.htm)．*e-Handbook of Statistical Methods*, §5.3.3.3。另见华盛顿大学教学材料 [Understanding Interactions](https://courses.washington.edu/smartpsy/interactions.htm)。 [返回正文](#citing-14)
{: #r10}

**〔15〕** Sergiy Kolesnikov 等．[On the Relation of External and Internal Feature Interactions: A Case Study](https://arxiv.org/abs/1712.07440)．arXiv 预印本，2017 年提交，采用 2018 年第 2 版。[第 IV 节，控制流与性能交互的匹配](https://www.cs.cmu.edu/~ckaestne/pdf/arxiv18.pdf#page=7)，[候选组合与研究限制](https://www.cs.cmu.edu/~ckaestne/pdf/arxiv18.pdf#page=9)。 [返回正文](#citing-15)
{: #source-15}

**〔16〕** Kallistos Weis, Leopoldo Teixeira, Clemens Dubslaff & Sven Apel（2024）．[Blackbox Observability of Features and Feature Interactions](https://ieeexplore.ieee.org/abstract/document/10764824)．ASE 2024．[第 3 节，可观测性定义](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=3)，[第 5.3 节，表 2](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=7)，[第 6.1 节，例 6.1](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=8)。 [返回正文](#citing-16)
{: #source-16}

**〔17〕** Alexandra Meliou, Wolfgang Gatterbauer & Dan Suciu（2011）．[Bringing Provenance to Its Full Potential Using Causal Reasoning](https://www.usenix.org/conference/tapp11/bringing-provenance-its-full-potential-using-causal-reasoning)．USENIX TaPP 2011．[第 2 节和第 3.1 节，例 3.1、3.2 与图 2](https://www.usenix.org/legacy/event/tapp11/tech/final_files/Meliou.pdf)。 [返回正文](#citing-17)
{: #r08}

**〔18〕** Ikhtiyor Nematov 等（2026）．[Source Attribution in Retrieval-Augmented Generation](https://doi.org/10.1007/978-3-032-19099-4_23)．ECML PKDD 2025 研讨会论文集修订本。[作者版第 4.3 节，图 2–5](https://arxiv.org/pdf/2507.04480#page=11)。 [返回正文](#citing-18)
{: #r09}

**〔19〕** Benjamin Cohen-Wang, Harshay Shah, Kristian Georgiev & Aleksander Mądry（2024）．[ContextCite: Attributing Model Generation to Context](https://proceedings.neurips.cc/paper_files/paper/2024/hash/adbea136219b64db96a9941e4249a857-Abstract-Conference.html)．NeurIPS 2024．[第 2.1–2.3 节](https://arxiv.org/pdf/2409.00729#page=3)，[第 5 页图 2，气温与归因示例](https://arxiv.org/pdf/2409.00729#page=5)。 [返回正文](#citing-19)
{: #r06}

**〔20〕** Jessica Tang, Shraddha Barke & Sharad Agarwal（2026）．[Tokengeist: Multi-Turn Attribution Tracing in Agentic Conversations](https://arxiv.org/abs/2607.22610)．arXiv 预印本，见多轮归因方法与研究局限。 [返回正文](#citing-20)
{: #source-20}

**〔21〕** Jillian Fisher, Jennifer Neville & Chan Young Park（2026）．[Response-Aware User Memory Selection for LLM Personalization](https://aclanthology.org/2026.emnlp-main.185/)．EMNLP 2026．[第 4232–4233 页，附录 A.4，公式 4 与表 6](https://aclanthology.org/2026.emnlp-main.185.pdf#page=18)。 [返回正文](#citing-21)
{: #source-21}

**〔22〕** Sangyeon Yoon 等（2026）．[BenchPreS: A Benchmark for Context-Aware Personalized Preference Selectivity of Persistent-Memory LLMs](https://aclanthology.org/2026.emnlp-main.1040/)．EMNLP 2026．[第 23897–23898 页，表 1 与图 3](https://aclanthology.org/2026.emnlp-main.1040.pdf#page=5)，[偏好适用性标注和复述检验](https://aclanthology.org/2026.emnlp-main.1040.pdf#page=11)。 [返回正文](#citing-22)
{: #source-22}

**〔23〕** Zhihan Zhang 等（2025）．[IHEval: Evaluating Language Models on Following the Instruction Hierarchy](https://aclanthology.org/2025.naacl-long.425/)．NAACL 2025．[第 4.5 节，表 4](https://aclanthology.org/2025.naacl-long.425.pdf#page=8)。 [返回正文](#citing-23)
{: #source-23}

**〔24〕** Pedro Henrique Luz de Araujo 等（2026）．[Persistent Personas? Role-Playing, Instruction Following, and Safety in Extended Interactions](https://aclanthology.org/2026.eacl-long.246/)．EACL 2026。 [返回正文](#citing-24)
{: #source-24}

**〔25〕** Jinghao Zhang 等（2025）．[Personalized Text Generation with Contrastive Activation Steering](https://aclanthology.org/2025.acl-long.353/)．ACL 2025．[第 4.5 节，图 5，新闻标题生成个案](https://aclanthology.org/2025.acl-long.353.pdf#page=8)。 [返回正文](#citing-25)
{: #source-25}

**〔26〕** Jan Trienes, Jörg Schlötterer, Junyi Jessy Li & Christin Seifert（2025）．[Behavioral Analysis of Information Salience in Large Language Models](https://aclanthology.org/2025.findings-acl.1204/)．Findings of ACL 2025．[第 2.2 节，公式 3 与表 1](https://aclanthology.org/2025.findings-acl.1204.pdf#page=3)，[第 23446 页，图 14，QMSum](https://aclanthology.org/2025.findings-acl.1204.pdf#page=19)。 [返回正文](#citing-26)
{: #r07}

[回到篇首](#muse-journal)
