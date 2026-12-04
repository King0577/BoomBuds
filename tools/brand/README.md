# Boom Buds 美术素材改版

[English](README.en.md)

这些图片来自 1997 年原版游戏的 `C:\Games\BOMBERMAN\DATA\RES\*.PCX`。输出将游戏名替换为 **Boom Buds**，保留原图的 640×480 尺寸和 256 色调色板，采用 8 位索引色 PNG。脚本只修改下表所列区域的像素索引，原始 PCX 文件仍可用作输入。

每张图对应一个制作脚本。运行以下命令重新生成素材。

```text
py -I <script> <source.pcx> <out.png>
py -I title_brand.py   C:\Games\BOMBERMAN\DATA\RES\TITLE.PCX    TITLE.png
py -I glue1_brand.py   C:\Games\BOMBERMAN\DATA\RES\GLUE1.PCX    GLUE1.png
py -I glue2_brand.py   C:\Games\BOMBERMAN\DATA\RES\GLUE2.PCX    GLUE2.png
py -I results_brand.py C:\Games\BOMBERMAN\DATA\RES\RESULTS.PCX  RESULTS.png
py -I field10_brand.py C:\Games\BOMBERMAN\DATA\RES\FIELD10.PCX  FIELD10.png
py -I mainmenu_brand.py C:\Games\BOMBERMAN\DATA\RES\MAINMENU.PCX MAINMENU.png
```

需要 Python 3.10、Pillow、NumPy 和 SciPy。`GLUE2` 还需要 scikit-image。Windows 字体 `SHOWG.TTF` 用于 `TITLE` 中的 S，`COOPBL.TTF` 用于 `GLUE2` 中的 S，`ARLRDBD.TTF` 用于 `FIELD10`。脚本使用固定的随机种子。

## 输出

| 文件 | 原图 | 修改内容 |
| --- | --- | --- |
| `TITLE.png` | `TITLE.PCX` | 将「ATOMIC BOMBERMAN」替换为两行立体字 **BOOM / BUDS**。第一行沿用原图中与 B、M 相连的炸弹作为两个 O。第二行保留原来被天线遮住一部分的 B，用同样的比例、颜色、抖动纹理和描边绘制 U、D、S。重新布置橙色光晕和旧字下方的星空，将 TM 移到新标志旁边。 |
| `GLUE2.png` | `GLUE2.PCX` | 把砖墙上的「ATOMIC / BOMBER / MAN」改成 **BOOM / BUDS**，沿用半透明黄色填充和带抖动纹理的蓝色描边。复用 B、O、M 的原字形，由 O 和 B 分别构造 U 和 D，并按同样的笔画粗细绘制 S。用原图的砖块重建旧字下方的墙面，使接缝沿灰缝分布。 |
| `GLUE1.png` | `GLUE1.PCX` | 把每个图块的「A.B.」改为 **B.B.**。移除 A 后用图块内部的纹理修补底图，再复制同一图块中的 B，保留原字距和透明度。 |
| `RESULTS.png` | `RESULTS.PCX` | 把波浪形标题「BOMBERMAN RESULTS」改成 **BOOM BUDS RESULTS**。复用原图字形，用 B 的左半和 O 的右半构造 D，修补旧字背后的星云和星空。 |
| `FIELD10.png` | `FIELD10.PCX` | 把井盖上的「Atomic / BomberMan」改成浮雕字 **Boom / Buds**。凹槽中的浅色文字带有阴影描边，旧字下方的格栅和槽壁用井盖本身的图案修复。 |
| `MAINMENU.png` | `MAINMENU.PCX` | 使用原菜单中的字形，将「About Bomberman」和「Exit Bomberman」改为「About Boom Buds」和「Exit Boom Buds」。 |

## 素材编号

- 砖墙对应 `GLUE2.PCX`，带「A.B.」字样的图块对应 `GLUE1.PCX`。`GLUE3.PCX` 是炸弹图案。
- 其余 `DATA\RES\*.PCX` 素材没有游戏名。`GLUE4` 的「BOMBFLAKES」是虚构的麦片品牌，`IPLOGO`、`HSLOGO`、`QALOGO` 是发行商或质量保证团队的标志。

