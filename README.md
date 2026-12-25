<div align="center">

# Cat Icons

**校园猫谱 · 微信小程序图标设计 Skill**

[![CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](LICENSE)

<a href="cat-icons/assets/references/guess.svg"><img src="cat-icons/assets/references/guess.svg" alt="猜猜我是谁，橘猫照片和问号" width="16%"></a>
<a href="cat-icons/assets/references/match3.svg"><img src="cat-icons/assets/references/match3.svg" alt="猫咪消消乐，三只排成一行的橘猫" width="16%"></a>
<a href="cat-icons/assets/references/memory.svg"><img src="cat-icons/assets/references/memory.svg" alt="记忆翻牌，露出猫脸和爪印的两张卡牌" width="16%"></a>
<a href="cat-icons/assets/references/merge.svg"><img src="cat-icons/assets/references/merge.svg" alt="合成咪，两只小猫合成一只大猫" width="16%"></a>
<a href="cat-icons/assets/references/puzzle.svg"><img src="cat-icons/assets/references/puzzle.svg" alt="猫咪拼图，最后一块拼片还没放回猫耳" width="16%"></a>

[全部图标](#全部图标) · [安装](#安装) · [用法](#用法) · [素材下载](#素材下载)

</div>

这套图标基于 [中大猫谱（笃行猫谱）](https://github.com/sysucats/zhongdamaopu) 的页面与功能设计。感谢原项目团队和社区贡献者。

同样是三只猫，排成一行是「猫咪消消乐」，两小一大就成了「合成咪」。图标缩到卡片上，猫咪的数量、大小和位置就能讲清玩法。

这里有 5 款可以直接使用的 SVG 图标。你也可以让 AI 助手沿用这套画风，为新游戏或个人页入口设计图标，换上自己学校的猫和主题色。

## 安装

把下面这句话发给 Codex。

> 请从 https://github.com/xuannfx/cat-icons 安装仓库内的 `cat-icons` 技能。

也可以下载仓库，将包含 [SKILL.md](cat-icons/SKILL.md) 的整个 `cat-icons/` 子目录复制到 `~/.agents/skills/`。在新会话中用 `$cat-icons` 调用。若技能没有出现，重启 Codex 后再试。详见 [Codex 技能安装说明](https://developers.openai.com/codex/skills/)。

只想用现成图标，可以直接[下载 SVG](#素材下载)，无需安装技能。

## 用法

**为新游戏设计图标**

> 使用 $cat-icons，给猫乐园的「猫咪连连看」画一个图标。玩法是用最多转两次弯的线连接两张相同的猫咪照片。给我看两种构图，和记忆翻牌、合成咪放在一起比较。

**为个人页增加入口**

> 使用 $cat-icons，给「我的收藏」设计一个入口图标。让我们学校的三花猫探出头来，露出一只搭在书签上的爪子。看看缩到 40 像素时还能不能认出书签。

**换上自己学校的猫**

> 使用 $cat-icons，把「猜猜我是谁」照片里的橘猫换成附件中的奶牛猫，保留它鼻尖上的黑点。照片角度、问号和其他配色都不变。

**修改局部细节**

> 把拼图上两个凹槽做成真正的透明镂空。保留原来的轮廓，给我看浅色和深色背景下的效果。

## 创作流程

1. 看页面和玩法，选出最能代表功能的动作或物件。需要多稿时，尝试不同的轮廓、视角和构图。
2. 参考同组图标的深棕描边、圆角和色块，直接绘制透明背景的 **可编辑 SVG**。
3. 把新图标放回同组图标之间，按入口的实际尺寸比较大小和重心，检查猫耳、五官、细线和缺口。
4. 交付 SVG 源稿和 PNG 预览图。需要接入小程序时，再按项目里的资源路径替换。

## 全部图标

上排是放大图，下两排是同一组图标在浅色、深色背景上的 48 像素预览。点击图片查看原尺寸。

[![猫乐园五款图标的放大图及深浅背景预览](cat-icons/assets/preview.png)](cat-icons/assets/preview.png)

## 素材下载

每个文件都可以单独使用，也可以[查看全部 SVG](cat-icons/assets/references)。在 GitHub 文件页点击 **Download raw file** 即可保存源稿。

| 图标 | 画面 | 可编辑 SVG |
| --- | --- | --- |
| 猜猜我是谁 | 猫咪照片与问号 | [guess.svg](cat-icons/assets/references/guess.svg) |
| 猫咪消消乐 | 棋盘上三只相同的猫排成一行 | [match3.svg](cat-icons/assets/references/match3.svg) |
| 记忆翻牌 | 一张猫脸牌，一张爪印牌 | [memory.svg](cat-icons/assets/references/memory.svg) |
| 合成咪 | 两只小猫合成一只大猫 | [merge.svg](cat-icons/assets/references/merge.svg) |
| 猫咪拼图 | 猫耳拼片和镂空缺口 | [puzzle.svg](cat-icons/assets/references/puzzle.svg) |

## 本地预览

预览脚本使用 Node.js 和 [sharp](https://sharp.pixelplumbing.com/)。在仓库根目录运行下面的命令。如果当前环境已经提供 sharp，可以跳过第一行。

```sh
npm install --no-save --package-lock=false sharp
node cat-icons/scripts/preview.cjs --size 48 preview.png cat-icons/assets/references/*.svg
```

把 `--size` 改成入口的显示宽度，也可以在命令末尾追加自己的 SVG 路径。脚本会把它们并排放进 `preview.png`。如果出现触边提示，放大检查描边是否被裁掉。

## 目录

```text
cat-icons/                安装时复制这个目录
├── SKILL.md              构图方法、画风规范与交付检查
├── agents/openai.yaml    显示名称与调用提示
├── assets/
│   ├── preview.png       图标总览与深浅背景预览
│   └── references/       5 份可编辑 SVG
└── scripts/preview.cjs   生成对比图、检查触边与透明度
```

## 许可

本仓库采用 [CC BY-NC 4.0](LICENSE)。转载或改编时请署名、附上[许可链接](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)，并注明所做的修改。商业授权请通过 [Issue](https://github.com/xuannfx/cat-icons/issues) 联系。
