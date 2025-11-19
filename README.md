# 个人简历页面实现文档

## 项目概述

本项目是一个基于HTML、CSS和JavaScript开发的响应式个人简历单页网站，展示了个人基本信息、实践经历、专业技能及项目经验，并包含项目经历的展开/折叠交互功能，适配不同屏幕尺寸的设备浏览。

## 技术栈

- **HTML5**：语义化标签构建页面结构
- **CSS3**：Flex/Grid布局实现响应式设计
- **JavaScript**：实现交互功能
- **响应式设计**：适配移动设备与桌面设备

## 页面结构说明

### HTML结构

页面采用语义化标签组织内容，主要包含以下部分：

1. **头部区域（header）**：展示姓名、职位及GitHub链接
2. **基本信息区**：包含个人简介与联系方式，使用卡片式布局
3. **主体内容区**：
   - 实践经历：展示在校期间的组织经历与工作内容
   - 个人能力：列举专业技能与技术掌握程度
   - 项目经历：包含可交互展开/折叠的项目详情

核心HTML结构：
```html
<div class="page">
  <div class="sheet">
    <header class="header">...</header>
    <div class="content">
      <div class="topline">...</div> <!-- 基本信息与联系方式 -->
      <main class="main section">...</main> <!-- 主体内容区 -->
    </div>
  </div>
</div>
```

### 响应式设计实现

通过CSS媒体查询实现不同屏幕尺寸的适配：
- 移动端（默认）：单列布局
- 桌面端（≥800px）：双列网格布局
- 纸张尺寸优化（≥900px）：设置最小高度模拟纸张效果

```css
@media (min-width: 800px) {
  .topline {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 900px) {
  .sheet {
    min-height: calc(860px * 1.414);
  }
}
```

## 交互功能说明

### 项目经历展开/折叠功能

1. **单个项目控制**：
   - 每个项目标题旁有箭头按钮（▷/▽）
   - 点击按钮切换项目详情的显示/隐藏状态
   - 通过`aria-expanded`属性维护可访问性状态

2. **批量控制**：
   - "展开全部"按钮：显示所有项目的详细内容
   - "折叠全部"按钮：隐藏所有项目的详细内容

核心JavaScript实现：
```javascript
// 单个项目展开/折叠
projects.forEach(function (project) {
  var btn = project.querySelector(".toggle");
  var content = project.querySelector(".content");
  btn.addEventListener("click", function () {
    var expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    btn.textContent = expanded ? "▷" : "▽";
    content.hidden = expanded;
  });
});

// 全部展开
expandAll.addEventListener("click", function () {
  projects.forEach(function (project) {
    // 设置所有项目为展开状态
  });
});
```

## 样式设计亮点

1. **主题配色**：使用CSS变量统一管理颜色，主色调采用深蓝色（#163d74），营造专业稳重的视觉效果
2. **卡片布局**：内容区块采用卡片式设计，配合阴影效果增强层次感
3. **交互反馈**：按钮hover状态有明显样式变化，提升用户体验
4. **排版规范**：建立清晰的字体层级结构，标题与正文区分明确

## 使用说明

1. 直接打开`index.html`文件即可在浏览器中查看简历
2. 项目经历默认折叠，点击项目标题旁的箭头按钮可展开/折叠单个项目
3. 点击"展开全部"或"折叠全部"按钮可批量控制所有项目的显示状态
4. 页面会根据设备屏幕尺寸自动调整布局，适配手机、平板和桌面设备

## 文件结构

```
resume/
├── index.html    # 页面主文件
├── style.css     # 样式表文件
└── main.js       # 交互功能脚本
```
