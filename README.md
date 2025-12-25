# 2026见 - 链上时间胶囊

一款结合 AI 和 Web3 的跨年社交产品，让用户在 2025 年末创建"时间胶囊"，封存给未来的信息，2026 年 1 月 1 日统一解锁。

## 核心功能

- **AI 时间守护者**：通过对话引导用户创建有温度的信
- **三种胶囊类型**：写给自己 / 写给好友 / 给陌生人（盲盒）
- **时间信物生成**：AI 生成独一无二的视觉卡片
- **链上存证**：内容哈希永久保存在区块链上（Base Network）
- **社交裂变**：@好友机制实现病毒传播
- **精美分享卡片**：一键保存分享到社交平台

## 技术栈

- **前端框架**：Next.js 14 (App Router) + TypeScript
- **样式**：Tailwind CSS
- **动画**：Framer Motion
- **状态管理**：Zustand (带持久化)
- **区块链**：Base Network (Ethereum L2)
- **图片生成**：html-to-image

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

访问 http://localhost:3000 查看项目

## 项目结构

```
src/
├── app/
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 主页面
├── components/
│   ├── Starfield.tsx    # 星空背景
│   ├── Countdown.tsx    # 倒计时组件
│   ├── HomePage.tsx     # 首页
│   ├── TypeSelector.tsx # 类型选择
│   ├── ChatInterface.tsx # AI 对话界面
│   ├── LetterPreview.tsx # 信件预览
│   ├── ArtifactGenerator.tsx # 信物生成
│   ├── InviteFriend.tsx # 邀请好友
│   ├── ShareCard.tsx    # 分享卡片
│   ├── BlockchainProof.tsx # 链上存证
│   ├── MyCapsules.tsx   # 我的胶囊
│   └── CompletePage.tsx # 完成页面
├── lib/
│   ├── utils.ts         # 工具函数
│   └── blockchain.ts    # 区块链相关
├── store/
│   └── capsuleStore.ts  # 状态管理
├── types/
│   └── index.ts         # 类型定义
└── docs/
    └── PRD.md           # 产品需求文档
```

## 用户流程

1. **首页**：查看倒计时，点击"开始创建"
2. **选择类型**：选择胶囊类型（给自己/好友/陌生人）
3. **AI 对话**：与 AI 时间守护者对话，回答引导问题
4. **预览信件**：查看 AI 整理的信件内容，可编辑
5. **生成信物**：生成独特的时间信物卡片
6. **邀请好友**（可选）：发送邀请给好友
7. **链上存证**（可选）：创建区块链存证
8. **封存分享**：保存分享卡片，完成封存
9. **我的胶囊**：查看已创建的所有胶囊

## 特色设计

### 视觉风格
- 深紫色 + 金色主色调
- 动态星空背景 + 流星效果
- 玻璃态卡片设计
- 精美的动画过渡

### 社交裂变机制
- 给好友写信后，好友必须创建胶囊才能在 2026 年查看
- 形成"时间锁链"传播效应

### 链上存证
- 内容加密存储，链上只保存哈希
- 使用 Base Network (L2)，Gas 费极低
- 可在区块链浏览器验证

## 后续规划

### Phase 2
- [ ] 真实 AI 集成（Claude API）
- [ ] 用户登录/注册系统
- [ ] 真实链上存证
- [ ] 推送通知

### Phase 3
- [ ] 陌生人盲盒配对
- [ ] SBT 铸造
- [ ] 2026 自动解锁机制
- [ ] 数据统计看板

## 部署

推荐使用 Vercel 部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/2026newyear)

## License

MIT
