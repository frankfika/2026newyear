'use client';

import { motion } from 'framer-motion';
import { Sparkles, Users, Lock, Zap } from 'lucide-react';
import { Countdown } from './Countdown';
import { useCapsuleStore } from '@/store/capsuleStore';

export function HomePage() {
  const { setStep, totalCapsules } = useCapsuleStore();

  const features = [
    { icon: <Sparkles className="w-5 h-5" />, text: 'AI 帮你写' },
    { icon: <Lock className="w-5 h-5" />, text: '链上存证' },
    { icon: <Zap className="w-5 h-5" />, text: '2026解锁' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10"
    >
      {/* Logo 和标题 */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-6xl mb-4"
        >
          🔮
        </motion.div>
        <h1 className="text-4xl sm:text-6xl font-bold gradient-text mb-3">
          2026见
        </h1>
        <p className="text-gray-400 text-lg sm:text-xl">
          写给未来的自己，让时间见证你的成长
        </p>
      </motion.div>

      {/* 倒计时 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-8"
      >
        <p className="text-center text-gray-500 text-sm mb-4">距离封印截止还有</p>
        <Countdown />
      </motion.div>

      {/* 已创建数量 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-2 text-gray-400 mb-8"
      >
        <Users className="w-4 h-4" />
        <span>
          已有 <span className="text-purple-400 font-medium">{totalCapsules.toLocaleString()}</span> 人封存了时间胶囊
        </span>
      </motion.div>

      {/* 主按钮 */}
      <motion.button
        onClick={() => setStep('select-type')}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="glow-button pulse-glow px-10 py-4 rounded-2xl text-lg font-medium mb-8"
      >
        开始创建 ✨
      </motion.button>

      {/* 特性标签 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            className="flex items-center gap-2 text-gray-400 text-sm glass-card px-4 py-2"
          >
            {feature.icon}
            <span>{feature.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* 简介卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-6">
          <h3 className="font-medium mb-4 text-center">这是什么？</h3>
          <div className="space-y-3 text-sm text-gray-400">
            <div className="flex items-start gap-3">
              <span className="text-lg">💌</span>
              <p>写给未来的自己、好友，或者一个陌生人</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg">🤖</span>
              <p>AI 时间守护者帮你整理思绪，写出动人的信</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg">⛓️</span>
              <p>内容加密存储，链上永久存证</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg">🔓</span>
              <p>2026年1月1日，你的时间胶囊将自动解锁</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 底部版权 */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 text-center text-gray-600 text-xs"
      >
        <p>Made with 💜 for 2026</p>
      </motion.footer>
    </motion.div>
  );
}
