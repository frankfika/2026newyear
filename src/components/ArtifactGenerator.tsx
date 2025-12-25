'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCapsuleStore } from '@/store/capsuleStore';
import { generateArtifactPrompt, generateShareCode } from '@/lib/utils';

export function ArtifactGenerator() {
  const { currentCapsule, setCurrentCapsule, setStep } = useCapsuleStore();
  const [isGenerating, setIsGenerating] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!currentCapsule) return;

    // 模拟生成过程
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 200);

    // 生成完成
    const timeout = setTimeout(() => {
      setIsGenerating(false);
      const shareCode = generateShareCode();
      const artifactPrompt = generateArtifactPrompt(
        currentCapsule.type,
        currentCapsule.messages
      );
      setCurrentCapsule({
        ...currentCapsule,
        shareCode,
        artifactPrompt,
      });
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  if (!currentCapsule) return null;

  const handleContinue = () => {
    if (currentCapsule.type === 'friend') {
      setStep('invite');
    } else {
      setStep('share');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10"
    >
      {isGenerating ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          {/* 生成动画 */}
          <div className="relative w-48 h-48 mx-auto mb-8">
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-purple-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-4 rounded-full border-2 border-cyan-500/30"
              animate={{ rotate: -360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-8 rounded-full border-2 border-amber-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-5xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🔮
              </motion.div>
            </div>
          </div>

          <h2 className="text-xl font-bold mb-4">正在生成你的时间信物...</h2>

          {/* 进度条 */}
          <div className="w-64 mx-auto">
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-cyan-500"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            <div className="text-sm text-gray-400 mt-2">
              {Math.min(Math.round(progress), 100)}%
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold mb-4"
          >
            你的时间信物已生成 ✨
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 mb-8"
          >
            独一无二的编号：#{currentCapsule.shareCode}
          </motion.p>

          {/* 信物卡片预览 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <ArtifactCard capsule={currentCapsule} />
          </motion.div>

          <motion.button
            onClick={handleContinue}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glow-button px-8 py-3 rounded-xl font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {currentCapsule.type === 'friend' ? '邀请好友查看 →' : '封存并分享 →'}
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}

function ArtifactCard({ capsule }: { capsule: NonNullable<ReturnType<typeof useCapsuleStore.getState>['currentCapsule']> }) {
  const typeEmoji = {
    self: '💫',
    friend: '💌',
    stranger: '🎲',
  };

  const typeLabel = {
    self: '写给自己',
    friend: '写给好友',
    stranger: '给陌生人',
  };

  // 提取关键词
  const userMessages = capsule.messages.filter((m) => m.role === 'user');
  const keyword = userMessages.length > 2 ? userMessages[2].content : '';

  return (
    <div className="w-72 mx-auto">
      <div className="gradient-border rounded-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-purple-900/80 via-indigo-900/80 to-cyan-900/80 p-6">
          {/* 顶部装饰 */}
          <div className="flex justify-between items-start mb-6">
            <span className="text-3xl">{typeEmoji[capsule.type]}</span>
            <div className="text-right">
              <div className="text-xs text-gray-400">时间胶囊</div>
              <div className="text-xs text-gray-500">#{capsule.shareCode}</div>
            </div>
          </div>

          {/* 中心图案 */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20 animate-pulse" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-purple-600/30 to-cyan-600/30" />
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-purple-700/40 to-cyan-700/40 flex items-center justify-center">
              <span className="text-4xl">🔒</span>
            </div>
            {/* 装饰粒子 */}
            <motion.div
              className="absolute top-0 left-1/2 w-1 h-1 bg-amber-400 rounded-full"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-cyan-400 rounded-full"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            />
            <motion.div
              className="absolute top-4 left-0 w-1 h-1 bg-purple-400 rounded-full"
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            />
          </div>

          {/* 关键词 */}
          {keyword && (
            <div className="text-center mb-4">
              <span className="px-4 py-1 bg-white/10 rounded-full text-sm text-amber-300">
                {keyword.slice(0, 10)}
              </span>
            </div>
          )}

          {/* 类型和日期 */}
          <div className="text-center">
            <div className="text-sm text-gray-300 mb-1">{typeLabel[capsule.type]}</div>
            <div className="text-xs text-gray-500">
              2026年1月1日解锁
            </div>
          </div>

          {/* 底部 */}
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center">
            <span className="gradient-text text-sm font-medium">2026见</span>
          </div>
        </div>
      </div>
    </div>
  );
}
