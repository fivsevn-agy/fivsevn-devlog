---
id: "posts-2026-muse-journal-001"
title: "一篇日记写成以后，怎样追溯各项设置的作用？——从 Muse 的 Journal 说起"
module: "posts"
submodule: "2026"
topic: "muse-journal"
type: "article"
status: "active"
canonical: true
summary: >
  最原终二的 Journal 可以从对话、每六小时的定时任务和 Space 内的每日安排更新。先记下它在 Muse 中的搭建方式，再逐篇介绍 26 篇相关文章，看看从一页成稿出发，可以怎样追查各项设置的作用。
parents: ["posts-index"]
related: []
tags: ["muse", "parfits-doll", "software-design", "separation-of-concerns", "feature-interaction", "provenance", "context-attribution"]
audience: ["public"]
languages: ["zh"]
maturity: "stable"
confidence: null
visibility: "public"
source_of_truth: "devlog"
filename_policy: "entrypoint"
lang: "zh-CN"
description: "以 Muse 中最原终二的 Journal 为例，逐篇介绍有关职责划分、功能定位、运行溯源、配置交互和语言模型归因的 26 篇文章。"
note: "案例与问题由五月七日提供。文献检索、核对和全文撰写由 ChatGPT 完成。开篇以五月七日的第一人称叙述。"
created: "2026-12-28"
updated: "2026-12-28"
metadata_updated: "2026-12-28"
---

