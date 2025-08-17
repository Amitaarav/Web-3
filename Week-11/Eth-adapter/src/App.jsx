// import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import Wagmi from './viem/wagmi'
import { QueryClient, QueryClientProvider, useQueryClient, useQuery } from '@tanstack/react-query'
const queryClient = new QueryClient()
import Viem from './viem/Viem'
import './App.css'
//1. Create a getter funtion
// 2. Create a query client
// 3. Create provider
//4. Wrap the app in the provider
// async function getPosts() {
//     try {
//       const response = await fetch('https://jsonplaceholder.typicode.com/posts')
//       const data = await response.json()
//       return data
//     } catch (error) {
//       console.log(error)
//     }
//   }

// function App() {
//   return (
//     <div className="">
//       {/* <QueryClientProvider client={queryClient}>
//         <h1>Posts</h1>
//         <Posts />
//       </QueryClientProvider> */}
//       <Viem />
//     </div>
//   )
// } 

// function Posts() {
//   const queryClient = useQueryClient()
//   const {data, isLoading, error} = useQuery({queryKey:["posts"], queryFn:getPosts});
//   if (isLoading) return (
//     <div>Loading...</div>
//   )
//   if (error) return (
//     <div>Error</div>
//   )
//   return data.map(post => <div key={post.id}>{post.title}</div>)
// }

// export default App
import { useState } from 'react'
import { createPublicClient, http, getContract, publicActions } from "viem"
import { mainnet } from 'viem/chains'
// import { http } from 'viem/http'
//1. import public client
// 2. create client

const client = createPublicClient({
    chain: mainnet,
    transport: http() // How do you want to talk blockchain
})
// 3. define a function to get Balance


//4. Wrap the app in the provider

// const contract = getContract({address, abi, client: client})

// const [name, totalSupply, symbol, balance] = await Promise.all([
//   contract.read.name(),
//   contract.read.totalSupply(),
//   contract.read.symbol(),
//   contract.read.balanceOf([address])
// ])
function App() {
  // const [Balance, setBalance] = useState(null)
  // async function getBalance() {
  //   const res = await client.getBalance({address: '0x2627Dd762965eD827EE331E2c90231E27f69938f'})
  //   setBalance(res)
  //   return res
  // }
  return (
    <div className="">
      {/* <button onClick={getBalance} className="bg-blue-500">Get Balance</button>
      <br/>
      <p>
        {Balance}
      </p> */}
      <Wagmi/>
    </div>
  )
} 

export default App

