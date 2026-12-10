# 舆时 · 中国历史地球仪

[打开中国历史地球仪](https://gnailegoac.github.io/huaxia-atlas/)

在可旋转的地球上逐年查看中国自远古至明末的历史疆域与地名。地图取所选年份的年末状态，止于公元 1644 年，包含清入北京、南明立于南京后的政权格局。切换年份时保留视角，可以在同一位置读出政权归属和地名的变化。

[查看 1421 年明朝迁都](https://gnailegoac.github.io/huaxia-atlas/?year=1421) · [查看 1644 年的政权分布](https://gnailegoac.github.io/huaxia-atlas/?year=1644)

## 怎样读图

- 左箭头后退一年，右箭头前进一年。点选年份后，滚轮向下到下一年，向上到上一年，也可按左右方向键。公元前 1 年与公元 1 年直接相接。点「选择年份」或在年份上按回车，可以输入 `前260` 等年份直接跳转。
- 年份拨盘中央显示当前年份，手机上可上下拨动。选好年份后，复制浏览器地址即可分享这一年。「选择年份」收录了可以在地图上对照的疆域与都城变革，点选即可跳转。该年的「制图说明」列有史料出处。
- 点选地图上的国名、疆域内部或「本年疆域」中的轮廓，可以查看当年有据可查的都城、君主及地名。逐年拨动时，资料与选区同步更新。各项出处在「资料依据」中。
- 例如从公元 262 年切到 263 年可看蜀汉灭亡前后的控制区。代表性政权范围按各图源的有效期取用，资料没有记录边线变化的年份可以相同。归属有争议或缺少当年疆界的地点保留说明或留白，史前遗址使用现代考古名称和约略年代。
- 拖动地球旋转，滚轮或双指缩放。点击球面上的古地名可查看对应今址，也可以在「查找地名」输入古名或今名定位。
- 选择「黄河中游」，沿渭河看关中平原，再向南看秦岭。点选地表可读取该处的近似海拔和周边约 11 公里见方的高差。「历史疆域」「当时地名」「主要河流」「地貌名称」可分别开关。

疆域线表示历史重建的概略范围，各图幅的依据可在「制图说明」中查阅。地形、河道与湖岸采用现代自然地理资料，黄河下游等河段的历史位置与图中所示可能不同。

公元前 1600 年至公元 1644 年共有 3244 个可选年份，其中 3178 年至少有一处政权疆域可画。新增的公元 421 至 1644 年连续覆盖 1224 年，疆域采用 148 个有起止年份的分期，拨盘下方标出所用区间。可以对照 1126 与 1127 年的宋金形势、1420 与 1421 年的明朝都城，也可点选 1644 年的北京、南京、长安府（今西安）和西京（今成都），查看四个政权各自的都城。

## 本地预览

安装 Node.js 后，在仓库目录运行 `npm start`，打开终端显示的本地地址（默认 `http://127.0.0.1:8776`）。

## 资料与授权

- 历代都城、行在和地名分别按有据可查的年份收录。明代府城另据《明史·地理志》核对，地图以城址标注府名，点开可查看今址与出处。例如今宁波在 1381 年由明州府改名宁波府。[《明史》卷四十四](https://www.hanyuguoxue.com/book/mingshi/44)
- 主要疆域取自 Seshat Global History Databank 的 Cliopatria 数据集，经过筛选、边界简化与名称汉化，使用 CC BY 4.0 许可。[Cliopatria 数据集](https://github.com/Seshat-Global-History-Databank/cliopatria) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 战国、秦汉、两晋及南北朝至明末的分期疆域使用 DeanChensj《江山时序》的政权几何。上游基于 aourednik/historical-basemaps 并参考历史文献重绘，本项目提取政权层，按年份和政权名校核，派生数据沿用 GPL-3.0。[江山时序及各图层许可](https://github.com/DeanChensj/jiangshan-map) · [historical-basemaps](https://github.com/aourednik/historical-basemaps) · [随附许可全文](dist/assets/licenses/Jiangshan-GPL-3.0.txt)
- 汉末及三国交替的局部控制区据 MC Production《兵国志》整理，涉及分区合并、海岸裁切及年末归属校核，派生数据使用 CC BY-SA 4.0。图中仅覆盖有依据的分区。原书及维基文库转录出处见上游开放资料。[专题地图](https://swordandstate.com/zh-hans/three-kingdoms/history-atlas/) · [原始数据与出处](https://swordandstate.com/history-open/atlas.json) · [授权说明](https://swordandstate.com/history-open/LICENSE.txt)
- 公元前 260 年的七国疆域据 Philg88 的战国形势图配准、矢量化与简化，改编图层沿用 CC BY-SA 3.0 许可。[Philg88 原图](https://commons.wikimedia.org/wiki/File:EN-WarringStatesAll260BCE.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- 高程数据来自 NOAA NCEI 的 ETOPO 2022。中国及周边的地表读数取最近的 5 角分采样点，四舍五入到十米。周边高差为采样点附近最高与最低地形之差。[ETOPO 2022 全球地形模型](https://doi.org/10.25921/fd45-gt74)
- 地形设色、阴影、河流与湖岸采用 Natural Earth 的公有领域数据。[分层设色与阴影](https://www.naturalearthdata.com/downloads/10m-raster-data/10m-cross-blend-hypso/) · [河流](https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/) · [使用条款](https://www.naturalearthdata.com/about/terms-of-use/)
