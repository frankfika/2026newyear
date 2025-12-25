// 链上存证配置和工具函数
// 注意：这是MVP版本，完整版需要集成真实的Web3库

export const CHAIN_CONFIG = {
  // 使用 Base 网络（Ethereum L2，Gas费低）
  chainId: 8453,
  chainName: 'Base',
  rpcUrl: 'https://mainnet.base.org',
  blockExplorer: 'https://basescan.org',

  // 合约地址（部署后更新）
  contractAddress: '0x0000000000000000000000000000000000000000',
};

export interface OnChainProof {
  txHash: string;
  blockNumber: number;
  timestamp: number;
  contentHash: string;
  capsuleId: string;
}

// 生成内容哈希
export async function generateContentHash(content: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(content);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  return '0x' + hashHex;
}

// 加密内容（使用简单的Base64编码作为演示，生产环境应使用AES等加密算法）
export function encryptContent(content: string): string {
  if (typeof window === 'undefined') return content;
  return btoa(unescape(encodeURIComponent(content)));
}

// 解密内容
export function decryptContent(encryptedContent: string): string {
  if (typeof window === 'undefined') return encryptedContent;
  try {
    return decodeURIComponent(escape(atob(encryptedContent)));
  } catch {
    return encryptedContent;
  }
}

// 模拟链上存证（MVP版本）
export async function createOnChainProof(
  capsuleId: string,
  contentHash: string
): Promise<OnChainProof> {
  // 模拟交易延迟
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 生成模拟的交易哈希
  const mockTxHash =
    '0x' +
    Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('');

  return {
    txHash: mockTxHash,
    blockNumber: Math.floor(Math.random() * 1000000) + 20000000,
    timestamp: Date.now(),
    contentHash,
    capsuleId,
  };
}

// 验证链上存证
export async function verifyOnChainProof(
  txHash: string
): Promise<{ valid: boolean; message: string }> {
  // MVP版本：模拟验证
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (txHash.startsWith('0x') && txHash.length === 66) {
    return {
      valid: true,
      message: '存证有效，内容未被篡改',
    };
  }

  return {
    valid: false,
    message: '存证无效或已过期',
  };
}

// 获取区块链浏览器链接
export function getExplorerUrl(txHash: string): string {
  return `${CHAIN_CONFIG.blockExplorer}/tx/${txHash}`;
}

// 格式化交易哈希显示
export function formatTxHash(txHash: string): string {
  if (txHash.length < 20) return txHash;
  return `${txHash.slice(0, 10)}...${txHash.slice(-8)}`;
}
