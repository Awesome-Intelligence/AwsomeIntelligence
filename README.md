# AI不够酷 (Awesome Intelligence)

![E-ink Style](https://img.shields.io/badge/Design-E--ink-20211e?style=flat)
![Static Site](https://img.shields.io/badge/Type-Static_Site-3b82f6?style=flat)
![Responsive](https://img.shields.io/badge/Responsive-Full_Stack-10b981?style=flat)

首个专注于智能体的研究与研发公司，致力于推动 AI 智能体技术的发展与创新。

## 🌟 特性

- **电子纸风格设计**: 暖纸阅读面搭配墨色页头/页脚，浅色文字与细规则构成克制的纸面体验，零圆角
- **响应式布局**: 适配桌面、平板、手机等设备，窄屏按阅读顺序重排
- **高性能**: 移除毛玻璃、阴影与入场动画，以纯 CSS 绘制规则线与局部点阵
- **可访问性**: 明显的键盘焦点、至少 44px 的触控目标、`prefers-reduced-motion` 降级与语义化结构
- **语义化 HTML**: 清晰的结构，良好的 SEO 基础

## 🚀 快速开始

### 克隆仓库
```bash
git clone https://gitcode.com/zackal/AwesomeIntelligence.git
cd AwesomeIntelligence
```

### 本地预览
直接在浏览器中打开 `index.html` 文件即可预览网站。

### 自定义
- **修改内容**: 编辑 `index.html` 中的文本内容
- **调整样式**: 修改 `css/style.css` 和 `css/responsive.css`
- **添加功能**: 在 `js/` 目录中添加新的JavaScript文件

## 📁 项目结构

```
AwesomeIntelligence/
├── index.html              # 主页面
├── README.md               # 项目说明
├── .gitignore              # Git忽略文件
├── css/
│   ├── style.css          # 主样式文件
│   └── responsive.css     # 响应式样式
└── js/
    ├── main.js            # 主要交互功能
    └── navigation.js      # 导航菜单功能
```

## 🎨 设计规范

主页采用 StyleKit「电子纸」（e-ink）风格规范。

### 色彩系统

| 名称 | 色值 | 用途 |
|---|---|---|
| Ink 墨色 | `#20211e` | 页头/页脚底色、正文、标题、主要操作、焦点轮廓 |
| Warm Paper 暖纸白 | `#f5f3ea` | 页面底色、页头/页脚文字与图标 |
| Graphite 石墨 | `#555750` | 次级正文、元数据、深色区块细边框 |
| Rule Gray 规则灰 | `#bab9b0` | 卡片边框、分隔线、深色区块次级文字 |
| Reading Surface 阅读面 | `#e6e4da` | 分组列表、表格行、选中阅读卡片 |

### 深色区块

页头与页脚采用「墨色深底 + 暖纸浅元素」：`#20211e` 作为背景，`#f5f3ea` 用于品牌、导航和页脚标题，`#bab9b0` 用于次级文字，`#555750` 用于细边框与悬停填充；主体内容仍保持暖纸阅读面。深色区块内的键盘焦点轮廓同步改为暖纸白。

### 字体与排版

- **无衬线**: `Public Sans` / `Inter` / 系统无衬线字体栈，中文回退到苹方、微软雅黑
- **等宽**: `ui-monospace` / Consolas，用于编号、日期、数值、单位与短状态
- **字号层级**: 36 / 28 / 20 / 16 / 13 / 12 px；正文行高 1.55，标题 1.3
- **规则**: 正文保持纯色与高对比度，点阵只用于局部装饰

### 形状与间距

- **圆角**: 统一为 0
- **间距**: 4px 基准；页面最大宽度 1120px；区块间距 40px；卡片内边距 20px
- **层级**: 不使用阴影、毛玻璃或发光；仅用 1px 规则线、2px 墨色轮廓与局部点阵表达层级

### 交互与状态

- 主要操作使用墨色实心块（Ink Action），悬停转为阅读灰
- 状态同时使用文字与实心/空心几何标记，不依赖颜色
- 所有可交互控件至少 44px 高，键盘焦点为 2px 墨色轮廓并留 2px 间隔
- 支持 `prefers-reduced-motion`，关闭平滑滚动与过渡动画

> 参考：<https://www.stylekit.top/api/design/e-ink/design.md?locale=zh>

## 📱 响应式断点

- **桌面端**: ≥ 769px
- **平板端**: ≤ 768px
- **手机端**: ≤ 480px
- **超小屏**: ≤ 320px

## 📝 博客

英文博客（开源 AI 工具评测与实操教程）：https://blog.awesomeintelligence.top/blog/

## 🤝 贡献

欢迎提交Issue和Pull Request！请确保遵循现有的代码风格和设计规范。

## 📄 许可证

© 2026 AI不够酷 (Awesome Intelligence). 保留所有权利.

---

**AI不够酷 - 打造最酷的AI解决方案** 🚀

<!-- deploy retrigger: publish Hermes article batch, 2026-11-30 -->
