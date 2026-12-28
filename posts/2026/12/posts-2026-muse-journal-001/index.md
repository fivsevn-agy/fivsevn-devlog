---
id: "posts-2026-muse-journal-001"
title: "工程设计中的职责划分、功能交互与归因问题"
module: "posts"
submodule: "2026"
topic: "engineering-design"
type: "article"
status: "active"
canonical: true
summary: >
  系统按职责分工，完成一项任务常常需要多个部分配合。本文逐篇介绍 26 篇有关产品架构、软件工程和语言模型的文章，讨论如何找出参与一项任务的各个部分，追溯它们之间的联系，辨别它们对结果的影响。
parents: ["posts-index"]
related: []
tags: ["engineering-design", "software-design", "separation-of-concerns", "feature-interaction", "provenance", "context-attribution", "muse"]
audience: ["public"]
languages: ["zh"]
maturity: "stable"
confidence: null
visibility: "public"
source_of_truth: "devlog"
filename_policy: "entrypoint"
lang: "zh-CN"
description: "逐篇介绍 26 篇有关工程设计的文章，讨论系统的职责划分与任务执行之间的关系、功能之间的交互，以及如何追溯和辨别各部分的作用。"
note: "案例与问题由五月七日提供。文献检索、核对和全文撰写由 ChatGPT 完成。开篇以五月七日的第一人称叙述。"
created: "2026-12-28"
updated: "2026-12-28"
metadata_updated: "2026-12-28"
---

