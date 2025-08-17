import { WalletDisconnectButton, WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import './App.css'
import { TokenLaunchpad } from './components/TokenLaunchpad'
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
function App() {
  return (
    <div
    id='body'
    style={{
      display: "width: 100vw",
       }}>
        <ConnectionProvider endpoint='https://api.devnet.solana.com'>
        <WalletProvider wallets={[]} autoConnect>
          <WalletModalProvider>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: 20
            }}>
                  <WalletMultiButton />
                  <WalletDisconnectButton />
            </div>
            
            <TokenLaunchpad></TokenLaunchpad>
          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </div>
  )
}

export default App
