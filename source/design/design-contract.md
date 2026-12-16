# 第 124 页的设计约定

目标表面是一份可带走的单文件交互书。第一位读者是刚读完讲义、明天要做一个决定的人。第二位读者可能只拿到同事传来的一页。

## 依据与取舍
| 依据 | 可信度 | Keep | Change | Do not copy |
| --- | --- | --- | --- | --- |
| 用户交付的讲义 P.12、20、40、50、64、74、91、98、105、115、120 | provided | 关系、回流、人的验收权、两个回路 | 把总览图变成可验证的一次动作 | 课件中的阈值和示意指数不可当成通用经验 |
| 上版离线读本 | observed | 纸色、交叉丝线、八章门径、原页旁证 | 让续页在书内改变实际路径 | 不再让书在读完时结束 |
| 鲸渡 | observed | 一件可以靠近的物体，一句邀请，克制的小落款 | 从夜航到窗下阅读 | 不取角色、月亮、私有素材或署名 |
| 合一空间站 | observed | 字标逐字量墨、双语光学校准、模型真实部件承担导航、动作有落点 | 书页与页码一一对应 | 不取双 S 连字、空间站与背景字雨 |
| [Dear Data](https://www.dear-data.com/theproject) | observed | 数据以实体信件往返，图例让另一位读者能解读 | 纸面和可读回的数据同在一个文件，先预览再收录 | 不搬运图案或私人资料 |
| [Explorable Explanations](https://worrydream.com/ExplorableExplanations/) | observed | 读者调整前提，论述要跟着改变 | 留下事前判断和结果之间的距离 | 不引进额外的演示外壳 |
| [中文排版需求](https://www.w3.org/TR/clreq/) | observed | 中西混排、标点与行首行尾处理 | 针对小屏单独打样 | 不把规则清单当作自动完成的视觉质量 |
| 读者愿意把失败带回书里 | inferred | 容许犹疑与反例 | 局部试写，随时可撤回 | 不声称已做用户验证 |

## 新增物件的参照

- 摘机动作和拨号盘的尺度参考 [Science Museum Group 的电话藏品](https://collection.sciencemuseumgroup.org.uk/objects/co32788)。机壳、旋盘、轴套、编织线和开关按本作镜头重新建模。
- 木箱、桥和张弦的关系参考 [单弦测音器](https://collection.sciencemuseumgroup.org.uk/objects/co1482/sonometer-before-1752)。把方程映成音高是本作的教学选择。
- 旅店前台的历史物件参照 [Boston University 的房架研究](https://www.bu.edu/bhr/files/2017/06/A-Fragment-of-the-Past-The-System-of-Hotel-Front-Office-Racks_Szende-Reddy.pdf#page=9) 和 [Detroit Historical Society 的房牌藏品](https://www.detroithistorical.org/learn/online-research/collection/object/key-12)。十二块双面转牌、灯的含义与借来的 513 室为这次演算专门设计。史料没有被当作软件功能的证据，资产里也没有使用馆藏照片。
- [HarfBuzz.js](https://github.com/harfbuzz/harfbuzzjs) 在浏览器内排字，[Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) 给出有许可的可变轮廓。手工调整每一对相邻字可见的留白，保留参数供下一位编辑核查。

## 立场
一本书先讲条件如何相遇，再给出会使主张失效的条件，最后让读者用自己的经历改变下一次阅读。所有视觉变化都能指出是哪个条件变了。读者有权取下自己加的那页。

## 不确定性
不同显卡、文件浏览器、中文后备字体和触屏手势会改变读感。保留静止成品与普通按钮。导出的文件可能被聊天软件重新编码，保留原文件才能读回。试验中的主张仍须在现实中检验。

## 验收
- [x] 把画面缩成小图，仍可认出标题、物件和发力方向。
- [x] 看 100% 和 200% 字面、朱线和纸边，不以容器边缘代替肉眼校正。
- [x] 无需音效、动画或图形加速也能完成一次阅读和一页往返。
- [x] 测实桌面浏览器、窄窗、触摸仿真、键盘及低动态偏好。
- [x] 续页的出处、撤出、所影响的路径和分享内容可核对。
- [x] 阅读空白版、私人副本、单页收录这三种入口，不串读者的资料。

以上是制作与桌面浏览器自检。触摸使用浏览器仿真，纸本用 PDF 几何复核，立体书用 USD 工具复核。尚未进行实体印刷验收、手机实测、现场共读或外部读者调研。