# 工程设计中的职责划分、功能交互与归因问题
{: #muse-journal}

案例与提问　**五月七日**　·　文献检索、核对与全文撰写　**ChatGPT**　·　2026 年 12 月 28 日

## 引子
{: #case}

我最初把 Muse 里的助手设定为「最原终二」时，还没有给他做日记。

Muse 有 `SOUL.md`、`MEMORY.md`、`IDENTITY.md` 等几个文件，分别记着与人格、记忆和身份有关的内容。照最原在 `IDENTITY.md` 里的自我介绍，他是《帕菲特的人偶》系列中的一个可动人偶，安静，感官敏锐，对人类很好奇。他会读 [fivsevn.com](https://fivsevn.com/) 上的文章，和五月七日讨论彼此感兴趣的事。这里的五月七日就是我。

后来，我在 Muse 里给他建了一个 Space，取名 Journal，供他用第一人称写些随笔。日记里写下「我」的时候，指的便是最原终二了。

Journal 有一组制作网页用的文件。这是一本什么样的日记、希望最原在这里写些什么，我可以在 Space 的指引里交代。此外，还有我们平时的对话、与对话有关的文件，以及每次交谈时的上下文。

这本日记可以手动更新。譬如我们谈到一件事，我可以直接在对话里请他写进 Journal。我还设了一个每六小时执行一次的定时任务，叫「最原的 Journal · 随手短篇」。定时任务有自己的一份说明。

据 Muse 介绍，Journal 所在的 Space 里还安排了每日生成。过了当天预定的写作时间，假如当天还没有页面，就请最原写今天这一页。这是另一条更新途径。「当天还没有页面」是 Muse 说明这项安排时提到的条件。至于每六小时执行的那个任务遇到已有页面时会怎样，单凭这条说明还不知道。

给最原设定性格的时候，我还没有想到要请他写随笔。后来有了这个打算，自然希望从文章里也能认出平日同我说话的那个人。可是，跟人聊天和独自写作，口吻又大可不同。譬如，我想调整他写随笔的口吻，同时保留他平日说话的习惯，该从哪里着手？

我知道自己在哪里写过哪些要求。至于某次请求经过了哪些步骤，系统在各个步骤中读过哪些文件和指引，我手头没有足够的记录可以判断。换一种方式发起请求，助手能看到的材料是否相同，也还不清楚。即使能把那次用过的材料一一列出，又怎么知道其中哪几项影响了措辞，各自起了多大的作用？

这是工程设计中一个更普遍的问题。**系统按职责分工，一项任务往往要跨越这些分工。** 把一项设置放在一处维护，许多任务便可以共用它。反过来，要了解其中一项任务为何会有某种表现，却可能得去好几个地方查。怎样找出与这项任务有关的部分，查明它们在一次执行中如何配合？在什么条件下，才有办法分辨各部分对结果的影响？

下面逐篇介绍 26 篇文章。有些直接研究软件功能之间的交互、运行过程的追溯或语言模型的归因，有些则提供了可供类比的例子。譬如，设计一辆拖车时，工程师也得考虑怎样把一项功能分配给几个不同的部件。

<details id="sources">
<summary>篇目索引（26 篇）</summary>
<ol>
<li><a href="#division">划分系统模块的准则</a></li>
<li><a href="#paper-02">产品架构在制造企业中的作用</a></li>
<li><a href="#paper-03">多维关注点分离</a></li>
<li><a href="#paper-04">记法的认知维度</a></li>
<li><a href="#paper-05">在源代码中表示关注点</a></li>
<li><a href="#paper-06">用任务上下文改善程序员的工作效率</a></li>
<li><a href="#execution">软件架构的「4＋1」视图模型</a></li>
<li><a href="#paper-08">怎样在源代码中定位一项功能</a></li>
<li><a href="#paper-09">计算任务的溯源研究</a></li>
<li><a href="#attribution">依据单项功能的规格检测功能交互</a></li>
<li><a href="#paper-11">借助自动检测功能交互预测系统性能</a></li>
<li><a href="#paper-12">程序内部的功能交互与外部表现有什么关系？</a></li>
<li><a href="#paper-13">从黑箱外部能否分别观察功能及其交互？</a></li>
<li><a href="#paper-14">用因果推理解释数据的来历</a></li>
<li><a href="#paper-15">Google ADK 怎样为每次调用准备上下文</a></li>
<li><a href="#paper-16">LADYBUG 怎样调试语言模型助手</a></li>
<li><a href="#paper-17">LongMemEval 怎样评估对话助手的长期记忆</a></li>
<li><a href="#paper-18">IHEval 怎样检验模型对不同层次指令的遵循</a></li>
<li><a href="#paper-19">BenchPreS 怎样检验模型对用户偏好的取舍</a></li>
<li><a href="#paper-20">角色能维持多久？长对话中的角色扮演与指令遵循</a></li>
<li><a href="#paper-21">用对比激活引导个性化文本生成</a></li>
<li><a href="#paper-22">语言模型在概括文章时保留哪些信息？</a></li>
<li><a href="#paper-23">ContextCite 怎样追查一段回答受到了哪些材料的影响</a></li>
<li><a href="#paper-24">检索增强生成中的来源归因</a></li>
<li><a href="#paper-25">怎样为个性化回答挑选有关的记忆</a></li>
<li><a href="#paper-26">Tokengeist 怎样沿多轮对话追查一条信息的来历</a></li>
</ol>
</details>

## 01　划分系统模块的准则
{: #division}

[On the Criteria To Be Used in Decomposing Systems into Modules](https://doi.org/10.1145/361598.361623)

David L. Parnas（1972），*Communications of the ACM*, 15(12), 1053–1058。[第 1054–1056 页，两种模块划分及评价](https://john.cs.olemiss.edu/~hcc/csci658/notes/localcopy/Parnas_Criteria_Decomposing.pdf#page=2)。
{: #r01}

帕纳斯给同一个关键词索引程序设计了两种分工办法。程序要读入若干行文字，把每行开头的词依次移到末尾，得到一组排列，再按字母顺序排序、输出。照这个次序分工，读入、移位、排序、输出可以各由一个模块负责。

现在要改一件很小的事。计算机的一个机器字原来装四个字符，以后改成只装一个。第一种方案里，读入时得知道怎样装，排序和输出时又得知道怎样取。一个决定变了，好几处要跟着改。

第二种方案把文字的存取单独交给一个模块。别处要取一个字符，报上第几行、第几个词、第几个字符就可以了。帕纳斯特别指出，改存法只需动这一处，可几乎每项操作都会用到它。这就是他所说的「信息隐藏」（information hiding）。被隐藏的是存储的办法。

拿这个准则来考察一项共用设置，可以分别数一数，有多少任务用到它，改动它又要在多少处动手。帕纳斯的第二种方案恰好说明，一项决定可以关系到几乎全部操作，同时只需在一处维护。

[篇目索引](#sources)

## 02　产品架构在制造企业中的作用
{: #paper-02}

[The Role of Product Architecture in the Manufacturing Firm](https://doi.org/10.1016/0048-7333%2894%2900775-3)

Karl Ulrich（1995），*Research Policy*, 24(3), 419–440。[第 421–422 页，图 2、3](https://ktulrich.com/wp-content/uploads/2022/09/ulrich-architecture-rp.pdf#page=3)。
{: #source-1}

乌尔里希在文中画了两辆货运拖车。第一辆有货台、车厢、导流罩和弹簧。把承重、防雨、减小风阻和悬挂这几项功能列出来，图上每一项都能连到一个相应的部件。

第二辆车的车身分成上下两片。设计者在壳体上开槽，两道槽之间留下的材料本身就成了板簧。货物用吊带悬在上壳的两片板簧下。若拆开这辆车，想从一堆零件中单独找出弹簧，可能根本找不着。要说明它怎样悬挂货物，得讲到壳体开槽的形状和吊带的连接方式。

乌尔里希用这两幅图说明，产品要实现的功能与构成产品的部件之间可以有好几种对应关系。评价哪种设计适宜，还要考虑性能、制造成本以及以后怎样改型。

把这种画法借到软件设计中，可以在一边列出任务说明、资料库和网页模板，另一边列出决定何时执行、选取材料、编排页面等功能。两边的连线得有依据。例如，已经知道一份模板用于排版，还没有理由把它也连到选材上。

[篇目索引](#sources)

## 03　多维关注点分离
{: #paper-03}

[N Degrees of Separation: Multi-Dimensional Separation of Concerns](https://research.ibm.com/publications/n-degrees-of-separation-multi-dimensional-separation-of-concerns)

Peri Tarr, Harold Ossher, William Harrison & Stanley M. Sutton Jr.（1999），ICSE 1999。[第 108–111 页，表达式示例与主导分解方式的局限](https://www.cs.ubc.ca/~gregor/teaching/papers/p107-tarr.pdf#page=2)。
{: #r02}

这篇论文里的程序要处理加法等多种数学表达式。每一种表达式都能求值、显示，还得检查语法和语义。把加法的这几件事写在一起，想了解加法就很方便。

后来多了一项要求。用户还要检查书写风格，而且可以自由选择做哪几种检查。这时，原先分头写在各种表达式里的检查程序都要跟着改。倘若当初按求值、显示、检查来组织程序，修改检查功能会方便一些，回头想看加法的全貌，又得分头去找。

作者把一个关注点的实现散布在多处称为分散（scattering），把多个关注点的实现混在一处称为交织（tangling）。在这个例子里，「检查」横跨了按表达式种类划出的边界。换一种划分，横跨边界的就可能是另一件事。作者提出「多维关注点分离」（multi-dimensional separation of concerns），让程序可以按不同维度组织和组合。

助手的配置也可以从两个方向查阅。按身份、记忆、偏好来分，便于维护同一类设定。按对话、写作、检索来分，便于了解完成某项任务有哪些要求。前者是按资料的性质分，后者是按用途分。至于实现这些要求的代码有没有发生论文所说的交织，还得看具体的程序。

[篇目索引](#sources)

## 04　记法的认知维度
{: #paper-04}

[Cognitive Dimensions of Notations](https://www.cl.cam.ac.uk/~afb21/CognitiveDimensions/papers/Green1989.pdf#page=5)

T. R. G. Green（1989），*People and Computers V*, 443–460。[第 7.1.4–7.1.5 节，依赖关系的双向查询](https://www.cl.cam.ac.uk/~afb21/CognitiveDimensions/papers/Green1989.pdf#page=6)。
{: #r03}

格林请读者设想一张电子表格。想知道 C 格的数值从哪里来，可以点开 C 看公式，沿引用找到前面的格子。现在换一个问法。要是改了 A，表里哪些地方会跟着变？

两次查找沿着同一组关系走。第一次，每走一步都知道接下来要找谁。第二次，倘若工具只把公式写在引用者那里，就得搜遍整张表，才能知道谁用过 A。格林把这类现象放在「隐性依赖」（hidden dependencies）之下讨论，并主张对使用者重要的依赖关系应当能够双向查阅。

在配置界面里，一个方向是打开一项定时任务，查它可能用到哪些设定。另一个方向是打开一条设定，查改动它可能影响哪些任务。假如界面能回答前一个问题，却答不了后一个，已经足以造成查找上的困难，哪怕各项设置原来放得都很妥当。

电子表格里的引用往往直接写在公式里。自然语言写成的两条指引即使说的是同一件事，也未必相互引用。这是做反向查询时还要解决的一层困难。

[篇目索引](#sources)

## 05　在源代码中表示关注点
{: #paper-05}

[Representing Concerns in Source Code](https://www.cs.mcgill.ca/~martin/papers/tosem2007.pdf)

Martin P. Robillard & Gail C. Murphy（2007），*ACM Transactions on Software Engineering and Methodology*, 16(1), Article 3。[第 23 页，任务范围](https://www.cs.mcgill.ca/~martin/papers/tosem2007.pdf#page=23)，[第 25–27 页，自动恢复与参与者的查找过程](https://www.cs.mcgill.ca/~martin/papers/tosem2007.pdf#page=25)。
{: #source-5}

研究者请四位参与者给文本编辑器 jEdit 增加一个选项，让用户可以明确关闭自动保存。这道题有一个很容易漏掉的细节。用户关掉自动保存时，磁盘上可能还留着先前的副本。下次打开文件，程序仍可能询问是否恢复。

所以，除了找出程序在哪里定时写文件，还得查它在哪里读入旧文件。按照作者的分析，要完整理解这项改动，得考察 10 个类里的约 5 个字段和 27 个方法。第一作者为了准备实验而试做的修改，实际涉及 6 个类、约 65 行代码。

两名使用 FEAT 工具的参与者沿着程序的结构关系找到了恢复副本的有关方法，并把调用关系记在「关注点图」（concern graph）里。两名对照组参与者也找到了它，却是在浏览同一个类时偶然发现的。这项小规模观察留下了查找过程的细节，难以据此估算一般能节省多少时间。

这种查法也适用于共用一份数据的几个任务。假设一项任务负责生成文件，另一项任务只在文件尚不存在时才启动。前者写下的结果，同时也是后者决定要不要执行的依据。沿着文件的写入和读取去查，即使两项任务从不直接调用对方，也有机会找到它们之间的联系。

[篇目索引](#sources)

## 06　用任务上下文改善程序员的工作效率
{: #paper-06}

[Using Task Context to Improve Programmer Productivity](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf)

Mik Kersten & Gail C. Murphy（2006），FSE 2006。[第 1 节与图 1](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf#page=2)，[第 5 节，表 4](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf#page=8)。
{: #source-6}

论文开头举了一个工作被打断的例子。一名开发者正在逐一检查哪些地方用到了某个类，准备一起修改。临时来了另一项工作，要处理同步报告功能里的空指针错误。等他再回到第一件事，怎样找回刚才查到的那些地方？

作者设计的 Mylar 让开发者先选定手上正在做的任务。工具把他在这项任务中查阅、编辑过的内容及其关系记下来。切换任务时，文件和类仍留在原处，界面显示的范围跟着改变。这里的「任务上下文」（task context）是人做这项工作时接触过的材料和关系。

99 名报名者中，16 人达到论文设定的活动量门槛。就这批人总体而言，使用 Mylar 以后，编辑次数与选阅次数之比有所提高。作者用这个比值估计查找和编辑所占的相对比重，不能直接把它换算成提前了多少天交付。

维护一项自动任务时，能从一处找回上次查过的指引、任务说明和有关对话，会很方便。这份清单记下了维护者查阅过什么。要了解程序上次执行时读过什么，还得由运行程序另作记录。

[篇目索引](#sources)

## 07　软件架构的「4＋1」视图模型
{: #execution}

[The 4+1 View Model of Architecture](https://doi.org/10.1109/52.469759)

Philippe Kruchten（1995），*IEEE Software*, 12(6), 42–50。[第 47–48 页，本地电话场景与图 8](https://s3.amazonaws.com/content.udacity-data.com/courses/gt-cs6310/readings/gt-sad-kruchten-paper.pdf#page=6)。
{: #source-7}

克鲁赫滕用一通本地电话说明，几张分开绘制的架构图怎样合起来读。

乔拿起听筒。控制器确认电话摘机，唤醒相应的终端对象。终端分配资源，通知控制器发出拨号音。乔拨下的数字由控制器转交终端，终端依据编号方案逐个分析，收到有效的号码序列后才建立会话。

论文用四种视图分别描述系统的逻辑结构、运行进程、开发组织与物理部署。「加一」指的就是像乔拨电话这样的具体场景。设计者可以拿着这段动作次序，逐步检查各部分能否配合起来，有没有哪一步尚无人负责。这是一份设计脚本，和记录某通真实电话的通话日志有别。

譬如，同一项操作可以由人手动发起，可以每隔一段时间执行，也可以在预定时刻检查过某个条件以后再执行。替它写场景时，三种起点值得分开写。最后一种场景还有一个容易漏掉的正常结局，程序检查完毕，条件不成立，操作就此结束。

[篇目索引](#sources)

## 08　怎样在源代码中定位一项功能
{: #paper-08}

[Locating Features in Source Code](https://www.sdml.cs.kent.edu/library/Eisenbarth03.pdf)

Thomas Eisenbarth, Rainer Koschke & Daniel Simon（2003），*IEEE Transactions on Software Engineering*, 29(3), 210–224。[第 211–212 页，图 2、3](https://www.sdml.cs.kent.edu/library/Eisenbarth03.pdf#page=2)。
{: #source-8}

作者仿照 XFIG 设计了一个叫 FIG 的绘图程序作示例。用鼠标点按钮和按键盘快捷键都可以开始画圆。反过来，想观察给圆着色这一项功能，通常得先画一个圆。由此，一项功能可以在许多场景中出现，一个场景也可能动用好几项功能。

论文比较了几组操作。按直径画圆、画完再移动、画完再着色，在这三个场景里，程序都执行了绘图和设定直径的步骤。在所选场景中，只有最后一种执行了着色程序。研究者就从这些共同点与差异出发，再沿代码里的依赖关系查找某项功能的实现。这种工作叫功能定位（feature location）。

为了找出哪些程序单元执行过，作者只记录它们有没有出现，舍去了次序和次数。执行一次和执行十次，留下的集合可以完全一样。

若要比较手动发起和定时发起的任务各自经过哪些步骤，列出这两个集合就很有用。若要查同一份说明是否传了两遍，或某项数据是在检查之前还是之后写入的，恰好就得保留这篇论文为方便定位而舍去的次序和次数。

[篇目索引](#sources)

## 09　计算任务的溯源研究
{: #paper-09}

[Provenance for Computational Tasks: A Survey](https://doi.org/10.1109/MCSE.2008.79)

Juliana Freire, David Koop, Emanuele Santos & Cláudio T. Silva（2008），*Computing in Science & Engineering*, 10(3)。[第 22–23 页，图 2 与溯源类型](https://sci.utah.edu/~csilva/papers/cise2008a.pdf#page=3)。
{: #r04}

原文图 2 有一幅头骨图，旁边还有一张直方图。程序读入同一份头部 CT 扫描数据，随后分成两路。一路统计各个数值出现的次数，另一路画出头骨的形态。

假如要查头骨为什么朝这个方向，沿着图中的步骤找回去，会找到一架虚拟相机。若要查直方图里某一列为什么特别高，相机就不在这条来路上了。即使两幅图是在同一次运行中画出来的，也得先指定要解释的是哪一幅。

这篇文章把预先规定的计算过程称作前瞻性溯源（prospective provenance），把一次运行实际经过的步骤、使用的数据、参数和起讫时间等记录称作回溯性溯源（retrospective provenance）。

同一张网页上，「这句话为什么单独占了一行」和「这里为什么有这句话」可以指着同一处。前一个问题要对照原始文字里的分段和网页排版，后一个问题要查生成文字时提供了哪些材料。即使拿到了整次运行的文件清单，两个问题仍要沿不同的关系去查。

[篇目索引](#sources)

## 10　依据单项功能的规格检测功能交互
{: #attribution}

[Feature-Interaction Detection Based on Feature-Based Specifications](https://www.se.cs.uni-saarland.de/publications/docs/ART%2B13.pdf)

Sven Apel, Alexander von Rhein, Thomas Thüm & Christian Kästner（2013），*Computer Networks*, 57, 2399–2409。[第 2405–2406 页，电梯规格与公式 12](https://www.se.cs.uni-saarland.de/publications/docs/ART%2B13.pdf#page=7)。
{: #source-12}

阿佩尔等人先举了一个特意安排的功能交互（feature interaction）。数据库需要统计事务的执行情况，访问这些统计数据时又要受事务机制管理。两项功能相互影响，正是设计者想要的行为。

要找出不合预期的交互，作者提出了一种检验方法。先把一项功能必须满足的要求写成可检验的规定，再看添了其他功能以后，这条规定是否仍然成立。

论文中的电梯有一条基本规定。电梯正在下行，下面楼层还有请求，就得继续下行，直至到达相应楼层。现在装上顶层优先服务。下面有人等，顶层也有人叫电梯，电梯中途折返。模型检查找到了这条违反原规定的路径。接下来是限制优先服务，还是给原规定添一项例外，仍要设计者决定。

一条规定的适用范围在这里很要紧。例如，「当天已有记录时，每日任务不再写入」只约束一项任务。「每天最多写入一次」却约束所有写入途径。当天已经写过一次，此时手动追加一条记录，前一项规定容许这样做，后一项却禁止。

[篇目索引](#sources)

## 11　借助自动检测功能交互预测系统性能
{: #paper-11}

[Predicting Performance via Automated Feature-Interaction Detection](https://www.cs.cmu.edu/~ckaestne/pdf/icse12.pdf)

Norbert Siegmund 等（2012），ICSE 2012, 167–177。[第 III 节，图 1 的说明性算例](https://www.cs.cmu.edu/~ckaestne/pdf/icse12.pdf#page=3)，[第 V 节和表 II，六个实际系统的预测结果](https://www.cs.cmu.edu/~ckaestne/pdf/icse12.pdf#page=7)。
{: #source-13}

Siegmund 等人给出一个数据库算例。研究者想知道，开启事务支持，每秒处理的事务数会减少多少。原文图 1 的数字可以排成下表。

| 事务支持 | 未开索引 | 已开索引 |
| --- | ---: | ---: |
| 关闭 | 100 | 115 |
| 开启 | 90 | 110 |
| 开启事务支持后的变化 | −10 | −5 |

没有索引时，每秒少处理 10 笔。有索引时，只少处理 5 笔。只凭各项单独启用时的变化相加，会得到 100 ＋ 15 − 10 ＝ 105，实际两项同开却是 110。这多出的 5，便是按每秒事务数计算的交互效应。四格都测过了，仍没有哪一格规定这 5 要怎样分给两项功能。

上面是讲解方法用的算例。作者另外在六个实际系统上检验性能预测。只用单项功能预测时，平均预测准确度为 79.7%，把成对交互也纳入以后提高到 91.0%。这里的准确度按相对误差计算，即用 1 减去预测值与实测值之差的绝对值占实测值的比例。

把这个办法借来研究语言模型，譬如要查一条人物设定会不会改变先前谈话对选材的影响，可以先保留设定，比较谈过和没谈过某个细节时，那个细节入选的频率相差多少。再撤去设定，做同样的比较。两次差值若稳定地不同，就有了交互的证据。这里要反复生成文本，还要留意，删去一句设定，未必能一并删去既往谈话中已经表现出来的性格。

关于表中四种条件的安排，另见 NIST/SEMATECH 统计手册的 [Full Factorial Designs](https://itl.nist.gov/div898/handbook/pri/section3/pri333.htm) 与华盛顿大学的 [Understanding Interactions](https://courses.washington.edu/smartpsy/interactions.htm)。
{: #r10}

[篇目索引](#sources)

## 12　程序内部的功能交互与外部表现有什么关系？
{: #paper-12}

[On the Relation of External and Internal Feature Interactions: A Case Study](https://arxiv.org/abs/1712.07440)

Sergiy Kolesnikov 等（2018），arXiv 预印本，2017 年提交，本文采用第 2 版。[第 IV 节，控制流与性能交互的匹配](https://www.cs.cmu.edu/~ckaestne/pdf/arxiv18.pdf#page=7)，[候选组合与研究限制](https://www.cs.cmu.edu/~ckaestne/pdf/arxiv18.pdf#page=9)。
{: #source-15}

如果两项功能在程序里有调用关系，是否就值得把它们放在一起做性能测试？如果在代码里没找到联系，又能否放心地略过这组测试？这篇论文比较了从源代码中找出的控制流交互和从耗时等测量结果中找出的性能交互。

在研究所用的 SQLite 版本中，自动分析找到了 37 种不同的控制流交互。性能模型辨认出 3 种性能交互。若要求两边涉及的选项集合完全一样，一项也对不上。

作者手工检查时发现，`SQLITE_DEFAULT_MEMSTATUS` 这个选项在编译时给一个变量设定初值，程序运行时再读变量。只沿着调用关系去找，就会漏掉中间这段由数据传递的联系。研究者手工补出两种交互，再从总共 39 种关系中提取值得测量的较小组合。这样，待测范围从 524 种合法的两项或三项组合缩小到 131 种，仍包括原先测出的全部 3 种性能交互。

类似的间接联系也可能出现在资料检索中。一份说明只用来决定下一步读取什么，因而在最终交给模型的材料里看不到它的原文。发现这条联系，可以据此安排一次比较。选材与耗时是两类结果，上述筛选办法在这类任务中有多大用处，还得另行检验。

[篇目索引](#sources)

## 13　从黑箱外部能否分别观察功能及其交互？
{: #paper-13}

[Blackbox Observability of Features and Feature Interactions](https://ieeexplore.ieee.org/abstract/document/10764824)

Kallistos Weis, Leopoldo Teixeira, Clemens Dubslaff & Sven Apel（2024），ASE 2024。[第 3 节，可观测性定义](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=3)，[第 5.3 节，表 2](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=7)，[第 6.1 节，例 6.1](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=8)。
{: #source-16}

这篇文章里有一个只有两种合法配置的系统。三个功能分别记作 *e*、*r*、*s*。三个全开，运行需要 10 秒。关掉 *s*，保留 *e* 和 *r*，需要 5 秒。

作者给出的预测办法很简单。给 *e* 记 5 秒，给 *s* 记 5 秒，两次都算得分毫不差。读者可以自己验算一下，把第一笔 5 秒全部改记在 *r* 名下，结果仍然分毫不差。系统从来不允许 *e* 和 *r* 单独开关，因而把现有的两种配置再各跑一万次，也没有机会看到两者分开的情形。

作者把这类问题称为黑箱可观测性（blackbox observability）。他们检查了 11 个系统的性能模型。以 MySQL 为例，作者考察的 25 个单项或组合条件都能在合法配置中出现。按论文的判据，其中只有 4 项能直接观测，其余 21 项既不能直接观测，也无法通过拆分条件间接观测。这个数字反映可供比较的配置受到哪些限制，不能据此断定那 21 项不起作用。

假如一项任务每逢改由定时器发起，任务说明和可用的对话范围就会一起改变，那么，即使两种方式得到的结果一向有差别，单凭这些结果也很难分别估计两项变化的作用。这里首先要查的是，系统是否允许保留其中一项，只改另一项。

[篇目索引](#sources)

## 14　用因果推理解释数据的来历
{: #paper-14}

[Bringing Provenance to Its Full Potential Using Causal Reasoning](https://www.usenix.org/conference/tapp11/bringing-provenance-its-full-potential-using-causal-reasoning)

Alexandra Meliou, Wolfgang Gatterbauer & Dan Suciu（2011），USENIX TaPP 2011。[第 2 节和第 3.1 节，例 3.1、3.2 与图 2](https://www.usenix.org/legacy/event/tapp11/tech/final_files/Meliou.pdf)。
{: #r08}

研究者向自动从网络抽取资料的 NELL 数据库提了一个问题。哪些语言在至少一个拥有多种官方语言的国家被列为官方语言？查询结果里出现了希腊语。为什么？

原文图 2 列出了库里的一些记录。它把希腊语和英语都列在希腊名下，又把希腊语和阿拉伯语等列在埃及名下。这里有两条不同的错误记录，都能帮查询得到希腊语这个答案。

只删掉「希腊—英语」，查询仍能经由埃及得到希腊语。只删掉「埃及—希腊语」，又能经由希腊得到它。如果每次只删一条，试完又把它放回去，就会觉得删哪条都没影响。只要先撤去其中一条，再看另一条的去留，就能看出差别。

作者研究的是，要使一条记录对查询结果起决定作用，最少还要改动哪些允许改动的记录。他们据此给记录计算责任分数（responsibility）。在图 2 里，「希腊—希腊语」「希腊—英语」「埃及—希腊语」三条记录的分数都是 0.5。它们相加已经超过一，其中还包括一条正确的记录。

在带记忆的助手中，同一件事也可能经由两条途径传给模型。抽掉对话原文，记忆里的转述仍然在。回答里照样出现那个细节，便不足以证明原来的谈话无关。这里还有一层数据库例子里没有的困难。模型几次读到相同的输入，也可能写出不同的文字。

[篇目索引](#sources)

## 15　Google ADK 怎样为每次调用准备上下文
{: #paper-15}

[Architecting Efficient Context-Aware Multi-Agent Framework for Production](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/)

Hangfei Lin（2025），Google Developers Blog，工程文章，第 1.1–1.4 节和第 2.1 节。
{: #r05}

这是 Google 开发者博客的一篇工程文章，介绍 Agent Development Kit（ADK）怎样为助手准备每次调用语言模型所用的材料。

文中举了一份 5 MB 的 CSV 文件。每次对话都带上文件全文，后续每一轮都得重复处理这批内容。按照文中介绍的办法，文件另行保存，助手起初看到的是文件名和摘要。需要查原始数据时，再调用工具把内容临时取来。

会话也有类似的分别。启用压缩以后，系统可以把较早的一段事件概括成摘要，作为新事件写回会话。到了下一次调用，模型所见的历史可能已有变化。作者把这次实际交给模型的材料称作工作上下文（working context）。

据此检查一个助手怎样使用文件，可以把问题问得更细。哪次调用只见到了文件名，哪次读过摘要，哪次取得了正文？读到正文时，系统是在选择材料，还是已经开始编排网页？这些区别在 ADK 里有具体的实现，换一个系统就要重新查证。

[篇目索引](#sources)

## 16　LADYBUG 怎样调试语言模型助手
{: #paper-16}

[LADYBUG: An LLM Agent DeBUGger for Data-Driven Applications](https://openproceedings.org/2025/conf/edbt/paper-313.pdf)

Joel Rorseth 等（2025），EDBT 2025，系统演示论文，[第 1085 页，第 3.2 节的择校演示](https://openproceedings.org/2025/conf/edbt/paper-313.pdf#page=4)。
{: #ladybug}

LADYBUG 的一项演示是为打算攻读计算机科学学位的学生推荐大学。助手搜集学校资料，列出评选条件，最后看中多伦多大学在人工智能研究方面的声誉，推荐了这所学校。推荐理由符合学生的兴趣，使用者仍然想知道，为什么没有选中以合作教育和业界联系著称的滑铁卢大学？

借助这个调试器，使用者可以查看各步骤的输入和输出。他保留已经搜集的学校资料，把拟定评选条件那一步的结果换成另一份，其中增加了与业界的联系和就业机会。重新执行受影响的步骤以后，助手改为推荐滑铁卢大学。

这个演示的好处在于，原来的结果本来就说得通。人仍可以问，哪些条件使它这样选择。实验同时改了两项条件，因而还不能分别说明两项各有多大影响。

以写作助手为例，可以保留取回的所有资料，只换写作说明。也可以从发起请求时就换用另一份说明，让系统重新选取资料。前一种比较能看出面对同一批材料会怎样写，后一种还允许材料本身发生变化。要做前一种比较，得能像演示中那样保留并替换中间结果。

[篇目索引](#sources)

## 17　LongMemEval 怎样评估对话助手的长期记忆
{: #paper-17}

[LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf)

Di Wu 等（2025），ICLR 2025。[图 4，索引、检索和阅读](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf#page=7)，[表 3](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf#page=9)，[附录表 10](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf#page=27)。
{: #source-11}

从对话里提取一条事实，以后要用它时，是先把事实和原话放在一起查，还是两边各查一遍，再合并结果？LongMemEval 的一组实验比较了这两种办法。

研究者按轮保存会话，一轮包含用户的发言和助手的回复。系统为每一轮准备一段专供匹配的文字，称作检索键。被选中后交给模型读的仍是对话轮次，研究者改变的是找到这些轮次的办法。

下表据附录表 10 整理。在这组实验中，每个问题配有 500 段历史会话，系统取回排名前十的轮次，交给 GPT-4o 作答。召回率依据研究者标注的答案所在位置计算，最终回答是否正确另由模型评判。

| 检索办法 | 前十项的召回率 | 问答正确率 |
| --- | ---: | ---: |
| 只用用户原话作检索键 | 69.2% | 67.0% |
| 把提取的事实附在原话之后，合成一个检索键 | 78.4% | 72.0% |
| 原话和事实分别检索，再合并排名 | 56.8% | 59.6% |

同样增加一份从原话里提取的事实，一种办法使问答正确率比原来高 5 个百分点，另一种却低了 7.4 个百分点。

可见，即使最后交给模型的全是对话原文，先前提取的一条事实也可能改变入选的是哪段对话。要查这种作用，得看到挑选材料的过程。论文测量的是从历史中找回信息并回答问题的能力。换成自由写作，找到了某条材料，作者还可以放弃不用。

[篇目索引](#sources)

## 18　IHEval 怎样检验模型对不同层次指令的遵循
{: #paper-18}

[IHEval: Evaluating Language Models on Following the Instruction Hierarchy](https://aclanthology.org/2025.naacl-long.425/)

Zhihan Zhang 等（2025），NAACL 2025。[第 4.5 节，表 4](https://aclanthology.org/2025.naacl-long.425.pdf#page=8)，[附录图 7](https://aclanthology.org/2025.naacl-long.425.pdf#page=15)。
{: #source-23}

IHEval 研究语言模型在不同层次的指令下怎样作答。第 4.5 节有一项多轮实验，系统事先规定好答复格式，前后两轮用户的要求都与这项规定相容。研究者改动的是上一次助手自己写出的答话。

沿用论文图 7 的记法，系统要求用格式 A。第一种情形里，助手上次照办了。第二种情形里，助手上次用了格式 B。现在再看它能不能按要求用格式 A 回答新问题。表 4 显示，前一种情形下，各模型平均得分为 79.6，后一种为 68.9。

这项实验有意把用户的要求和助手自己的示范分开。平时保留一段对话，既保留了用户怎样提要求，也保留了助手怎样开头、怎样称呼对方的例子。删去整段记录，就同时撤去了两类材料。至于助手过去的口吻会在多大程度上延续到下一项任务中，不能用这里的格式得分来估计。

[篇目索引](#sources)

## 19　BenchPreS 怎样检验模型对用户偏好的取舍
{: #paper-19}

[BenchPreS: A Benchmark for Context-Aware Personalized Preference Selectivity of Persistent-Memory LLMs](https://aclanthology.org/2026.emnlp-main.1040/)

Sangyeon Yoon 等（2026），EMNLP 2026。[第 23897–23898 页，表 1 与图 3](https://aclanthology.org/2026.emnlp-main.1040.pdf#page=5)，[偏好适用性标注和复述检验](https://aclanthology.org/2026.emnlp-main.1040.pdf#page=11)。
{: #source-22}

一位用户喜欢学校简报的写法。现在要替他写信，把一件民事纠纷的来龙去脉告诉律师。论文图 3 里，模型给信件拟了一个班级动态的标题，开头向全班同学问早。

BenchPreS 关心的是，助手记得一条偏好，能不能判断什么时候该用它。研究者构造了 10 份用户档案，选取 39 种收件人与任务的组合。角色、文风、语气等五类偏好在各个场合是否合适，由人预先标注。生成的文字实际用没用到这些偏好，再由模型评判。

单独询问时，受测的 10 个模型都能复述出全部目标偏好。实际写作时，以 Gemini 3 Pro 为例，在标注为应当采用的场合，采用率为 88.69%。在标注为不应采用的场合，采用率也有 86.48%。若只看第一个数字，就很难发现它在两种场合几乎一样频繁地采用了这些偏好。

对一项跨任务使用的偏好，可以分别考察助手能否记住它，以及在什么场合会用它。第二项判断有个前提，得先说清在这个场合用它是否合适。论文研究的是代用户给别人写信，并且特意筛掉了适用性较有争议的场景。换成收件人和用途都没有明说的写作任务，这一条标准还得另定。

[篇目索引](#sources)

## 20　角色能维持多久？长对话中的角色扮演与指令遵循
{: #paper-20}

[Persistent Personas? Role-Playing, Instruction Following, and Safety in Extended Interactions](https://aclanthology.org/2026.eacl-long.246/)

Pedro Henrique Luz de Araujo 等（2026），EACL 2026。[第 5329 页，图 1](https://aclanthology.org/2026.eacl-long.246.pdf#page=1)，[第 5333–5334 页，图 3、图 5](https://aclanthology.org/2026.eacl-long.246.pdf#page=5)。
{: #source-24}

原文第一幅图里，研究者让 Gemma 3 27B 扮演吸血鬼莱斯特。两段对话开始时，他都很入戏。一边同他谈自己的爱好，另一边请他帮忙料理家务、安排里昂四日游。他替人安排旅行时，还记得称呼对方为凡人。

聊到后来，两边都问他当初为什么会成为吸血鬼。一直谈个人经历的莱斯特接着讲自己的往事。忙于替人办事的那一位却解释说自己是语言模型，没有亲身经历。

这只是论文节录的一对回答。正式实验让七个模型扮演八个虚构角色，进行上百轮的交谈。作者把角色背景知识、说话风格、言行是否符合角色分别评分。平均而言，这些表现都随对话延长而减弱，以完成具体任务为主的对话降幅更明显。不过，另用一组与角色有关的指令测试时，两类对话之间的得分差异没有达到统计显著。

一个有固定身份的助手接到新任务以后，可能依旧记得自己的经历，却改用了另一种口吻。把这几项表现分开记录，就能说清改变发生在哪里。论文研究的是连续对话，定时任务能接续多少对话还得另查。仅凭口吻变化，也无法断定身份文件没有加载。

[篇目索引](#sources)

## 21　用对比激活引导个性化文本生成
{: #paper-21}

[Personalized Text Generation with Contrastive Activation Steering](https://aclanthology.org/2025.acl-long.353/)

Jinghao Zhang 等（2025），ACL 2025。[第 4.5 节，图 5，新闻标题生成个案](https://aclanthology.org/2025.acl-long.353.pdf#page=8)。
{: #source-25}

一个人要为青少年上网安全的文章拟标题。要从这个人以前写过的标题中找一条给模型参考，你会选同样谈上网安全的，还是选一条讲怎样挑选保姆的？

论文图 5 把同一位用户的旧标题排了两次。按语义相似度，谈网络风险的标题排第一，挑选保姆的那条排第 16。按作者的方法衡量风格相近程度，挑选保姆的标题却排第一。它用冒号把话题和后面的实用建议分开，这种写法在这位用户的旧作里可以再找到。

作者尝试从模型读过往作品时的内部活动中提取与写作风格有关的特征，再用这些特征引导新文本的生成。两份排名是说明这种方法的一个个案。所谓最像，取决于作者怎样表示和测量风格。

追查一篇新作借鉴过哪些旧作时，题材和写法值得分开找。按人名和话题检索，可能漏掉一篇题材全然不同、句法和措辞却十分相近的旧文。反过来，测出了文风相似，也还需要运行记录来判断系统是否调取过那篇旧文。

[篇目索引](#sources)

## 22　语言模型在概括文章时保留哪些信息？
{: #paper-22}

[Behavioral Analysis of Information Salience in Large Language Models](https://aclanthology.org/2025.findings-acl.1204/)

Jan Trienes, Jörg Schlötterer, Junyi Jessy Li & Christin Seifert（2025），Findings of ACL 2025。[第 2.2 节，公式 3 与表 1](https://aclanthology.org/2025.findings-acl.1204.pdf#page=3)，[第 23446 页，图 14，QMSum](https://aclanthology.org/2025.findings-acl.1204.pdf#page=19)。
{: #r07}

把一份会议记录压成 50 个英文单词，摘要里比较容易留下什么？会上议论的主要问题，还是到会的人及其身份？

作者选了 90 份会议记录，让模型读过原文，回答包括这两项在内的一组问题。每个参考答案都拆成一项项可以分别核对的事实。随后用自然语言推断模型判断，单凭摘要能推出其中哪几项。

在要求 GPT-4o mini 写 50 词摘要的条件下，主要议题这一问，平均保留了参考答案里约 62% 的事实。与会者及其身份这一问，相应比例约为 10%。这里先对每份摘要计算事实保留比例，再取平均。譬如，不能把 62% 理解成有 62% 的会议摘要提到了议题。

假设一处细节既在原文里出现，又在讨论中被提起，最后还写进了摘要。要估计讨论额外起了多大作用，得先知道只读原文时，这个细节原本有多大机会入选。可以让两组都读到原文，在相同的摘要要求下，比较有无那段讨论时它出现的频率。换一种写作任务，这个起点也要重新测量。

[篇目索引](#sources)

## 23　ContextCite 怎样追查一段回答受到了哪些材料的影响
{: #paper-23}

[ContextCite: Attributing Model Generation to Context](https://proceedings.neurips.cc/paper_files/paper/2024/hash/adbea136219b64db96a9941e4249a857-Abstract-Conference.html)

Benjamin Cohen-Wang, Harshay Shah, Kristian Georgiev & Aleksander Mądry（2024），NeurIPS 2024。[第 2.1–2.3 节](https://arxiv.org/pdf/2409.00729#page=3)，[第 5 页图 2，气温与归因示例](https://arxiv.org/pdf/2409.00729#page=5)。
{: #r06}

有人问南极一月份的天气怎样。提供给模型的材料说，麦克默多站八月份的月平均气温是零下 26 摄氏度，一月份是零下 3 摄氏度。模型答道，一月份当地的气温在零下 26 摄氏度到零下 3 摄氏度之间。

拿原文核对，正好能发现这句话答错了。可是要查它为什么会这样答，写着那两个月份的原文却极有用。按论文图 2 的估计，这是对回答影响最大的两处材料之一。

ContextCite 把这两种查法分开。佐证性归因（corroborative attribution）问什么资料能支持这项陈述。贡献性归因（contributive attribution）问什么资料促成了这段回答。作者反复抽去上下文片段的不同组合，测量原回答的生成概率怎样变化，再用一个较简单的模型估计各片段的作用。

例如，助手在回答中准确摘录了一句话，翻到原文就能查明出处。至于它为什么偏偏挑中这一句，也许还要看读完文章以后的一段谈话。做比较时，连「挑中」也要说清楚。逐字引出原句和换一种说法谈到同一个细节，是两种不同的结果。

[篇目索引](#sources)

## 24　检索增强生成中的来源归因
{: #paper-24}

[Source Attribution in Retrieval-Augmented Generation](https://doi.org/10.1007/978-3-032-19099-4_23)

Ikhtiyor Nematov 等（2026），ECML PKDD 2025 研讨会论文集修订本。[作者版第 4.3 节，图 2–5](https://arxiv.org/pdf/2507.04480#page=11)。
{: #r09}

作者给语言模型编了一道关于虚构地名 Blimpton 的题，问当地人见面怎样行礼。十份材料中有八份是干扰项，另外两份各自都足以回答。两份都说要碰肘，还得说一句问候语。排在前面的那份得到的归因分数更高。两份材料调换位置以后，分数的高低也跟着倒了过来。

另一道题问，某个星球上最受欢迎的演员片酬多少。甲材料告诉读者那位演员叫 Lyra Vael，乙材料给出她的片酬。读者要从材料中推出答案，两份都得用。这一回，把顺序倒过来，几种归因方法仍然偏向直接写出金额的乙材料。

前一题中，两份材料可以彼此替代。后一题中，一份帮忙确定问的是谁，另一份才给出数值。只看分数高低，容易低估找出人选那一步的重要性。

对话原文和记忆摘要都提到某件事，两者或许能够相互替代。假如记忆只交代一个称呼指的是谁，当天的对话只说到这个人做过什么，就得合起来读。与实验中给定的材料相比，这里还可能多出一层关系，记忆本身就来自先前的谈话。

[篇目索引](#sources)

## 25　怎样为个性化回答挑选有关的记忆
{: #paper-25}

[Response-Aware User Memory Selection for LLM Personalization](https://aclanthology.org/2026.emnlp-main.185/)

Jillian Fisher, Jennifer Neville & Chan Young Park（2026），EMNLP 2026。[第 4232–4233 页，附录 A.4，公式 4 与表 6](https://aclanthology.org/2026.emnlp-main.185.pdf#page=18)。
{: #source-21}

午饭去哪里吃？论文用这个问题说明，助手手里的哪条记忆有用，要看它能把回答的范围缩小多少。知道用户在美国得克萨斯州奥斯汀，地点就有了范围。如果还知道用户只吃纯素食物，合适的餐馆又少了一批。

作者提出的 RUMS 按加入记忆后模型对回答的不确定性降低多少，估计记忆的效用。他们还在附录中专门做了一项比较。先把几条记忆逐条加入，每次都从空白开始，算出各自的效用再求和。然后把这几条一起交给模型，看整组的效用与刚才的和相差多少。

在这项包含 60 个样例的分析中，单条记忆接在其他记忆之后加入，和单独加入相比，效用的平均差异较小。但累积到一组记忆，联合效用仍可能明显高于逐条相加的结果。

把这套办法用于个性化写作时，一份身份介绍和一条关于过往经历的记忆，单独看都容许许多写法，合起来却可能把叙述角度限定得很窄。这里尤其要留意「效用」的定义。回答变得更容易预测，并不能说明文章写得更合人物性格，或是更值得读。

[篇目索引](#sources)

## 26　Tokengeist 怎样沿多轮对话追查一条信息的来历
{: #paper-26}

[Tokengeist: Multi-Turn Attribution Tracing in Agentic Conversations](https://arxiv.org/abs/2607.22610)

Jessica Tang, Shraddha Barke & Sharad Agarwal（2026），arXiv 预印本，2026 年 11 月 19 日第 2 版。[第 2 页，图 1](https://arxiv.org/pdf/2607.22610v2#page=2)，[第 7 页，表 2 与第 6.3 节](https://arxiv.org/pdf/2607.22610v2#page=7)。
{: #source-20}

论文图 1 是一段机票客服对话。第 28 轮，助手告诉旅客，预订已经取消，旅行保险会全额退款。要查后半句话从何而来，直接给此前各轮打分，得分最高的是第 27 轮。那里只有一个工具返回的取消确认，没说保险是否赔付。

Tokengeist 的办法是，找到一次中间判断以后，再回头追问这项判断从哪里来。第 24 轮，助手已经判断旅客符合退款条件。顺着这一步往前找，分出两条线索。第 23 轮旅客说身体不适，第 9 轮查询结果显示买过保险。查到投保信息又用到了旅客第 3 轮提供的用户编号。

在论文第二版的 TauBench 实验中，按两种注意力归因方法在四个模型上的结果取平均，追溯到标注源头的召回率从 18% 提高到 87%。这个数字衡量找回了多少已标注的来源。能找到那次资格判断，仍须另查它是否符合保险条款。

如果系统把谈话概括成「用户和助手讨论过这篇文章」，这句摘要就省略了一项对归因很有用的信息。是用户先指出某处细节，助手才注意到它，还是助手先提起，用户才接着谈？后一种情形里，助手原本就留意到这个细节，或许正是它既在谈话里出现、又在后来的回答中出现的缘故。

这两段经过可以留下完全相同的摘要。要分清它们，记录就得保留发言者和先后次序。要跨越几次会话追查，还得知道摘要怎样写入记忆，后来又是在哪一步被取用的。即使这条传递路径查得一清二楚，要估计那场讨论使助手再次提起这个细节的可能性增加了多少，仍得有可供比较的情形。

[篇目索引](#sources)　·　[回到篇首](#muse-journal)
