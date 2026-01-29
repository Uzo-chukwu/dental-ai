# AI Dental Health Assistant on 0G Network

A complete end-to-end dApp that combines AI dental health assistance with decentralized storage on the 0G Network.

## Features

- **Wallet Connection**: Connect your wallet to interact with the 0G Network
- **AI Inference**: Ask dental health questions and get AI-powered responses
- **0G Storage**: All interactions are stored on 0G Storage with verifiable hashes
- **Secure & Transparent**: All data is cryptographically stored and retrievable

## Architecture

### Frontend (UI)
- Clean, responsive interface built with Next.js and Tailwind CSS
- Wallet connection using wagmi
- Dental question input with response display
- Storage hash confirmation showing data is saved on 0G

### Backend (API)
- Server-side API route at `/api/chat` for AI inference
- Integration with OpenAI API for dental health responses
- 0G Storage integration via `@0glabs/0g-ts-sdk`
- Data stored in structured JSON format

### 0G Network Integration
- Uses `@0glabs/0g-ts-sdk` for storage operations
- Stores complete interaction records on 0G Storage
- Returns cryptographic hashes for verification
- Data format stored:
  ```json
  {
    "prompt": "<user question>",
    "response": "<ai answer>",
    "wallet": "<connected wallet address>",
    "timestamp": "<unix timestamp>"
  }
  ```

## How It Satisfies 0G dApp Requirements

1. **Blockchain Integration**: Uses 0G Network infrastructure for decentralized storage
2. **Decentralized Storage**: All data is stored on 0G Storage, ensuring permanence and availability
3. **Smart Contract Interaction**: Leverages 0G's EVM compatibility (though not directly used in this demo, infrastructure is in place)
4. **Real-World Use Case**: Provides valuable dental health information using AI
5. **Complete Flow**: End-to-end process from user input to decentralized storage

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   # .env.local
   OPENAI_API_KEY=your_openai_api_key
   WALLET_PRIVATE_KEY=your_wallet_private_key_for_storage
   EVM_RPC_URL=https://evmrpc-testnet.0g.ai
   ZGS_INDEXER_RPC_URL=https://indexer-storage-testnet-turbo.0g.ai
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key for dental health responses
- `WALLET_PRIVATE_KEY`: Private key for the wallet funding 0G Storage uploads
- `EVM_RPC_URL`: RPC URL for 0G Network (defaults to testnet)
- `ZGS_INDEXER_RPC_URL`: Indexer URL for 0G Storage (defaults to testnet)

## Tech Stack

- **Frontend**: Next.js 14+, React, TypeScript
- **Wallet**: wagmi, viem
- **AI**: OpenAI GPT-3.5-turbo
- **Storage**: 0G Network, @0glabs/0g-ts-sdk
- **Styling**: Tailwind CSS

## Usage

1. Connect your wallet to the 0G Galileo Testnet
2. Ask a dental health question in the text area
3. Click "Ask AI Assistant" to get a response
4. View the AI-generated response
5. See the confirmation that data was saved on 0G Storage with the storage hash