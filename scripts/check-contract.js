const { createPublicClient, http } = require('viem');
const { zeroGTestnet } = require('viem/chains');

async function checkContract() {
  const client = createPublicClient({
    chain: zeroGTestnet,
    transport: http('https://evmrpc-testnet.0g.ai'),
  });

  const contractAddress = '0xa3ecd9e0007464d92a1701be122bb8b6fb4851fd';
  
  console.log('Checking contract at:', contractAddress);
  
  try {
    // Check if contract exists by trying to get code
    const code = await client.getBytecode({ address: contractAddress });
    
    if (code) {
      console.log('✅ Contract exists!');
      console.log('Bytecode length:', code.length);
      
      // Try to call a view function
      try {
        // This will fail if the function doesn't exist, but won't cost gas
        const result = await client.readContract({
          address: contractAddress,
          abi: [
            {
              "inputs": [],
              "name": "getRequestCount",
              "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
              "stateMutability": "view",
              "type": "function"
            }
          ],
          functionName: 'getRequestCount'
        });
        console.log('getRequestCount result:', result);
      } catch (readError) {
        console.log('View function call failed (expected if function doesnt exist):', readError.message);
      }
    } else {
      console.log('❌ No contract found at this address');
    }
  } catch (error) {
    console.error('Error checking contract:', error.message);
  }
}

checkContract().catch(console.error);