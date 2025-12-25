'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Check } from 'lucide-react';
import { toPng } from 'html-to-image';
import { useCapsuleStore } from '@/store/capsuleStore';
import { BlockchainProof } from './BlockchainProof';
import { OnChainProof } from '@/lib/blockchain';

export function ShareCard() {
  const { currentCapsule, setStep, addCapsule } = useCapsuleStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isSealing, setIsSealing] = useState(false);
  const [isSealed, setIsSealed] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [proof, setProof] = useState<OnChainProof | null>(null);

  const handleProofCreated = (newProof: OnChainProof) => {
    setProof(newProof);
  };

  if (!currentCapsule) return null;

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      const dataUrl = await toPng(cardRef.current, {
        quality: 1,
        pixelRatio: 2,
      });

      const link = document.createElement('a');
      link.download = `2026见-${currentCapsule.shareCode}.png`;
      link.href = dataUrl;
      link.click();
      setDownloaded(true);
    } catch (error) {
      console.error('Failed to download image:', error);
    }
  };

  const handleSeal = () => {
    setIsSealing(true);
    setTimeout(() => {
      setIsSealed(true);
      addCapsule({
        ...currentCapsule,
        status: 'sealed',
        txHash: proof?.txHash,
      });
      setTimeout(() => {
        setStep('complete');
      }, 1500);
    }, 2000);
  };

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
  const userMessages = currentCapsule.messages.filter((m) => m.role === 'user');
  const keyword = userMessages.length > 2 ? userMessages[2].content : '';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10"
    >
      {!isSealing && (
        <motion.button
          onClick={() => setStep('artifact')}
          className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← 返回
        </motion.button>
      )}

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl font-bold mb-2 text-center"
      >
        {isSealed ? '封存成功！' : '保存并分享'}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-gray-400 mb-8 text-center"
      >
        {isSealed
          ? '你的时间胶囊将在2026年1月1日解锁'
          : '长按保存图片，分享给更多人'}
      </motion.p>

      {/* 分享卡片 */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className={`relative ${isSealing ? 'seal-animation' : ''}`}
      >
        <div className="w-80 bg-gradient-to-br from-[#0f0820] via-[#1a0a30] to-[#0a1525] rounded-3xl overflow-hidden shadow-2xl">
          {/* 顶部装饰 */}
          <div className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500" />

          <div className="p-8">
            {/* Logo */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold gradient-text">2026见</h2>
              <p className="text-xs text-gray-500 mt-1">链上时间胶囊</p>
            </div>

            {/* 主体 */}
            <div className="relative w-40 h-40 mx-auto mb-6">
              {/* 背景光晕 */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20 blur-xl" />

              {/* 圆环装饰 */}
              <div className="absolute inset-0 rounded-full border border-purple-500/30" />
              <div className="absolute inset-3 rounded-full border border-cyan-500/20" />
              <div className="absolute inset-6 rounded-full border border-amber-500/20" />

              {/* 中心内容 */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl mb-2">{typeEmoji[currentCapsule.type]}</span>
                {keyword && (
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-amber-300 max-w-[120px] truncate">
                    {keyword}
                  </span>
                )}
              </div>

              {/* 星星装饰 */}
              <div className="absolute top-2 right-4 w-1 h-1 bg-white rounded-full" />
              <div className="absolute bottom-4 left-2 w-1.5 h-1.5 bg-cyan-400 rounded-full" />
              <div className="absolute top-1/3 left-0 w-1 h-1 bg-purple-400 rounded-full" />
            </div>

            {/* 信息 */}
            <div className="text-center space-y-3">
              <div>
                <div className="text-sm text-gray-400">{typeLabel[currentCapsule.type]}</div>
                {currentCapsule.recipientName && (
                  <div className="text-lg font-medium text-white mt-1">
                    致 {currentCapsule.recipientName}
                  </div>
                )}
              </div>

              <div className="text-xs text-gray-500">
                编号 #{currentCapsule.shareCode}
              </div>

              <div className="flex items-center justify-center gap-2 text-sm">
                <span className="text-gray-500">🔒</span>
                <span className="text-gray-400">2026年1月1日解锁</span>
              </div>
            </div>

            {/* 底部 */}
            <div className="mt-8 pt-4 border-t border-white/10 text-center">
              <p className="text-xs text-gray-500">
                创建你的时间胶囊
              </p>
              <p className="text-sm text-purple-400 mt-1">
                2026.app
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 操作按钮 */}
      {!isSealing && !isSealed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 w-full max-w-sm space-y-4"
        >
          {/* 链上存证 */}
          <BlockchainProof
            capsuleId={currentCapsule.id}
            content={currentCapsule.letterContent}
            onProofCreated={handleProofCreated}
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <motion.button
              onClick={handleDownload}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-6 py-3 rounded-xl border border-white/20 hover:border-purple-500/50 transition-colors flex items-center justify-center gap-2"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">已保存</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>保存图片</span>
                </>
              )}
            </motion.button>

            <motion.button
              onClick={handleSeal}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 glow-button px-8 py-3 rounded-xl font-medium flex items-center justify-center gap-2"
            >
              <span>🔒</span>
              <span>封存</span>
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* 封印中动画 */}
      {isSealing && !isSealed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-center"
        >
          <div className="flex items-center justify-center gap-2 text-purple-400">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-purple-400 border-t-transparent rounded-full"
            />
            <span>正在封存...</span>
          </div>
        </motion.div>
      )}

      {/* 封存成功 */}
      {isSealed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.5 }}
            className="text-5xl mb-4"
          >
            ✨
          </motion.div>
          <p className="text-green-400">封存成功！正在跳转...</p>
        </motion.div>
      )}
    </motion.div>
  );
}