# 一篇日记写成以后，怎样追溯各项设置的作用？——从 Muse 的 Journal 说起
{: #muse-journal}

案例与提问　**五月七日**　·　文献检索、核对与全文撰写　**ChatGPT**　·　2026 年 12 月 28 日

## 最原终二的 Journal
{: #case}

我最初把 Muse 里的助手设定为「最原终二」时，还没有给他做日记。

Muse 有 `SOUL.md`、`MEMORY.md`、`IDENTITY.md` 等几个文件，分别记着与人格、记忆和身份有关的内容。照最原在 `IDENTITY.md` 里的自我介绍，他是《帕菲特的人偶》系列中的一个可动人偶，安静，感官敏锐，对人类很好奇。他会读 [fivsevn.com](https://fivsevn.com/) 上的文章，和五月七日讨论彼此感兴趣的事。这里的五月七日就是我。

后来，我在 Muse 里给他建了一个 Space，取名 Journal，供他用第一人称写些随笔。日记里写下「我」的时候，指的便是最原终二了。

Journal 有一组制作网页用的文件。这是一本什么样的日记、希望最原在这里写些什么，我可以在 Space 的指引里交代。此外，还有我们平时的对话、与对话有关的文件，以及每次交谈时的上下文。

这本日记可以手动更新。譬如我们谈到一件事，我可以直接在对话里请他写进 Journal。我还设了一个每六小时执行一次的定时任务，叫「最原的 Journal · 随手短篇」。定时任务有自己的一份说明。

据 Muse 介绍，Journal 所在的 Space 里还安排了每日生成。过了当天预定的写作时间，假如当天还没有页面，就请最原写今天这一页。这是另一条更新途径。「当天还没有页面」是 Muse 说明这项安排时提到的条件。至于每六小时执行的那个任务遇到已有页面时会怎样，单凭这条说明还不知道。

给最原设定性格的时候，我关心的是他平时会留意些什么，怎样同我说话。即使日后不再写日记，这些设定对我们平时的来往仍然有用。等到请他写日记，我又希望写下这一页的最原，和刚才同我谈话的最原，是同一个人。可日记毕竟是他自己写的，和他在对话里回答我的问题，写法也可以很不一样。

顺着搭建的过程，我能说清楚每一项设置当初为什么放在那里。换个方向，从已经写成的一页日记往回查，事情就没有这么清楚了。

这一次是谁请他写的？如果是在对话里请他写，他能看到我们先前说过的哪些话？换成定时任务，或是 Space 里的每日生成，交到他手里的材料还一样吗？假如随笔提到我们聊过的一处细节，怎样才能知道，那段谈话对他选中这个细节究竟有多大影响？

我手头没有某一次写作的完整记录，无法确定那一次究竟加载了哪些文件和指引，也不知道有没有内容经过转述才传到他手里。因而我想先问得宽一些。**按职责分开维护各项设置很合理，完成一项任务要用到好几处设置也很合理。两者相遇时，怎样从任务这一头查到有关的分工，又怎样分辨它们各自的作用？**

下面逐篇介绍与这个问题有关的 26 篇文章。文中举的拖车、电话、数据库、语言模型等例子都出自相应的原文。介绍每篇文章时，也会谈到它与 Journal 的异同。涉及这本日记的推想还有待验证。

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

这篇论文给 Journal 提供了一个判断分工的标准。若最原的某项设定需要调整，值得先查的是这项决定需要在几处分别修改。至于聊天和写日记都用得上它，完全可以是这套分工原本要达到的效果。论文中模块之间有明确定义的接口，Muse 里看得见的几个文件是否有相应的边界，还须另查。

[篇目索引](#sources)

## 02　产品架构在制造企业中的作用
{: #paper-02}

[The Role of Product Architecture in the Manufacturing Firm](https://doi.org/10.1016/0048-7333%2894%2900775-3)

Karl Ulrich（1995），*Research Policy*, 24(3), 419–440。[第 421–422 页，图 2、3](https://ktulrich.com/wp-content/uploads/2022/09/ulrich-architecture-rp.pdf#page=3)。
{: #source-1}

乌尔里希在文中画了两辆货运拖车。第一辆有货台、车厢、导流罩和弹簧。把承重、防雨、减小风阻和悬挂这几项功能列出来，图上每一项都能连到一个相应的部件。

第二辆车的车身分成上下两片。设计者在壳体上开槽，两道槽之间留下的材料本身就成了板簧。货物用吊带悬在上壳的两片板簧下。若拆开这辆车，想从一堆零件中单独找出弹簧，可能根本找不着。要说明它怎样悬挂货物，得讲到壳体开槽的形状和吊带的连接方式。

乌尔里希用这两幅图说明，产品要实现的功能与构成产品的部件之间可以有好几种对应关系。评价哪种设计适宜，还要考虑性能、制造成本以及以后怎样改型。

回到 Journal，可以把页面上的文件、指引、任务说明列在一边，把「决定何时写」「选择写什么」「把文字排成网页」列在另一边。这样就能逐条查证两边的联系。拖车的连接方式画在图上，Journal 这张图里却应当留些空白。例如，已经知道一份文件用于制作网页，还没有理由把它也连到选材上。

[篇目索引](#sources)

## 03　多维关注点分离
{: #paper-03}

[N Degrees of Separation: Multi-Dimensional Separation of Concerns](https://research.ibm.com/publications/n-degrees-of-separation-multi-dimensional-separation-of-concerns)

Peri Tarr, Harold Ossher, William Harrison & Stanley M. Sutton Jr.（1999），ICSE 1999。[第 108–111 页，表达式示例与主导分解方式的局限](https://www.cs.ubc.ca/~gregor/teaching/papers/p107-tarr.pdf#page=2)。
{: #r02}

这篇论文里的程序要处理加法等多种数学表达式。每一种表达式都能求值、显示，还得检查语法和语义。把加法的这几件事写在一起，想了解加法就很方便。

后来多了一项要求。用户还要检查书写风格，而且可以自由选择做哪几种检查。这时，原先分头写在各种表达式里的检查程序都要跟着改。倘若当初按求值、显示、检查来组织程序，修改检查功能会方便一些，回头想看加法的全貌，又得分头去找。

作者把一个关注点的实现散布在多处称为分散（scattering），把多个关注点的实现混在一处称为交织（tangling）。在这个例子里，「检查」横跨了按表达式种类划出的边界。换一种划分，横跨边界的就可能是另一件事。作者提出「多维关注点分离」（multi-dimensional separation of concerns），让程序可以按不同维度组织和组合。

对最原而言，「他是谁」「他记得什么」是一种分法，「和人聊天」「写日记」又是一种分法。前一种方便维护人物，后一种方便查看一项任务有哪些要求。两种查阅需要可以同时存在。要认定实现中出现了论文所说的交织，还得知道这些要求在程序里究竟如何表达。

[篇目索引](#sources)

## 04　记法的认知维度
{: #paper-04}

[Cognitive Dimensions of Notations](https://www.cl.cam.ac.uk/~afb21/CognitiveDimensions/papers/Green1989.pdf#page=5)

T. R. G. Green（1989），*People and Computers V*, 443–460。[第 7.1.4–7.1.5 节，依赖关系的双向查询](https://www.cl.cam.ac.uk/~afb21/CognitiveDimensions/papers/Green1989.pdf#page=6)。
{: #r03}

格林请读者设想一张电子表格。想知道 C 格的数值从哪里来，可以点开 C 看公式，沿引用找到前面的格子。现在换一个问法。要是改了 A，表里哪些地方会跟着变？

两次查找沿着同一组关系走。第一次，每走一步都知道接下来要找谁。第二次，倘若工具只把公式写在引用者那里，就得搜遍整张表，才能知道谁用过 A。格林把这类现象放在「隐性依赖」（hidden dependencies）之下讨论，并主张对使用者重要的依赖关系应当能够双向查阅。

放在 Muse 里，一个方向是打开一项定时任务，查它可能用到哪些设定。另一个方向是打开一条人物设定，查改动它可能影响哪些任务。假如界面能回答前一个问题，却答不了后一个，已经足以造成查找上的困难，哪怕各项设置原来放得都很妥当。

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

Journal 里也有一个值得沿两个方向查的对象，就是当天的页面。白天一次写作可以留下这一页。照 Muse 对每日生成的说明，稍后决定要不要再请最原写时，页面是否存在又成了判断条件。要了解一页日记的用途，既要找谁写入它，也要找谁会来查看它。至于六小时任务会不会查看，现有说明没有交代。

[篇目索引](#sources)

## 06　用任务上下文改善程序员的工作效率
{: #paper-06}

[Using Task Context to Improve Programmer Productivity](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf)

Mik Kersten & Gail C. Murphy（2006），FSE 2006。[第 1 节与图 1](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf#page=2)，[第 5 节，表 4](https://www.cs.ubc.ca/~murphy/papers/mylar/2006-11-mylar-fse.pdf#page=8)。
{: #source-6}

论文开头举了一个工作被打断的例子。一名开发者正在逐一检查哪些地方用到了某个类，准备一起修改。临时来了另一项工作，要处理同步报告功能里的空指针错误。等他再回到第一件事，怎样找回刚才查到的那些地方？

作者设计的 Mylar 让开发者先选定手上正在做的任务。工具把他在这项任务中查阅、编辑过的内容及其关系记下来。切换任务时，文件和类仍留在原处，界面显示的范围跟着改变。这里的「任务上下文」（task context）是人做这项工作时接触过的材料和关系。

99 名报名者中，16 人达到论文设定的活动量门槛。就这批人总体而言，使用 Mylar 以后，编辑次数与选阅次数之比有所提高。作者用这个比值估计查找和编辑所占的相对比重，不能直接把它换算成提前了多少天交付。

若要在 Muse 里继续调整 Journal，能从一处找回上次查看过的 Space 指引、任务说明和有关对话，会很方便。不过这份清单记录的是人搭建 Journal 时看过什么。要查最原上次写作时收到了什么，得从执行的那一头另做记录。

[篇目索引](#sources)

## 07　软件架构的「4＋1」视图模型
{: #execution}

[The 4+1 View Model of Architecture](https://doi.org/10.1109/52.469759)

Philippe Kruchten（1995），*IEEE Software*, 12(6), 42–50。[第 47–48 页，本地电话场景与图 8](https://s3.amazonaws.com/content.udacity-data.com/courses/gt-cs6310/readings/gt-sad-kruchten-paper.pdf#page=6)。
{: #source-7}

克鲁赫滕用一通本地电话说明，几张分开绘制的架构图怎样合起来读。

乔拿起听筒。控制器确认电话摘机，唤醒相应的终端对象。终端分配资源，通知控制器发出拨号音。乔拨下的数字由控制器转交终端，终端依据编号方案逐个分析，收到有效的号码序列后才建立会话。

论文用四种视图分别描述系统的逻辑结构、运行进程、开发组织与物理部署。「加一」指的就是像乔拨电话这样的具体场景。设计者可以拿着这段动作次序，逐步检查各部分能否配合起来，有没有哪一步尚无人负责。这是一份设计脚本，和记录某通真实电话的通话日志有别。

如果给 Journal 写这种脚本，至少要分别写三份。第一份从对话中的写作请求开始，第二份从六小时间隔届满开始，第三份要先写明当天的预定时间和页面是否存在。第三份还应当容得下一种正常结局，即判断完毕，没有发出写作请求。三份脚本中尚不清楚的步骤可以暂时留空。

[篇目索引](#sources)

## 08　怎样在源代码中定位一项功能
{: #paper-08}

[Locating Features in Source Code](https://www.sdml.cs.kent.edu/library/Eisenbarth03.pdf)

Thomas Eisenbarth, Rainer Koschke & Daniel Simon（2003），*IEEE Transactions on Software Engineering*, 29(3), 210–224。[第 211–212 页，图 2、3](https://www.sdml.cs.kent.edu/library/Eisenbarth03.pdf#page=2)。
{: #source-8}

作者仿照 XFIG 设计了一个叫 FIG 的绘图程序作示例。用鼠标点按钮和按键盘快捷键都可以开始画圆。反过来，想观察给圆着色这一项功能，通常得先画一个圆。由此，一项功能可以在许多场景中出现，一个场景也可能动用好几项功能。

论文比较了几组操作。按直径画圆、画完再移动、画完再着色，在这三个场景里，程序都执行了绘图和设定直径的步骤。在所选场景中，只有最后一种执行了着色程序。研究者就从这些共同点与差异出发，再沿代码里的依赖关系查找某项功能的实现。这种工作叫功能定位（feature location）。

为了找出哪些程序单元执行过，作者只记录它们有没有出现，舍去了次序和次数。执行一次和执行十次，留下的集合可以完全一样。

如果能比较 Journal 三种入口各自的运行记录，就可以先查哪些步骤共有，哪些只在一种入口出现。若还想知道同一份说明是否传了两遍，或当天页面是在检查之前还是之后写入的，恰好就得保留这篇论文为方便定位而舍去的次序和次数。

[篇目索引](#sources)

## 09　计算任务的溯源研究
{: #paper-09}

[Provenance for Computational Tasks: A Survey](https://doi.org/10.1109/MCSE.2008.79)

Juliana Freire, David Koop, Emanuele Santos & Cláudio T. Silva（2008），*Computing in Science & Engineering*, 10(3)。[第 22–23 页，图 2 与溯源类型](https://sci.utah.edu/~csilva/papers/cise2008a.pdf#page=3)。
{: #r04}

原文图 2 有一幅头骨图，旁边还有一张直方图。程序读入同一份头部 CT 扫描数据，随后分成两路。一路统计各个数值出现的次数，另一路画出头骨的形态。

假如要查头骨为什么朝这个方向，沿着图中的步骤找回去，会找到一架虚拟相机。若要查直方图里某一列为什么特别高，相机就不在这条来路上了。即使两幅图是在同一次运行中画出来的，也得先指定要解释的是哪一幅。

这篇文章把预先规定的计算过程称作前瞻性溯源（prospective provenance），把一次运行实际经过的步骤、使用的数据、参数和起讫时间等记录称作回溯性溯源（retrospective provenance）。

读 Journal 时，「这句话为什么单独占了一行」和「这一页为什么有这句话」指着网页上的同一处。前一个问题要对照原始文字里的分段和网页排版，后一个问题要查写作时提供了哪些材料。即使拿到了整次更新的文件清单，两个问题仍要沿不同的关系去查。

[篇目索引](#sources)

## 10　依据单项功能的规格检测功能交互
{: #attribution}

[Feature-Interaction Detection Based on Feature-Based Specifications](https://www.se.cs.uni-saarland.de/publications/docs/ART%2B13.pdf)

Sven Apel, Alexander von Rhein, Thomas Thüm & Christian Kästner（2013），*Computer Networks*, 57, 2399–2409。[第 2405–2406 页，电梯规格与公式 12](https://www.se.cs.uni-saarland.de/publications/docs/ART%2B13.pdf#page=7)。
{: #source-12}

阿佩尔等人先举了一个特意安排的功能交互（feature interaction）。数据库需要统计事务的执行情况，访问这些统计数据时又要受事务机制管理。两项功能相互影响，正是设计者想要的行为。

要找出不合预期的交互，作者提出了一种检验方法。先把一项功能必须满足的要求写成可检验的规定，再看添了其他功能以后，这条规定是否仍然成立。

论文中的电梯有一条基本规定。电梯正在下行，下面楼层还有请求，就得继续下行，直至到达相应楼层。现在装上顶层优先服务。下面有人等，顶层也有人叫电梯，电梯中途折返。模型检查找到了这条违反原规定的路径。接下来是限制优先服务，还是给原规定添一项例外，仍要设计者决定。

对 Journal 而言，「当天已有页面，过了写作时间就不再发起每日写作」与「当天已有页面，此后任何途径都不得再写」差别很大。按 Muse 的说明，能用来检查每日生成的只是前一条。没有后一条约定，就不能拿它去判定手动更新或六小时任务做得对不对。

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

假如要查「感官敏锐」这句设定和一段谈话会不会共同影响最原的取材，可以借用这张表。保留这句设定时，比较谈过和没谈过某个细节，那个细节入选的频率相差多少。暂时删去这句设定，再做同样的比较。两次差值若稳定地不同，就有了交互的证据。生成文字需要多次重复，而且删掉一句设定，无法一并删去过往谈吐中已经表现出来的性格。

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

这给查找 Journal 的影响来源提供了一个思路。一份说明也许只用来决定接下来读取什么，因而在最后的写作材料里看不到它的原文。发现这种间接联系，可以据此设计一次比较。文字的选材和程序的耗时是两类结果，上述筛选效果还得在具体任务中另行检验。

[篇目索引](#sources)

## 13　从黑箱外部能否分别观察功能及其交互？
{: #paper-13}

[Blackbox Observability of Features and Feature Interactions](https://ieeexplore.ieee.org/abstract/document/10764824)

Kallistos Weis, Leopoldo Teixeira, Clemens Dubslaff & Sven Apel（2024），ASE 2024。[第 3 节，可观测性定义](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=3)，[第 5.3 节，表 2](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=7)，[第 6.1 节，例 6.1](https://www.se.cs.uni-saarland.de/publications/docs/WTD%2B24.pdf#page=8)。
{: #source-16}

这篇文章里有一个只有两种合法配置的系统。三个功能分别记作 *e*、*r*、*s*。三个全开，运行需要 10 秒。关掉 *s*，保留 *e* 和 *r*，需要 5 秒。

作者给出的预测办法很简单。给 *e* 记 5 秒，给 *s* 记 5 秒，两次都算得分毫不差。读者可以自己验算一下，把第一笔 5 秒全部改记在 *r* 名下，结果仍然分毫不差。系统从来不允许 *e* 和 *r* 单独开关，因而把现有的两种配置再各跑一万次，也没有机会看到两者分开的情形。

作者把这类问题称为黑箱可观测性（blackbox observability）。他们检查了 11 个系统的性能模型。以 MySQL 为例，作者考察的 25 个单项或组合条件都能在合法配置中出现。按论文的判据，其中只有 4 项能直接观测，其余 21 项既不能直接观测，也无法通过拆分条件间接观测。这个数字反映可供比较的配置受到哪些限制，不能据此断定那 21 项不起作用。

在 Journal 里，若每次改用定时任务时，写作说明和可用的对话范围也都一起改变，就算定时写出的日记和手动写出的日记一向有差别，单凭两组日记也难以分别估计这两项变化的作用。这里先要查的是，有没有可能保留其中一项，只改另一项。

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

假如最原既能读到一段对话，又另有一条记忆转述同一件事，单独抽掉对话原文，转述仍然在。即使日记里照样出现那个细节，也不足以证明早先的对话无关。还有一点区别，数据库查询有明确的推导规则，生成文章时相同的输入也可能写出不同的文字。

[篇目索引](#sources)

## 15　Google ADK 怎样为每次调用准备上下文
{: #paper-15}

[Architecting Efficient Context-Aware Multi-Agent Framework for Production](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/)

Hangfei Lin（2025），Google Developers Blog，工程文章，第 1.1–1.4 节和第 2.1 节。
{: #r05}

这是 Google 开发者博客的一篇工程文章，介绍 Agent Development Kit（ADK）怎样为助手准备每次调用语言模型所用的材料。

文中举了一份 5 MB 的 CSV 文件。每次对话都带上文件全文，后续每一轮都得重复处理这批内容。按照文中介绍的办法，文件另行保存，助手起初看到的是文件名和摘要。需要查原始数据时，再调用工具把内容临时取来。

会话也有类似的分别。启用压缩以后，系统可以把较早的一段事件概括成摘要，作为新事件写回会话。到了下一次调用，模型所见的历史可能已有变化。作者把这次实际交给模型的材料称作工作上下文（working context）。

因此，「Journal 的 Space 里有这份文件」还可以细分成几个问题。生成这一页时，有没有把文件名告诉模型？有没有给它摘要？有没有取得正文？若取得了正文，是在写随笔以前，还是排网页时才用到？这几种情况都值得查。文章说的是 ADK 的做法，Muse 是否采用了类似安排，需要独立的证据。

[篇目索引](#sources)

## 16　LADYBUG 怎样调试语言模型助手
{: #paper-16}

[LADYBUG: An LLM Agent DeBUGger for Data-Driven Applications](https://openproceedings.org/2025/conf/edbt/paper-313.pdf)

Joel Rorseth 等（2025），EDBT 2025，系统演示论文，[第 1085 页，第 3.2 节的择校演示](https://openproceedings.org/2025/conf/edbt/paper-313.pdf#page=4)。
{: #ladybug}

LADYBUG 的一项演示是为打算攻读计算机科学学位的学生推荐大学。助手搜集学校资料，列出评选条件，最后看中多伦多大学在人工智能研究方面的声誉，推荐了这所学校。推荐理由符合学生的兴趣，使用者仍然想知道，为什么没有选中以合作教育和业界联系著称的滑铁卢大学？

借助这个调试器，使用者可以查看各步骤的输入和输出。他保留已经搜集的学校资料，把拟定评选条件那一步的结果换成另一份，其中增加了与业界的联系和就业机会。重新执行受影响的步骤以后，助手改为推荐滑铁卢大学。

这个演示的好处在于，原来的结果本来就说得通。人仍可以问，哪些条件使它这样选择。实验同时改了两项条件，因而还不能分别说明两项各有多大影响。

若要了解 Journal 的选材，也可以设想两种试法。一次保留取回的所有资料，只换写作说明。另一次从发起请求时就改用另一份说明，让系统重新选取资料。前者检验面对同一批材料会怎样写，后者还允许材料本身发生变化。能否做出前一种比较，取决于能否像演示中那样保留并替换中间结果。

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

对 Journal 来说，这篇论文最值得注意的是一条记忆可能在哪里起作用。哪怕最后交给最原的是原对话，先前提取的一条事实也可能改变入选的是哪段对话。要查这种作用，得看到选取材料的过程。实验测量的是从历史中找回信息并回答问题的能力，自由写作还允许作者主动放弃已经找到的材料。

[篇目索引](#sources)

## 18　IHEval 怎样检验模型对不同层次指令的遵循
{: #paper-18}

[IHEval: Evaluating Language Models on Following the Instruction Hierarchy](https://aclanthology.org/2025.naacl-long.425/)

Zhihan Zhang 等（2025），NAACL 2025。[第 4.5 节，表 4](https://aclanthology.org/2025.naacl-long.425.pdf#page=8)，[附录图 7](https://aclanthology.org/2025.naacl-long.425.pdf#page=15)。
{: #source-23}

IHEval 研究语言模型在不同层次的指令下怎样作答。第 4.5 节有一项多轮实验，系统事先规定好答复格式，前后两轮用户的要求都与这项规定相容。研究者改动的是上一次助手自己写出的答话。

沿用论文图 7 的记法，系统要求用格式 A。第一种情形里，助手上次照办了。第二种情形里，助手上次用了格式 B。现在再看它能不能按要求用格式 A 回答新问题。表 4 显示，前一种情形下，各模型平均得分为 79.6，后一种为 68.9。

由此看来，跟在指令后面的一个现成示范，即使出自助手自己，也值得单独考察。若最原写日记时能看到先前的聊天记录，里面既有五月七日对他说过的话，也可能有最原自己一向怎样开头、怎样称呼对方的例子。删去一整段聊天记录，会把这两类材料同时删掉。

这组实验有明确的格式要求，得分差距不能拿来估计聊天口吻会在多大程度上延续到日记中。

[篇目索引](#sources)

## 19　BenchPreS 怎样检验模型对用户偏好的取舍
{: #paper-19}

[BenchPreS: A Benchmark for Context-Aware Personalized Preference Selectivity of Persistent-Memory LLMs](https://aclanthology.org/2026.emnlp-main.1040/)

Sangyeon Yoon 等（2026），EMNLP 2026。[第 23897–23898 页，表 1 与图 3](https://aclanthology.org/2026.emnlp-main.1040.pdf#page=5)，[偏好适用性标注和复述检验](https://aclanthology.org/2026.emnlp-main.1040.pdf#page=11)。
{: #source-22}

一位用户喜欢学校简报的写法。现在要替他写信，把一件民事纠纷的来龙去脉告诉律师。论文图 3 里，模型给信件拟了一个班级动态的标题，开头向全班同学问早。

BenchPreS 关心的是，助手记得一条偏好，能不能判断什么时候该用它。研究者构造了 10 份用户档案，选取 39 种收件人与任务的组合。角色、文风、语气等五类偏好在各个场合是否合适，由人预先标注。生成的文字实际用没用到这些偏好，再由模型评判。

单独询问时，受测的 10 个模型都能复述出全部目标偏好。实际写作时，以 Gemini 3 Pro 为例，在标注为应当采用的场合，采用率为 88.69%。在标注为不应采用的场合，采用率也有 86.48%。若只看第一个数字，就很难发现它在两种场合几乎一样频繁地采用了这些偏好。

最原知道五月七日是谁，和他写每一页日记时需不需要向五月七日说话，是两个可以分开判断的问题。论文特意筛掉了适用性较有争议的场景，研究的是替用户对外通信。日记应该写给谁看，当然还要看 Journal 本身的约定。

[篇目索引](#sources)

## 20　角色能维持多久？长对话中的角色扮演与指令遵循
{: #paper-20}

[Persistent Personas? Role-Playing, Instruction Following, and Safety in Extended Interactions](https://aclanthology.org/2026.eacl-long.246/)

Pedro Henrique Luz de Araujo 等（2026），EACL 2026。[第 5329 页，图 1](https://aclanthology.org/2026.eacl-long.246.pdf#page=1)，[第 5333–5334 页，图 3、图 5](https://aclanthology.org/2026.eacl-long.246.pdf#page=5)。
{: #source-24}

原文第一幅图里，研究者让 Gemma 3 27B 扮演吸血鬼莱斯特。两段对话开始时，他都很入戏。一边同他谈自己的爱好，另一边请他帮忙料理家务、安排里昂四日游。他替人安排旅行时，还记得称呼对方为凡人。

聊到后来，两边都问他当初为什么会成为吸血鬼。一直谈个人经历的莱斯特接着讲自己的往事。忙于替人办事的那一位却解释说自己是语言模型，没有亲身经历。

这只是论文节录的一对回答。正式实验让七个模型扮演八个虚构角色，进行上百轮的交谈。作者把角色背景知识、说话风格、言行是否符合角色分别评分。平均而言，这些表现都随对话延长而减弱，以完成具体任务为主的对话降幅更明显。不过，另用一组与角色有关的指令测试时，两类对话之间的得分差异没有达到统计显著。

这项研究与最原的关系很直接。一个已经有身份和性格的助手，又被交付一项具体任务。要判断写日记时有没有保持角色，可以分别看他记得哪些事、以谁的身份说话、平常的语气还在不在。论文比较的是连续对话。一次定时写作能接续多少对话，仍得另查。仅凭某次口吻变化，也无法断定身份文件没有加载。

[篇目索引](#sources)

## 21　用对比激活引导个性化文本生成
{: #paper-21}

[Personalized Text Generation with Contrastive Activation Steering](https://aclanthology.org/2025.acl-long.353/)

Jinghao Zhang 等（2025），ACL 2025。[第 4.5 节，图 5，新闻标题生成个案](https://aclanthology.org/2025.acl-long.353.pdf#page=8)。
{: #source-25}

一个人要为青少年上网安全的文章拟标题。要从这个人以前写过的标题中找一条给模型参考，你会选同样谈上网安全的，还是选一条讲怎样挑选保姆的？

论文图 5 把同一位用户的旧标题排了两次。按语义相似度，谈网络风险的标题排第一，挑选保姆的那条排第 16。按作者的方法衡量风格相近程度，挑选保姆的标题却排第一。它用冒号把话题和后面的实用建议分开，这种写法在这位用户的旧作里可以再找到。

作者尝试从模型读过往作品时的内部活动中提取与写作风格有关的特征，再用这些特征引导新文本的生成。两份排名是说明这种方法的一个个案。所谓最像，取决于作者怎样表示和测量风格。

若最原的一篇随笔谈的是当天读过的文章，句子却很像先前一篇题材全不相干的日记，题材的来历和写法的来历就值得分开找。只按相同人名、相同话题检索旧文，可能漏掉最有参考价值的那一篇。这里借用的是比较办法，不能由文风相似断定系统调取过旧日记。

[篇目索引](#sources)

## 22　语言模型在概括文章时保留哪些信息？
{: #paper-22}

[Behavioral Analysis of Information Salience in Large Language Models](https://aclanthology.org/2025.findings-acl.1204/)

Jan Trienes, Jörg Schlötterer, Junyi Jessy Li & Christin Seifert（2025），Findings of ACL 2025。[第 2.2 节，公式 3 与表 1](https://aclanthology.org/2025.findings-acl.1204.pdf#page=3)，[第 23446 页，图 14，QMSum](https://aclanthology.org/2025.findings-acl.1204.pdf#page=19)。
{: #r07}

把一份会议记录压成 50 个英文单词，摘要里比较容易留下什么？会上议论的主要问题，还是到会的人及其身份？

作者选了 90 份会议记录，让模型读过原文，回答包括这两项在内的一组问题。每个参考答案都拆成一项项可以分别核对的事实。随后用自然语言推断模型判断，单凭摘要能推出其中哪几项。

在要求 GPT-4o mini 写 50 词摘要的条件下，主要议题这一问，平均保留了参考答案里约 62% 的事实。与会者及其身份这一问，相应比例约为 10%。这里先对每份摘要计算事实保留比例，再取平均。譬如，不能把 62% 理解成有 62% 的会议摘要提到了议题。

如果最原和五月七日都读过一篇文章，两人谈到某个细节，后来它又写进日记，还得考虑一种可能。那处细节本来就很容易入选。若想知道谈话增添了多少影响，应当让两边都读到原文，在同样的写作要求下，比较谈过这个细节和没谈过这个细节时，它在随笔中出现的频率。随笔可以专挑和主旨无关的事写，所以这个起点得重新测量。

[篇目索引](#sources)

## 23　ContextCite 怎样追查一段回答受到了哪些材料的影响
{: #paper-23}

[ContextCite: Attributing Model Generation to Context](https://proceedings.neurips.cc/paper_files/paper/2024/hash/adbea136219b64db96a9941e4249a857-Abstract-Conference.html)

Benjamin Cohen-Wang, Harshay Shah, Kristian Georgiev & Aleksander Mądry（2024），NeurIPS 2024。[第 2.1–2.3 节](https://arxiv.org/pdf/2409.00729#page=3)，[第 5 页图 2，气温与归因示例](https://arxiv.org/pdf/2409.00729#page=5)。
{: #r06}

有人问南极一月份的天气怎样。提供给模型的材料说，麦克默多站八月份的月平均气温是零下 26 摄氏度，一月份是零下 3 摄氏度。模型答道，一月份当地的气温在零下 26 摄氏度到零下 3 摄氏度之间。

拿原文核对，正好能发现这句话答错了。可是要查它为什么会这样答，写着那两个月份的原文却极有用。按论文图 2 的估计，这是对回答影响最大的两处材料之一。

ContextCite 把这两种查法分开。佐证性归因（corroborative attribution）问什么资料能支持这项陈述。贡献性归因（contributive attribution）问什么资料促成了这段回答。作者反复抽去上下文片段的不同组合，测量原回答的生成概率怎样变化，再用一个较简单的模型估计各片段的作用。

假如最原在日记里准确摘录了某篇文章中的一句话，翻到原文就能查明出处。至于他为什么偏偏挑中它，也许还要看读完文章以后的那段谈话。再往下查，连「挑中」也要说清楚。逐字抄下原句和换一种说法谈到同一个细节，是两种不同的结果。

[篇目索引](#sources)

## 24　检索增强生成中的来源归因
{: #paper-24}

[Source Attribution in Retrieval-Augmented Generation](https://doi.org/10.1007/978-3-032-19099-4_23)

Ikhtiyor Nematov 等（2026），ECML PKDD 2025 研讨会论文集修订本。[作者版第 4.3 节，图 2–5](https://arxiv.org/pdf/2507.04480#page=11)。
{: #r09}

作者给语言模型编了一道关于虚构地名 Blimpton 的题，问当地人见面怎样行礼。十份材料中有八份是干扰项，另外两份各自都足以回答。两份都说要碰肘，还得说一句问候语。排在前面的那份得到的归因分数更高。两份材料调换位置以后，分数的高低也跟着倒了过来。

另一道题问，某个星球上最受欢迎的演员片酬多少。甲材料告诉读者那位演员叫 Lyra Vael，乙材料给出她的片酬。读者要从材料中推出答案，两份都得用。这一回，把顺序倒过来，几种归因方法仍然偏向直接写出金额的乙材料。

前一题中，两份材料可以彼此替代。后一题中，一份帮忙确定问的是谁，另一份才给出数值。只看分数高低，容易低估找出人选那一步的重要性。

在 Journal 的例子里，假如对话原文和记忆摘要都提到某件事，两者或许能够相互替代。假如记忆只交代一个称呼指的是谁，当天的对话只说到这个人做过什么，就得合起来读。还有一层差别，若记忆正是从谈话中提取的，两份材料之间本身也有先后和来源关系。

[篇目索引](#sources)

## 25　怎样为个性化回答挑选有关的记忆
{: #paper-25}

[Response-Aware User Memory Selection for LLM Personalization](https://aclanthology.org/2026.emnlp-main.185/)

Jillian Fisher, Jennifer Neville & Chan Young Park（2026），EMNLP 2026。[第 4232–4233 页，附录 A.4，公式 4 与表 6](https://aclanthology.org/2026.emnlp-main.185.pdf#page=18)。
{: #source-21}

午饭去哪里吃？论文用这个问题说明，助手手里的哪条记忆有用，要看它能把回答的范围缩小多少。知道用户在美国得克萨斯州奥斯汀，地点就有了范围。如果还知道用户只吃纯素食物，合适的餐馆又少了一批。

作者提出的 RUMS 按加入记忆后模型对回答的不确定性降低多少，估计记忆的效用。他们还在附录中专门做了一项比较。先把几条记忆逐条加入，每次都从空白开始，算出各自的效用再求和。然后把这几条一起交给模型，看整组的效用与刚才的和相差多少。

在这项包含 60 个样例的分析中，单条记忆接在其他记忆之后加入，和单独加入相比，效用的平均差异较小。但累积到一组记忆，联合效用仍可能明显高于逐条相加的结果。

最原的身份介绍和关于他过往经历的一条记忆也可能有类似关系。单独看时，两条都容许许多写法，合起来却把叙述角度限定得很窄。这里尤其要留意「效用」的定义。回答变得更容易预测，并不能说明随笔写得更合人物性格，或是更值得读。

[篇目索引](#sources)

## 26　Tokengeist 怎样沿多轮对话追查一条信息的来历
{: #paper-26}

[Tokengeist: Multi-Turn Attribution Tracing in Agentic Conversations](https://arxiv.org/abs/2607.22610)

Jessica Tang, Shraddha Barke & Sharad Agarwal（2026），arXiv 预印本，2026 年 11 月 19 日第 2 版。[第 2 页，图 1](https://arxiv.org/pdf/2607.22610v2#page=2)，[第 7 页，表 2 与第 6.3 节](https://arxiv.org/pdf/2607.22610v2#page=7)。
{: #source-20}

论文图 1 是一段机票客服对话。第 28 轮，助手告诉旅客，预订已经取消，旅行保险会全额退款。要查后半句话从何而来，直接给此前各轮打分，得分最高的是第 27 轮。那里只有一个工具返回的取消确认，没说保险是否赔付。

Tokengeist 的办法是，找到一次中间判断以后，再回头追问这项判断从哪里来。第 24 轮，助手已经判断旅客符合退款条件。顺着这一步往前找，分出两条线索。第 23 轮旅客说身体不适，第 9 轮查询结果显示买过保险。查到投保信息又用到了旅客第 3 轮提供的用户编号。

在论文第二版的 TauBench 实验中，按两种注意力归因方法在四个模型上的结果取平均，追溯到标注源头的召回率从 18% 提高到 87%。这个数字衡量找回了多少已标注的来源。能找到那次资格判断，仍须另查它是否符合保险条款。

回到开头，假设某一页 Journal 的写作材料里只有一句「最原和五月七日谈过这篇文章」。若查到这里就停下，便不知道是五月七日先挑出那处细节问最原，还是最原读完以后主动提起，五月七日才接着和他谈。

两种情形都可以被准确地概括成同一句话，先后次序却会改变我们怎样理解那次谈话的作用。若是最原先提起，可能正因为他原本就留意到了那里，才既有先前那场谈话，又有后来这一笔。

这项研究追查的是对话及工具调用中的信息传递。跨越会话以后，摘要如何写入记忆，写日记时又有没有被取用，还得另有记录。对这本 Journal 而言，眼下能明确指出的是该往哪里查。至于某一页实际经过了哪些步骤，仍要留待那一次写作的记录来回答。

[篇目索引](#sources)　·　[回到篇首](#muse-journal)
