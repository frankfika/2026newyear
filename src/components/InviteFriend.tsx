'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, MessageCircle } from 'lucide-react';
import { useCapsuleStore } from '@/store/capsuleStore';

export function InviteFriend() {
  const { currentCapsule, setStep } = useCapsuleStore();
  const [phone, setPhone] = useState('');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  if (!currentCapsule) return null;

  const inviteLink = `https://2026.app/c/${currentCapsule.shareCode}`;
  const inviteMessage = `有人给你留了一封2026年才能看的信！🔮\n\n神秘编号：#${currentCapsule.shareCode}\n\n这封信已被时间锁定，将在2026年1月1日解锁。\n\n创建你自己的时间胶囊，才能在未来查看这封信：\n${inviteLink}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = () => {
    // 模拟发送
    if (phone.length >= 11) {
      setSent(true);
      setTimeout(() => {
        setStep('share');
      }, 1500);
    }
  };

  const handleSkip = () => {
    setStep('share');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10"
    >
      <motion.button
        onClick={() => setStep('artifact')}
        className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← 返回
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <span className="text-5xl mb-4 block">💌</span>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          邀请 {currentCapsule.recipientName} 查看
        </h1>
        <p className="text-gray-400">
          TA需要创建自己的时间胶囊，才能在2026年解锁你的信
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-md space-y-6"
      >
        {/* 方式一：输入手机号 */}
        <div className="glass-card p-6">
          <h3 className="font-medium mb-4 flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            发送邀请短信
          </h3>
          <div className="flex gap-3">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="输入TA的手机号"
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              maxLength={11}
            />
            <motion.button
              onClick={handleSend}
              disabled={phone.length < 11 || sent}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glow-button px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sent ? '已发送 ✓' : '发送'}
            </motion.button>
          </div>
        </div>

        {/* 方式二：复制链接 */}
        <div className="glass-card p-6">
          <h3 className="font-medium mb-4">或者复制邀请链接</h3>
          <div className="bg-black/30 rounded-lg p-4 text-sm text-gray-300 mb-4 break-all">
            {inviteMessage.slice(0, 100)}...
          </div>
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded-lg border border-white/20 hover:border-purple-500/50 transition-colors flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-green-400">已复制</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>复制邀请文案</span>
              </>
            )}
          </motion.button>
        </div>

        {/* 跳过按钮 */}
        <motion.button
          onClick={handleSkip}
          className="w-full text-center text-gray-500 hover:text-gray-300 transition-colors py-2"
        >
          稍后再说，先去封存 →
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
