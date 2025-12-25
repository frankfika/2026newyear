'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Lock, Clock, ExternalLink } from 'lucide-react';
import { useCapsuleStore } from '@/store/capsuleStore';
import { formatTxHash, getExplorerUrl } from '@/lib/blockchain';

export function MyCapsules() {
  const { capsules, setStep } = useCapsuleStore();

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col px-4 py-8 relative z-10"
    >
      {/* 头部 */}
      <div className="flex items-center gap-4 mb-8">
        <motion.button
          onClick={() => setStep('home')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </motion.button>
        <h1 className="text-2xl font-bold">我的时间胶囊</h1>
        <span className="text-sm text-gray-500">({capsules.length})</span>
      </div>

      {/* 胶囊列表 */}
      {capsules.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col items-center justify-center text-center"
        >
          <span className="text-6xl mb-4 opacity-50">📦</span>
          <h2 className="text-xl font-medium text-gray-400 mb-2">
            还没有时间胶囊
          </h2>
          <p className="text-gray-500 mb-6">
            创建你的第一个时间胶囊，写给2026年的自己
          </p>
          <motion.button
            onClick={() => setStep('select-type')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glow-button px-6 py-3 rounded-xl font-medium"
          >
            开始创建 ✨
          </motion.button>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {capsules.map((capsule, index) => (
            <motion.div
              key={capsule.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-4"
            >
              <div className="flex items-start gap-4">
                {/* 图标 */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center text-2xl">
                  {typeEmoji[capsule.type]}
                </div>

                {/* 信息 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{typeLabel[capsule.type]}</span>
                    {capsule.recipientName && (
                      <span className="text-gray-400">
                        · 致 {capsule.recipientName}
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-gray-500 mb-2">
                    编号 #{capsule.shareCode}
                  </div>

                  {/* 状态 */}
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs">
                      <Lock className="w-3 h-3" />
                      已封存
                    </span>

                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs">
                      <Clock className="w-3 h-3" />
                      2026.01.01 解锁
                    </span>

                    {capsule.txHash && (
                      <a
                        href={getExplorerUrl(capsule.txHash)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs hover:bg-cyan-500/30 transition-colors"
                      >
                        <span>链上存证</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* 预览（模糊处理） */}
              <div className="mt-4 p-3 bg-black/20 rounded-lg relative overflow-hidden">
                <div className="text-sm text-gray-400 line-clamp-2 blur-sm select-none">
                  {capsule.letterContent}
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    2026年1月1日可查看
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* 创建更多 */}
          <motion.button
            onClick={() => setStep('select-type')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: capsules.length * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 rounded-xl border border-dashed border-white/20 hover:border-purple-500/50 transition-colors flex items-center justify-center gap-2 text-gray-400 hover:text-white"
          >
            <span className="text-xl">+</span>
            <span>再创建一个</span>
          </motion.button>
        </div>
      )}
    </motion.div>
  );
}
