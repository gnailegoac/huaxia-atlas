# 舆时 · 中国历史地球仪

[打开中国历史地球仪](https://gnailegoac.github.io/huaxia-atlas/)

在可旋转的地球上，查看中国自约 170 万年前至公元 420 年东晋末的 26 幅历史地图。切换年代时，视角保持在原处，便于观察同一片山河上的疆域与地名变化。

## 怎样读图

- 打开「选择年代」，选取图幅或直接输入年份，例如 `前260`。输入的年份没有独立图幅时，界面会注明同一时期最接近的参考图幅。史前点位采用现代考古遗址名。
- 拖动地球旋转，滚轮或双指缩放。点击球面上的古地名可查看对应今址，也可以在「查找地名」输入古名或今名定位。
- 选择「黄河中游」，沿渭河看关中平原，再向南看秦岭。点选地表可读取该处的近似海拔和周边约 11 公里见方的高差。「历史疆域」「当时地名」「主要河流」「地貌名称」可分别开关。

疆域线表示历史重建的概略范围，各图幅的依据可在「制图说明」中查阅。地形、河道与湖岸采用现代自然地理资料，黄河下游等河段的历史位置与图中所示可能不同。

## 本地预览

安装 Node.js 后，在仓库目录运行 `npm start`，打开终端显示的本地地址（默认 `http://127.0.0.1:8776`）。

## 资料与授权

- 主要疆域取自 Seshat Global History Databank 的 Cliopatria 数据集，经过筛选、边界简化与名称汉化，使用 CC BY 4.0 许可。[Cliopatria 数据集](https://github.com/Seshat-Global-History-Databank/cliopatria) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 公元前 260 年的七国疆域据 Philg88 的战国形势图配准、矢量化与简化，改编图层沿用 CC BY-SA 3.0 许可。[Philg88 原图](https://commons.wikimedia.org/wiki/File:EN-WarringStatesAll260BCE.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- 高程数据来自 NOAA NCEI 的 ETOPO 2022。中国及周边的地表读数取最近的 5 角分采样点，四舍五入到十米。周边高差为采样点附近最高与最低地形之差。[ETOPO 2022 全球地形模型](https://doi.org/10.25921/fd45-gt74)
- 地形设色、阴影、河流与湖岸采用 Natural Earth 的公有领域数据。[分层设色与阴影](https://www.naturalearthdata.com/downloads/10m-raster-data/10m-cross-blend-hypso/) · [河流](https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/) · [使用条款](https://www.naturalearthdata.com/about/terms-of-use/)
