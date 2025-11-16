import { createAppKit } from '@reown/appkit/react'
import { BinanceSmartChain } from '@reown/appkit/networks'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'

// 1. Get project ID from Reown Cloud
const projectId = 'a351ab9966eb23e9b013f6b0cc009dfd'

// 2. Set up Wagmi adapter
export const wagmiAdapter = new WagmiAdapter({
  networks: [BinanceSmartChain],
  projectId,
  ssr: true
})

// 3. Create AppKit
export const appKit = createAppKit({
  adapters: [wagmiAdapter],
  networks: [BinanceSmartChain],
  projectId,
  metadata: {
    name: 'BNB Research Commons',
    description: 'Autonomous Research Funding System',
    url: 'https://bnb-research-commons.com',
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  features: {
    analytics: true
  }
})
