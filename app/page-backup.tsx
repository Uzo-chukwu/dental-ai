'use client'

import { useAccount, useConnect } from 'wagmi'
import { injected } from 'wagmi/connectors'

export default function Home() {
    const { address, isConnected } = useAccount()
    const { connect } = useConnect()

    return (
        <main style={{ padding: 40 }}>
            <h1>0G AI dApp Demo</h1>

            {!isConnected ? (
                <button
                    onClick={() => connect({ connector: injected() })}
                    style={{ padding: 10, marginTop: 20 }}
                >
                    Connect Wallet
                </button>
            ) : (
                <p style={{ marginTop: 20 }}>
                    Connected wallet: {address}
                </p>
            )}
        </main>
    )
}
