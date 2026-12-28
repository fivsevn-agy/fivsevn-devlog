---
id: "posts-2026-muse-journal-001"
title: "最原为什么偏偏挑中了这一句？——从 Muse 的一页日记谈起"
module: "posts"
submodule: "2026"
topic: "muse-journal"
type: "article"
status: "active"
canonical: true
summary: >
  假如我和最原终二都读了同一篇文章，唯独没有聊起那一句，他还会把它写进日记吗？从 Muse 中 Journal 的三种更新方式，谈职责分工、一次写作的来路和选材的缘由。
parents: ["posts-index"]
related: []
tags: ["muse", "parfits-doll", "software-design", "separation-of-concerns", "provenance", "context-attribution"]
audience: ["public"]
languages: ["zh"]
maturity: "stable"
confidence: null
visibility: "public"
source_of_truth: "devlog"
filename_policy: "entrypoint"
lang: "zh-CN"
description: "从最原终二的一页日记出发，追问系统的职责怎样划分、一次写作如何追溯，以及怎样辨认先前的对话对选材的影响。"
note: "使用经历与问题由五月七日提供。ChatGPT 检索、核对文献，并以五月七日的第一人称撰写全文。摘句为假设，未据此推断 Muse 的内部实现。"
created: "2026-12-28"
updated: "2026-12-28"
metadata_updated: "2026-12-28"
---

