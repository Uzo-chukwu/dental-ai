const { createWalletClient, createPublicClient, http, parseAbi } = require('viem');
const { privateKeyToAccount } = require('viem/accounts');
const { zeroGTestnet } = require('viem/chains');
const fs = require('fs');
const solc = require('solc');

// You'll need to set your private key in environment variables
const PRIVATE_KEY = process.env.DEPLOYER_PRIVATE_KEY;

if (!PRIVATE_KEY) {
  console.error('Please set DEPLOYER_PRIVATE_KEY environment variable');
  console.error('Usage: DEPLOYER_PRIVATE_KEY=your_private_key_without_0x_prefix node scripts/deploy.js');
  process.exit(1);
}

// Compile the contract
function compileContract() {
  const contractPath = './contracts/AIProcessor.sol';
  const source = fs.readFileSync(contractPath, 'utf8');
  
  const input = {
    language: 'Solidity',
    sources: {
      'AIProcessor.sol': {
        content: source
      }
    },
    settings: {
      outputSelection: {
        '*': {
          '*': ['*']
        }
      }
    }
  };
  
  const output = JSON.parse(solc.compile(JSON.stringify(input)));
  
  // Get the contract bytecode and ABI
  const contractName = 'AIProcessor';
  const contract = output.contracts['AIProcessor.sol'][contractName];
  
  return {
    abi: contract.abi,
    bytecode: contract.evm.bytecode.object
  };
}

async function main() {
  console.log('Compiling contract...');
  
  try {
    const { abi, bytecode } = compileContract();
    console.log('Contract compiled successfully');
    
    const account = privateKeyToAccount(`0x${PRIVATE_KEY}`);
    
    const walletClient = createWalletClient({
      account,
      chain: zeroGTestnet,
      transport: http('https://evmrpc-testnet.0g.ai'),
    });
    
    const publicClient = createPublicClient({
      chain: zeroGTestnet,
      transport: http('https://evmrpc-testnet.0g.ai'),
    });
    
    console.log('Deploying AIProcessor contract...');
    console.log('Using account:', account.address);
    
    const hash = await walletClient.deployContract({
      abi: abi,
      bytecode: `0x${bytecode}`,
    });
    
    console.log('Transaction hash:', hash);
    
    // Wait for transaction confirmation
    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    console.log('✅ Contract deployed successfully!');
    console.log('Contract address:', receipt.contractAddress);
    console.log('Chain ID:', zeroGTestnet.id);
    console.log('RPC URL:', 'https://evmrpc-testnet.0g.ai');
    
    // Save contract address for frontend
    fs.writeFileSync('./contract-address.txt', receipt.contractAddress);
    console.log('Contract address saved to contract-address.txt');
    
  } catch (error) {
    console.error('Deployment failed:', error.message);
    process.exit(1);
  }
}

main().catch(console.error);