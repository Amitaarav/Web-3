import { createPublicClient, http } from "viem"
import { mainnet } from 'viem/chains'
// import { http } from 'viem/http'
//1. import public client
// 2. create client

const client = createPublicClient({
    chain: mainnet,
    transport: http() // How do you want to talk blockchain
})
// 3. define a function to get Balance

async function getBalance() {
    const res = await client.getBalance({address: '0xc98D0677681A3542755a626da38Ff91AB6a1Ad8E'})
    return res.toLocaleString()
}
//4. Wrap the app in the provider

function Viem() {
  return (
    <div className="flex">
      <button onClick={getBalance} className="bg-blue-500">Get Balance</button>
    </div>
  )
} 

export default Viem
