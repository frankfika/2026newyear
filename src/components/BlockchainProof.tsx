'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, CheckCircle, ExternalLink, Copy, Check } from 'lucide-react';
import {
  generateContentHash,
  createOnChainProof,
  formatTxHash,
  getExplorerUrl,
  OnChainProof,
} from '@/lib/blockchain';

interface BlockchainProofProps {
  capsuleId: string;
  content: string;
  onProofCreated?: (proof: OnChainProof) => void;
}

export function BlockchainProof({
  capsuleId,
  content,
  onProofCreated,
}: BlockchainProofProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [proof, setProof] = useState<OnChainProof | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCreateProof = async () => {
    setIsCreating(true);
    try {
      const contentHash = await generateContentHash(content);
      const newProof = await createOnChainProof(capsuleId, contentHash);
      setProof(newProof);
      onProofCreated?.(newProof);
    } catch (error) {
      console.error('Failed to create proof:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleCopyTxHash = async () => {
    if (proof) {
      await navigator.clipboard.writeText(proof.txHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Link className="w-4 h-4 text-cyan-400" />
        <span className="text-sm font-medium">链上存证</span>
        <span className="text-xs text-gray-500">(Base Network)</span>
      </div>

      <AnimatePresence mode="wait">
        {!proof && !isCreating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <p className="text-xs text-gray-400 mb-3">
              将时间胶囊的哈希值永久保存到区块链上，确保内容不可篡改
            </p>
            <motion.button
              onClick={handleCreateProof}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-sm font-medium hover:from-cyan-500 hover:to-blue-500 transition-all"
            >
              ⛓️ 创建链上存证
            </motion.button>
          </motion.div>
        )}

        {isCreating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full mx-auto mb-3"
            />
            <p className="text-sm text-gray-400">正在创建链上存证...</p>
            <p className="text-xs text-gray-500 mt-1">这可能需要几秒钟</p>
          </motion.div>
        )}

        {proof && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2 text-green-400">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">存证成功</span>
            </div>

            <div className="bg-black/30 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">交易哈希</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-cyan-400 font-mono">
                    {formatTxHash(proof.txHash)}
                  </span>
                  <motion.button
                    onClick={handleCopyTxHash}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-gray-400 hover:text-white"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-green-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </motion.button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">区块高度</span>
                <span className="text-xs text-gray-300">
                  #{proof.blockNumber.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">内容哈希</span>
                <span className="text-xs text-gray-300 font-mono">
                  {proof.contentHash.slice(0, 10)}...
                </span>
              </div>
            </div>

            <a
              href={getExplorerUrl(proof.txHash)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <span>在区块链浏览器查看</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
