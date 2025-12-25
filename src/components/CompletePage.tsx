'use client';

import { motion } from 'framer-motion';
import { Plus, Clock, Share2 } from 'lucide-react';
import { useCapsuleStore } from '@/store/capsuleStore';

export function CompletePage() {
  const { currentCapsule, capsules, totalCapsules, resetChat, setStep } = useCapsuleStore();

  const handleCreateAnother = () => {
    resetChat();
  };

  const handleViewCapsules = () => {
    setStep('my-capsules');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10"
    >
      {/* 庆祝动画 */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.8 }}
        className="text-center mb-8"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-6xl mb-4"
        >
          🎉
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold gradient-text mb-2"
        >
          时间胶囊已封存！
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400"
        >
          编号 #{currentCapsule?.shareCode}
        </motion.p>
      </motion.div>

      {/* 统计信息 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6 mb-8 text-center w-full max-w-sm"
      >
        <div className="text-sm text-gray-400 mb-2">你是第</div>
        <div className="text-4xl font-bold gradient-text mb-2">
          {totalCapsules.toLocaleString()}
        </div>
        <div className="text-sm text-gray-400">位创建时间胶囊的人</div>
      </motion.div>

      {/* 倒计时提示 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6 mb-8 w-full max-w-sm"
      >
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5 text-purple-400" />
          <span className="font-medium">解锁时间</span>
        </div>
        <div className="text-2xl font-bold text-center mb-2">
          2026年1月1日 00:00
        </div>
        <p className="text-sm text-gray-400 text-center">
          届时你将收到通知，打开属于你的时间胶囊
        </p>
      </motion.div>

      {/* 操作按钮 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col gap-3 w-full max-w-sm"
      >
        <motion.button
          onClick={handleCreateAnother}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="glow-button px-6 py-4 rounded-xl font-medium flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>再创建一个</span>
        </motion.button>

        <motion.button
          onClick={handleViewCapsules}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-4 rounded-xl border border-white/20 hover:border-purple-500/50 transition-colors flex items-center justify-center gap-2"
        >
          <span>📦</span>
          <span>查看我的胶囊 ({capsules.length})</span>
        </motion.button>
      </motion.div>

      {/* 分享提示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 text-center"
      >
        <p className="text-gray-500 text-sm mb-3">邀请朋友一起封存时间胶囊</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2 mx-auto"
          onClick={() => {
            const text = `我刚刚封存了一个时间胶囊，写给2026年的自己！🔮\n\n来「2026见」创建你的时间胶囊吧 → 2026.app`;
            navigator.clipboard.writeText(text);
            alert('分享文案已复制！');
          }}
        >
          <Share2 className="w-4 h-4" />
          <span>分享给朋友</span>
        </motion.button>
      </motion.div>

      {/* 装饰 */}
      <div className="absolute top-20 left-10 text-2xl opacity-20">✨</div>
      <div className="absolute top-40 right-10 text-xl opacity-20">🌟</div>
      <div className="absolute bottom-20 left-20 text-xl opacity-20">💫</div>
      <div className="absolute bottom-40 right-20 text-2xl opacity-20">⭐</div>
    </motion.div>
  );
}
