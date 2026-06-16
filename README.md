# Capoeira Rhythm Trainer

一个基于 Web 的巴西 Capoeira 节奏训练工具，帮助用户学习和练习传统 Capoeira 节奏。

## 功能特性

### 节奏音序器
- 16 步进模式网格，带有可视化步进指示器
- 可调节 BPM（60-180 范围）
- 实时模式播放可视化

### 乐器轨道
- **Pandeiro**（巴西框鼓）：低音、拍击、摇动演奏技法
- **Berimbau**（音乐弓）：开、闭、嗡嗡声、Caxixi 演奏技法
- **Atabaque**（手鼓）：低音、开音演奏技法

### 混音控制
- 每个轨道独立音量控制（0-100 范围）
- 每轨静音功能
- 独奏功能（隔离特定轨道）
- 有效静音计算（静音优先于独奏）

### 预设系统
- **Basic 01**：125 BPM 简单 16 拍模式
- **Basic 02**：110 BPM 更复杂的模式，包含额外演奏技法
- **Angola Feel**：75 BPM Angola 风格慢节奏

## 技术栈

- **前端框架**：Vue.js 3.5.13（Composition API + `<script setup>`）
- **构建工具**：Vite 6.3.5
- **语言**：TypeScript 5.7.3
- **音频 API**：Web Audio API（AudioContext、AudioBuffer、GainNode）
- **包管理器**：npm

## 安装和运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── audio/
│   ├── AudioEngine.ts      # 核心音频调度和播放
│   ├── SampleManager.ts    # 音频样本加载和管理
│   └── volume.ts          # 音量工具
├── components/
│   ├── TransportControls.vue  # 播放/停止、BPM、预设选择
│   ├── StepIndicator.vue      # 当前步进可视化
│   ├── PatternGrid.vue        # 16 步进模式网格显示
│   ├── MixerPanel.vue         # 混音器容器
│   ├── MixerChannel.vue       # 单个轨道混音通道
│   └── SampleStatus.vue       # 音频加载状态显示
├── composables/
│   ├── useAudioEngine.ts   # 音频引擎接口
│   ├── useMixer.ts         # 混音器状态管理
│   └── usePreset.ts        # 预设选择和 BPM
├── data/
│   └── presets.ts          # 节奏模式定义
├── types/
│   └── index.ts            # TypeScript 类型定义
├── App.vue                 # 主应用组件
└── main.ts                 # 应用入口
```

## 音频架构

项目使用精密的音频引擎：
- **前瞻调度**：25ms 间隔提前 100ms 调度以确保精确时序
- **多轨音频**：每个乐器轨道独立的增益节点
- **单音增益节点**：每个演奏技法的独立音量控制
- **样本管理**：异步加载，9 个音频样本的状态跟踪
- **模式调度**：基于网格的音序，支持多个同时演奏技法

## UI/UX 特性

- 深色主题，紫/蓝色配色方案
- 响应式设计（移动端友好，使用 CSS Grid）
- 当前步进和激活音符的视觉反馈
- 实时混音器，带静音/独奏功能
- 样本加载状态显示
- 播放和预设管理的传输控制
