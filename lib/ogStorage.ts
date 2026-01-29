interface DentalChatData {
  prompt: string;
  response: string;
  wallet: string;
  timestamp: number;
}

export async function storeDentalChatOn0G(data: DentalChatData): Promise<string> {
  try {
    // Convert the data to JSON string
    const jsonString = JSON.stringify(data);
    
    // Create a blob from the JSON string
    const blob = new Blob([jsonString], { type: 'application/json' });
    
    // Create a file from the blob
    const file = new File([blob], 'dental_chat.json', { type: 'application/json' });
    
    // Calculate the hash of the data to return
    const crypto = await import('crypto');
    const hash = crypto.createHash('sha256').update(jsonString).digest('hex');
    const calculatedHash = `0x${hash}`;
    
    console.log('Storing dental chat data on 0G Storage...');
    console.log('Data:', data);
    
    // Check if we have the required environment variables for actual 0G storage upload
    const privateKey = process.env.WALLET_PRIVATE_KEY;
    if (!privateKey || privateKey.length !== 66 || !privateKey.startsWith('0x')) {
      console.warn('Valid wallet private key not configured (should be 64 hex chars plus "0x" prefix). Returning hash without actual upload to 0G Storage.');
      // Return the calculated hash without attempting upload
      return calculatedHash;
    }
    
    // If we have a valid private key, try to upload to 0G Storage
    // Using dynamic import to avoid SSR issues
    const { Indexer, Blob: ZgBlob } = await import('@0glabs/0g-ts-sdk');
    const { ethers } = await import('ethers');
    
    // Create ZgBlob instance
    const zgBlob = new ZgBlob(file);
    
    // Get the Merkle tree root hash (this is what we'll return as the storage hash)
    const [tree, treeErr] = await zgBlob.merkleTree();
    
    if (treeErr || !tree) {
      throw new Error(`Failed to generate Merkle tree: ${treeErr || 'Unknown error'}`);
    }
    
    const rootHash = tree.rootHash();
    if (!rootHash) {
      throw new Error('Failed to get root hash from Merkle tree');
    }
    
    // Initialize 0G Storage indexer
    const indexer = new Indexer(process.env.ZGS_INDEXER_RPC_URL || 'https://indexer-storage-testnet-turbo.0g.ai');
    
    const provider = new ethers.JsonRpcProvider(process.env.EVM_RPC_URL || 'https://evmrpc-testnet.0g.ai');
    const wallet = new ethers.Wallet(privateKey, provider);
    
    // Upload to 0G Storage
    const [tx, uploadErr] = await indexer.upload(zgBlob, process.env.EVM_RPC_URL || 'https://evmrpc-testnet.0g.ai', wallet);
    
    if (uploadErr) {
      console.error('Upload to 0G Storage failed:', uploadErr);
      // Still return the calculated hash even if upload fails, but log the error
      return calculatedHash;
    }
    
    console.log('Successfully uploaded to 0G Storage with transaction:', tx);
    return rootHash;
  } catch (error) {
    console.error('Error storing on 0G Storage:', error);
    // In case of error, we still want to return a hash for the data
    const crypto = await import('crypto');
    const jsonString = JSON.stringify(data);
    const hash = crypto.createHash('sha256').update(jsonString).digest('hex');
    return `0x${hash}`;
  }
}