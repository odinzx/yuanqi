# 缘起经济学 · 第 124 页

[![123 页讲义折成双环书，一条朱色书签引向读者自己的第 124 页。](docs/cover.jpg)](https://odinzx.github.io/yuanqi/)

**[翻开交互书](https://odinzx.github.io/yuanqi/)**　[两部互动短片](https://odinzx.github.io/yuanqi/cinema.html)　[装帧手记](https://odinzx.github.io/yuanqi/design.html)　[随书物件](https://odinzx.github.io/yuanqi/cinema.html#objects)

讲义写到第 123 页。如果读者带来一个反例，这本书会怎样变化？

这次交互书实验取材于檀林老师在北大汇丰创新加速营讲授的《智启未来 · 心驭 AI》。书里保留 123 张讲义原页。双环书的形状来自第 120 页。翻动书页，就能回到当时的图和文字。读者也可以在两页之间夹入自己的观察，让它改变下一次对读所走的路。

## 从一通电话开始

1. [接起 508 房的电话](https://odinzx.github.io/yuanqi/#leaf/call)。客人取消了叫醒服务，清晨五点，铃还是响了。第二天没有投诉，能据此判定问题修好了吗？
2. 换一个条件，撤掉前台的人工核对，比较两个版本的响铃记录。再去[第五间](https://odinzx.github.io/yuanqi/#leaf/fifth)，看看已经通过的测试漏了什么。
3. [写自己的第 124 页](https://odinzx.github.io/yuanqi/#leaf/write)。把工作中真实发生的一件事与两张原页连起来。与同伴交换续页原图，比较彼此依据的证据。

另一个入口是[两封来信](https://odinzx.github.io/yuanqi/#leaf/duet)。同一套做法，为什么一封信说多花了 144 分钟，另一封却说省了 6 分钟？可以[改变复用次数和单条成本](https://odinzx.github.io/yuanqi/#leaf/map)，自己找出结论转向的地方。

## 共读和留存

- [共读工作纸](https://odinzx.github.io/yuanqi/files/worksheet.pdf)适合小组讨论。[换班](https://odinzx.github.io/yuanqi/files/handover.pdf)供两人剪下纸签，在纸上完成一次交接。
- 想断网阅读，可以把[空白离线读本](https://odinzx.github.io/yuanqi/files/book.html)另存为 HTML，约 31 MB。影片、排印和纸本另在放映厅取用。
- 阅读无需登录。手记、批注和续页保存在当前浏览器。网页载入课件和媒体时会向静态站点请求文件，阅读器不上传作答，也没有分析脚本。清除网站数据可能丢失记录。
- 「我的手记」里可以另存私人副本。网页会取回空白读本，在本地写入进度。私人副本和续页 PNG 均为明文，分享前请检查内容。请勿将含个人记录的文件提交到公开仓库。

## 取材与创作

原课由檀林老师主讲。课件及其中的文字、图像归各自权利人。本作为独立创作的 **Demo v1.0**，尚未经过原作者审订。八章编排、两页之间的导读、旅店、订单、信件和模拟数据均为本次实验设计。模型结果只反映给定条件。页码可用于回查原意。

**Made by Karma 郑**　·　Powered by GPT-6.3 Astra

## 维护

`docs/` 是 GitHub Pages 的发布目录，`source/` 内含读本、放映厅、字样台和测试源文件。使用 Node.js 24，以下命令从仓库根目录执行。

```sh
cd source
npm ci --no-audit --no-fund
npm ci --prefix design --ignore-scripts --no-audit --no-fund
npm test
npm run site
npm run check
npm run site:serve
```

预览地址为 [本机预览](http://127.0.0.1:4147/yuanqi/)。网页构建结果写在 `source/tmp/site/`，随书印刷品、影片和模型会复用 `docs/files/` 中的发行版本。核对 `SHA256SUMS` 后再发布。安装 Playwright 配套浏览器后，在 `source/` 内运行 `npm run site:check` 可检查翻页、影片、排印、离线副本回读和不同屏幕尺寸的排版。

[模型与证据](source/docs/模型与证据.md)　[共读方法](source/docs/共读.md)　[制作与复核](source/docs/制作与复核.md)　[源码说明](source/README.md)　[字体与依赖许可](source/LICENSES.txt)　[手记许可](source/design/LICENSES.txt)