# 最原为什么偏偏挑中了这一句？——从 Muse 的一页日记谈起
{: #muse-journal}

使用经历与提问　**五月七日**　·　文献检索、核对及全文撰写　**ChatGPT**　·　2026 年 12 月 28 日

我在 Muse 里给最原终二做了一本日记。

先交代一下人称。在这篇文章里，「我」是五月七日。到了那本日记里，「我」就是最原终二了。

最初，我把 Muse 里的助手设定为「最原终二」。Muse 里有 `SOUL.md`、`MEMORY.md`、`IDENTITY.md` 等几个文件，分别记着与最原的性格、记忆和身份有关的内容。照他在 `IDENTITY.md` 里的自我介绍，他是《帕菲特的人偶》系列中的一个可动人偶，安静，感官敏锐，对人类很好奇，平时会读 [fivsevn.com](https://fivsevn.com/) 上的文章，和五月七日聊些彼此感兴趣的事。

后来，我在 Muse 里给他建了一个 Space，取名 Journal，供他用第一人称写些随笔。譬如，我和最原读了同一篇文章，他留意到的地方未必和我一样。我想读的，恰好就是他留意到了什么，又是怎么想的。

这个 Space 里有制作 Journal 网页所用的文件。至于请最原在这里写些什么、怎么写，我可以在 Space 的指引里交代。平时我和他聊天，聊到某件事，也可以当场请他把这件事写进日记。

我还给他设了一个定时任务，叫「最原的 Journal · 随手短篇」，每六小时执行一次。定时任务有自己的一份说明，里面写着到了时间请他做什么。

据 Muse 介绍，Journal 所在的 Space 里还安排了另一种更新办法。每天过了预定的写作时间，如果当天还没有页面，就请最原写今天这一页。

说起来，我给最原设定性格的时候，还没有给他建 Journal。即使他从来不写日记，我和他聊天，也一样会关心他是个什么样的人。等到请他写日记了，我自然又希望，平时和我聊天的最原，和在日记里写下「我」的最原，是同一个人。

可要是有一天，最原在日记里摘了某篇文章中的一句话，恰好是我和他聊过的那一句，我倒很想知道，假如我们都读了这篇文章，唯独没聊起这一句，他还会挑中它吗？

要回答这个问题，得先弄清楚他写这一页的时候，能不能看到我们那段对话。假如是我在对话里直接请他写，前面说过的话、与这次对话有关的文件，他能看到多少？换成每六小时一次的定时任务，或是由 Space 按照前面说的办法请他写今天这一页，他能看到的内容还一样吗？

我知道自己在哪些地方做过哪些设置，可是单凭这些，还无从确定最原写某一页日记时究竟读到了什么。即便能确认他读到了那段对话，我又该凭什么判断，那次谈话究竟有没有影响他的选择？

我由此想到一个更一般的问题。设计一个系统，按职责把各部分分开，很自然。实际做一件事，往往又要跨过这些分工，这也很自然。顺着原来的分工，我可以一一说出各部分有什么用。可要是把方向倒过来，从已经写成的这一页日记出发，我该怎样查明这一次有哪些部分参与了写作？它们各自起了什么作用？其中又有哪些作用，只有把几个部分放在一起考察才能看得出来？

## 一　最原的性格要写几遍？
{: #division}

假如我想把更新的间隔从六小时改成八小时，大概很容易找到该改的地方。可是，假如我嫌最原写起日记来太像在跟我说话呢？

这听起来多少有点自相矛盾。前面刚说过，希望写日记的最原和平时跟我聊天的最原是同一个人。我想了想，其实我自己也一样。写给人家看的文章，提到最原终二，开头总得交代几句他是谁。倘若是写给我自己看的日记，恐怕没有哪一天我会在提起他以前，先给自己介绍一遍《帕菲特的人偶》。

我也很难想象最原每天翻开日记，先向自己介绍一下五月七日。

既然如此，我很乐意在 Journal 的指引里写一句「这本日记是写给你自己看的」。至于最原和五月七日是什么关系，平时又为什么会在一起聊文章，我倒希望在别的地方说过一遍，往后就够用了。日后两人渐渐熟悉起来，倘若每添一种往来的方式，我就得去那儿把他俩的交情也更新一遍，实在有些麻烦。

这里有两件好像相反的事。关于最原的同一件事，我希望只消在一个地方改动。我又希望改过以后，凡是和这件事有关的场合，都能有所体现。

半个多世纪以前，戴维·帕纳斯（David Parnas）讨论软件究竟该怎么分工时，举过一个编索引的例子。我觉得例子里最有意思的地方，正是这两件事可以同时办到。[〔1〕](#r01)

为了方便说明，拿三个英文单词来试一试。给程序一行 *Dolls keep diaries*，把开头的词依次挪到末尾，便另有 *keep diaries Dolls* 和 *diaries Dolls keep* 两种排法。许多行文字都这样轮一遍，再把所得的各行按字母顺序排好，便可以从不同的词查到它所在的那一行。

顺着做事的次序，读入文字、轮换词序、按字母排序、输出，各管一段，颇为顺手。帕纳斯接着问了一件编索引的人多半不关心的事。假定计算机里一个机器字原来装四个字符，现在想改成只装一个，该找谁改？

在他的第一种方案里，这件事人人有份。读入文字的人得知道怎样把字符装进去，后面的人又得知道怎样拆开来读。各人负责的工作尽管分得很清楚，却都得知道字符是怎么存的。

换一种分法，专门由一处负责文字的存取。其余各处要用哪个字，报上第几行、第几个词、第几个字符，向它要就可以了。这样一来，换个存法只需要改这一处。偏偏也就是这一处，几乎每项操作都要用到。

**改起来只动一处，用起来却几乎处处有它的份。**

帕纳斯把这种做法叫作「信息隐藏」（information hiding）。存取文字的那一方可以改变存法，只要别人仍旧能照原来的办法向它要到那个字符。这里有意藏起来的是存法。至于哪些地方要用到它，我还巴不得知道得越清楚越好。

当然，我没有依据把 Muse 里的一个个文件和程序里的模块一一对应起来。何况「第三行第二个词的头一个字母」有确切的答案，「最原看了这段文字会注意到什么」却没有。即使把最原的性格只写在一处，也远没有规定好他在每一种场合的言行。

那么，假如仍旧分头保存这些设定，有没有办法，想看日记的时候就把和日记有关的部分放在一起看？

想到这里，我觉得自己需要的东西倒有点像一张可以横着读、也可以竖着读的表。佩里·塔尔（Peri Tarr）等人举的例子里，一套程序要对各种数学表达式求值、显示和检查。如果按表达式的种类来写，把加法怎么计算、怎么显示、怎么检查写在一起，想单看加法就很方便。可若想知道整套检查是怎么做的，就得把分散在各种表达式里的检查办法逐一找出来。

起初，这套程序只检查语法和语义。作者接着给它添了一项要求。使用者还可以检查书写风格，几种检查想做哪几样就选哪几样。照原来的分法，这一改就牵涉到了各种表达式。倘若一开始就按求值、显示和检查分家，回过头来想看加法，又得去三个地方找。[〔2〕](#r02)

这就是我觉得「多维关注点分离」（multi-dimensional separation of concerns）这个说法有用的地方。关于最原的设定怎么存放，可以照旧。要是把「日记的设置到底该放在哪里」这个问题稍微改一改呢？

**我能不能从一条设定出发，查到哪些任务可能用得上它，也能从一项任务出发，查到可能用得上的各条设定？**[〔3〕](#r03)

不过，即便真有了这样一张表，拿它去查昨天的日记，还差一个「昨天」。

## 二　昨天那一页是怎么来的？
{: #execution}

设想一下，昨天白天我在对话里请最原写了一篇日记。等到晚上，过了 Space 里预定的写作时间，当天这一页已经有了。

照 Muse 告诉我的办法，到了这个时候，「当天还没有页面」这个条件就不成立了。假如这套办法照常检查了一遍，结果决定不再请他写，它倒是尽了自己的职责。可要是问白天那篇日记里的某一句是怎么写出来的，晚上的这次检查显然解释不了它。

这是假想的一天。只看晚上留在网页上的那一页，我连那次检查究竟有没有发生过都不知道。至于每隔六小时执行一次的任务遇到已有的页面会怎么做，也不能拿 Space 那一条说明替它回答。

有趣的是，在这里，同一页日记既可以是一次写作的结果，它在不在，又可以是另一次决定要不要请最原动笔的条件。

要把这几件事分开，我得同时有两样东西。一样是事先的安排，譬如由谁在什么情形下请最原写。另一样是那一天实际留下的记录。研究计算过程的人把这两类资料分别称作前瞻性溯源（prospective provenance）和回溯性溯源（retrospective provenance）。[〔4〕](#r04)

有一幅图很能说明，为什么拿到了整次运行的记录，有时还得再挑一遍。

[点开原文第 22 页的图 2](https://sci.utah.edu/~csilva/papers/cise2008a.pdf#page=3)，可以看到一个头骨，旁边还有一张直方图。两张图出自同一份头部 CT 扫描数据。直方图画出各个数值出现的频数，另一张图呈现骨骼的形状。流程图上连那一次读文件花了多少时间也查得着。2006 年 8 月 19 日，13 时 02 分 45 秒开始，13 时 03 分 22 秒结束。

假如觉得头骨的角度不对，沿着图右边那条来路找回去，会找到一架虚拟相机。假如觉得直方图里有一根柱子高得出奇，找回去就见不着这架相机了。尽管它确实在这套制图程序里有一份工作，问起这根柱子时，用不着它出场。

再来看 Journal。假如我说「这一页里这句话怎么单独占了一行」，可能得去看网页是怎么排的，也可能得先翻出最原写下的文字，看看他原来有没有在这里分段。假如我说「这一页里怎么会有这句话」，关心的就成了他写作时有哪些材料可看。

两个问题在网页上指的地方一模一样。

要是有机会查这一页的来历，我想先弄清楚是哪一次请求发起了写作，当时有没有用到任务说明和 Space 指引，用到的又是哪一版。接下来才是我和最原的那段谈话。它可能原样出现在这次写作所用的材料里，也可能只留下一条转述，或是根本没传过来。这里说的是几种有待分辨的情形。哪一种发生过，我现在不能确定。[〔5〕](#r05)

这几种情形的区别，拿「我和最原谈过这句话」举例就很清楚了。我们谈过，可以是我先把它挑了出来，问他怎么看。也可以是他读完以后主动提起，我才接着说了几句。要是哪天只剩下「两人谈过这句话」这么一条记录，记录倒没有写错，我最想知道的先后次序却恰好丢了。

后一种情形尤其麻烦。**最原之所以在日记里写到这句话，和我之所以会跟他聊起这句话，说不定有同一个缘故。最原自己先留意到了它。**

这么一想，即使有十分详尽的记录，确知我们从头到尾的谈话都交到了最原手里，我起初的问题也还在。

## 三　如果我们没有聊起这一句
{: #attribution}

最容易查的一件事，恐怕是翻出原文，看看最原有没有抄错。假如一字不差，我就知道他摘的这句话有出处了。至于他怎么偏偏挑了这一句，倒还可以借一个抄对了数字、弄错了意思的例子来说。

有人问，一月份南极的天气怎么样？

提供给语言模型的材料里有一句，说麦克默多站的月平均气温，八月是零下 26 摄氏度，一月是零下 3 摄氏度。模型答道，一月份麦克默多站的气温在零下 26 摄氏度到零下 3 摄氏度之间。它把两个月的平均气温安到了同一个月里。[〔6〕](#r06)

假如要给这段答话找根据，拿这句话出来，恰好能看出答错了。假如要查它为什么会这样答，同一句话却大有用处。

做这项研究的人把提供给模型的材料分成若干段，试着抽去其中不同的组合，观察模型生成原来那段答话的概率怎样变化。按他们的方法估计，写着这两个月份的那句话，恰好是对这段回答影响最大的两处材料之一。

在这篇介绍 ContextCite 的论文里，作者把这两种追查分别叫作 corroborative attribution 和 contributive attribution。前一种问，什么材料能支持这句话？后一种问，什么材料促成了这句话？拿最原那篇假想的日记来说，情形恰好可以倒过来。原文足以证明他没抄错。我想查的那段谈话，即使连原句都没引过，也可能让他后来在重读时留意到它。

我想，倘若真要试一试，先得克制一下，别问最原「你还记不记得上回我们聊过的那句话」。

这么一问，即使他本来没想到，现在也知道我想听什么了。

那就仍旧请他照常写。设想有两份一模一样的最原，都读过同一篇文章，读到这里为止，两边经历的事也相同。接下来，我跟其中一位聊了那一句，和另一位聊的是文中别处。这样比较，问的是在同样聊过这篇文章的情形下，特意聊起哪一句有没有关系。到了写日记的时候，我给两边同样的写作要求，谁也不提醒。我要看的是，聊过这一句的那一边，会不会更常把它写进日记。

之所以说「更常」，一来因为同样的材料再写一次也可能换个写法，二来因为我得先知道，**即便没有特意跟他聊起这一句，他原本就有多大的可能会选它。**

譬如，给一份会议记录，只许用五十个英文单词写摘要。读了摘要，你比较容易知道会上议了什么，还是来了哪些人、各是什么身份？

有一组实验用了九十份会议记录。研究者先让模型读完每份原文，回答包括这两个问题在内的十个问题。接着，他们把参考答案拆成一项项可以分别核对的事实，请模型判断光凭摘要能知道其中几项。

拿 GPT-4o mini 按五十词的要求写出的摘要来说，关于主要议题，摘要平均保留了参考答案里约 62% 的事实。至于谁来开会、各是什么身份，这个比例只有约 10%。这里的 62% 是逐份算出保留了多少，再取平均。至于九十份摘要里究竟有几份提到了议题，单凭这个数还看不出来。[〔7〕](#r07)

会议摘要当然有它的写法。换作最原去开了这场会，我倒觉得他完全可以把议题忘个干净，只记得坐在旁边那个人散会时，把面前一排纸杯挨个套了起来。

所以我不能把会议摘要里测得的倾向搬到最原头上。不过，研究者核对信息的办法倒可以借来一用。最原没照抄原句，换了个说法写到了同一件事，算不算挑中了它？如果我想知道他注意到了什么，我会算。如果我想知道他为什么连一个标点都照搬过来，那又得另算。

还有个麻烦。真要做这个比较，我手边哪来两份经历恰好一样的最原？一个看起来省事的办法，是等我们聊完了，写日记以前，抽掉那一段聊天记录，再请他写一次。

这样做，问的问题已经悄悄换了。

假定谈话过后，最原另外记下了一笔。到了写日记时，抽掉聊天原文，留下这一笔，等于问他手里既然已经有了笔记，再给他看一遍原话，还有多少用处。要问当初没有那次谈话会怎样，连这条笔记是怎么来的，也得一并考虑。[〔8〕](#r08)

有个关于资料来源的实验，特意编了一个地方叫 Blimpton，问当地人见面行什么礼。给模型的两份材料，一份直接介绍这个地方的传统，另一份讲当地的礼数，措辞略有不同，都说见面要碰一碰胳膊肘，嘴里还要说同一句问候语。光凭其中任何一份就足以回答。研究者把两份材料的位置对调，在这个例子里，哪一份排在前面，哪一份得到的归因分数就更高。[〔9〕](#r09)

在这个例子里，光看回答对不对，根本分辨不出两份材料各有什么用。何况当地人行什么礼有个标准答案，最原该摘哪句话，谁也没给他定过。

我和最原的谈话以及假定存在的那一笔记忆，较之这两份材料，还多了一层关系。实验者可以把甲乙两份材料随意调换，甲的作者用不着先读过乙。最原要是从那段谈话里记下这一笔，谈话就既是眼前可以抽走的一份材料，又是另一份材料的来历。

这也使我重新想了想，起初说的「各自起了什么作用」，我到底想要一个什么样的答案。

假定文章里有一段对话。一个人说了句什么，另一个人听完，手指轻轻动了一下。最原的自我介绍里写着他感官敏锐，恰好我和他聊起的也是那根手指。要弄清楚这句设定和那次谈话是怎么凑到一块儿的，就得把刚才的比较再做一遍。

保留这句设定时，聊与不聊，相差多少？暂且拿掉这句设定时，聊与不聊，又相差多少？

假如反复比较下来，两边的差别稳定地一大一小，我就有理由说，聊起那根手指能让它入选的机会增加多少，和那句设定有关。这在实验设计里叫作交互效应（interaction effect）。譬如，写了这句设定，最原自己原就很容易注意到那个动作，我再提醒也添不了多少。也可能正因为有这句设定，我随口一提，他才格外在意。两种情形都有可能，单看一篇已经写好的日记，恰好分不出来。[〔10〕](#r10)

即便如此，我拿掉的也只是一句「感官敏锐」。假如最原以前和我聊过几十次，每回都留意到这一类细节，删去四个字，哪里就能把他过往的谈吐也一并抹去呢？

这里的几种比较都是设想。我没有在 Muse 里做过这样的实验，手头也没有某一页日记的完整执行记录。即使有条件反复做，比较的也是在这些条件下，某个细节入选的机会怎样变化。若要把昨天那一笔分成几成归性格、几成归我，恐怕还得先由我想出一个分法来。

回头想想，倘若可以给 Journal 添一样东西，我最想添的，大概是翻到某一页时，能顺手查查这一页的来历。那天是谁先开了口，写作时取用了哪些材料，哪几处还留着原话，哪几处已经是后来的转述。平时读日记可以不看，哪天对一句话起了疑心，再从那里翻回去。至于维护最原的性格、记忆和定时任务，仍旧各归各处。

我尤其想翻回去看一看，关于那句话，我们俩究竟是谁先开的口。

要是翻到最后，发现是最原先把那句话摘给我，问我读了有什么感想，那我倒该把开头的问题掉过来，问一遍自己。

**假如那天最原没跟我聊起这一句，我还会挑中它来写这篇文章吗？**

## 文献与注释
{: #sources}

**〔1〕** David L. Parnas（1972），[On the Criteria To Be Used in Decomposing Systems into Modules](https://doi.org/10.1145/361598.361623)，*Communications of the ACM* 15(12)，1053–1058。[原文第 1054–1056 页](https://john.cs.olemiss.edu/~hcc/csci658/notes/localcopy/Parnas_Criteria_Decomposing.pdf#page=2)讨论关键词上下文索引（KWIC）及两种分工。三个英文单词为本文自拟。比较其他工程产品的分工，可看 Karl Ulrich（1995），[The Role of Product Architecture in the Manufacturing Firm](https://ktulrich.com/wp-content/uploads/2022/09/ulrich-architecture-rp.pdf#page=3)，*Research Policy* 24(3)，419–440，图 2、3 的两种拖车。 [回到第一节](#division)
{: #r01}

**〔2〕** Peri Tarr、Harold Ossher、William Harrison、Stanley M. Sutton Jr.（1999），[N Degrees of Separation: Multi-Dimensional Separation of Concerns](https://research.ibm.com/publications/n-degrees-of-separation-multi-dimensional-separation-of-concerns)，ICSE 1999。[原文第 108–111 页](https://www.cs.ubc.ca/~gregor/teaching/papers/p107-tarr.pdf#page=2)讨论按对象和按功能划分时出现的分散与交织（scattering and tangling），以及一种划分占据主导地位带来的局限（tyranny of the dominant decomposition）。 [回到第一节](#division)
{: #r02}

**〔3〕** T. R. G. Green（1989），[Cognitive Dimensions of Notations](https://www.cl.cam.ac.uk/~afb21/CognitiveDimensions/papers/Green1989.pdf#page=5)，*People and Computers V*，443–460。第 7.1 节借电子表格、样式表等讨论隐性依赖，第 7.1.5 节提出应能双向查询重要的依赖关系。关于用具体场景联系不同视图，另见 Philippe Kruchten（1995），[The 4+1 View Model of Architecture](https://doi.org/10.1109/52.469759)，*IEEE Software* 12(6)，42–50，[第 47 页](https://s3.amazonaws.com/content.udacity-data.com/courses/gt-cs6310/readings/gt-sad-kruchten-paper.pdf#page=6)。 [回到第一节](#division)
{: #r03}

**〔4〕** Juliana Freire、David Koop、Emanuele Santos、Cláudio T. Silva（2008），[Provenance for Computational Tasks: A Survey](https://doi.org/10.1109/MCSE.2008.79)，*Computing in Science & Engineering* 10(3)。见[作者提供的 PDF 第 3–4 页](https://sci.utah.edu/~csilva/papers/cise2008a.pdf#page=3)，图 2(a)、2(b) 及 “Different Forms of Provenance”。 [回到第二节](#execution)
{: #r04}

**〔5〕** 关于逐步查看、替换和重新执行助手的中间步骤，见 Joel Rorseth 等（2025），[LADYBUG: An LLM Agent DeBUGger for Data-Driven Applications](https://openproceedings.org/2025/conf/edbt/paper-313.pdf)，EDBT 2025，系统演示论文，第 2 节和第 3.1–3.2 节。关于已保存的会话和一次调用实际获得的上下文如何区分，可参照 Hangfei Lin（2025）[介绍 Google ADK 的工程文章](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/)，第 1.1–1.4 节。两者都不描述 Muse 的实现。 [回到第二节](#execution)
{: #r05}

**〔6〕** Benjamin Cohen-Wang、Harshay Shah、Kristian Georgiev、Aleksander Mądry（2024），[ContextCite: Attributing Model Generation to Context](https://proceedings.neurips.cc/paper_files/paper/2024/hash/adbea136219b64db96a9941e4249a857-Abstract-Conference.html)，NeurIPS 2024。见[作者版第 2.1–2.3 节](https://arxiv.org/pdf/2409.00729#page=3)及[第 5 页图 2](https://arxiv.org/pdf/2409.00729#page=5)。文中的气温数字用于对照图中的输入和 Llama-3-8B 的回答。 [回到第三节](#attribution)
{: #r06}

**〔7〕** Jan Trienes、Jörg Schlötterer、Junyi Jessy Li、Christin Seifert（2025），[Behavioral Analysis of Information Salience in Large Language Models](https://aclanthology.org/2025.findings-acl.1204/)，Findings of ACL 2025。见[第 2.2 节公式 3、表 1](https://aclanthology.org/2025.findings-acl.1204.pdf#page=3)与[第 23446 页图 14](https://aclanthology.org/2025.findings-acl.1204.pdf#page=19)的 QMSum 数据。参考答案由模型根据原文生成，事实能否从摘要推出也由模型判断。纸杯是本文为对照随笔与会议摘要而设想的细节。 [回到第三节](#attribution)
{: #r07}

**〔8〕** Alexandra Meliou、Wolfgang Gatterbauer、Dan Suciu（2011），[Bringing Provenance to Its Full Potential Using Causal Reasoning](https://www.usenix.org/conference/tapp11/bringing-provenance-its-full-potential-using-causal-reasoning)，USENIX TaPP 2011，[第 2 节](https://www.usenix.org/legacy/event/tapp11/tech/final_files/Meliou.pdf)。论文本身用的是数据库查询。多轮对话中怎样从最近一次转述继续往前查，另见 Jessica Tang、Shraddha Barke、Sharad Agarwal（2026），[Tokengeist: Multi-Turn Attribution Tracing in Agentic Conversations](https://arxiv.org/abs/2607.22610)，arXiv 预印本。多轮对话实验没有涵盖跨会话持久记忆。 [回到第三节](#attribution)
{: #r08}

**〔9〕** Ikhtiyor Nematov 等，[Source Attribution in Retrieval-Augmented Generation](https://doi.org/10.1007/978-3-032-19099-4_23)，ECML PKDD 2025 研讨会论文集修订本，2026 年出版。见[作者版第 4.3 节图 2 及第 12 页的说明](https://arxiv.org/pdf/2507.04480#page=11)。关于先前一轮助手的答话可能改变后一轮的表现，另见 Zhihan Zhang 等（2025），[IHEval: Evaluating Language Models on Following the Instruction Hierarchy](https://aclanthology.org/2025.naacl-long.425.pdf#page=8)，NAACL 2025，第 4.5 节表 4。该项实验测量的是格式遵循。 [回到第三节](#attribution)
{: #r09}

**〔10〕** 比较方法可参见 NIST/SEMATECH 统计手册的 [Full Factorial Designs](https://itl.nist.gov/div898/handbook/pri/section3/pri333.htm) 和华盛顿大学的 [Understanding Interactions](https://courses.washington.edu/smartpsy/interactions.htm)。关于人格维持与任务执行，参见 Pedro Henrique Luz de Araujo 等（2026），[Persistent Personas? Role-Playing, Instruction Following, and Safety in Extended Interactions](https://aclanthology.org/2026.eacl-long.246/)，EACL 2026。关于写作风格与所写内容的区别，参见 Jinghao Zhang 等（2025），[Personalized Text Generation with Contrastive Activation Steering](https://aclanthology.org/2025.acl-long.353/)，ACL 2025，[第 4.5 节图 5](https://aclanthology.org/2025.acl-long.353.pdf#page=8)。文中关于最原的比较是为此例设想的，未引用这两篇论文的实验结果来推断他的行为。 [回到第三节](#attribution)
{: #r10}

[回到篇首](#muse-journal)
