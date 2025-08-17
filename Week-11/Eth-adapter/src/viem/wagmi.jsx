import { http, createConfig, WagmiProvider, useConnect, useAccount, useBalance, useSendTransaction} from "wagmi"
import { mainnet } from "wagmi/chains";
import { injected } from "wagmi/connectors";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient()

export const config = createConfig({
    chains: [mainnet],
    connectors:[
        injected(),
    ],
    transports:{
        [mainnet.id]: http(),
    }
})

function MyAddress(){
    const {address} = useAccount()
    const balance = useBalance({address})
    return (
        <div className="text-gray-500">
            <h2>Address: {address}</h2>
            <h2>Balance: {balance?.data?.formatted}</h2>
            
        </div>
    )
}
function Wagmi(){
    return (
        <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
            <WalletConnector/>
            <EthSend/>
            <MyAddress/>
        </QueryClientProvider>
        </WagmiProvider>
    )
}

function WalletConnector(){
    const {connectors, connect} = useConnect();

    console.log(connectors)

    return(
        <div className="flex gap-2 m-4 ml-20">
            {connectors.map((connector) => (
                <button key={connector.id} onClick={() => connect({ connector })} className="bg-blue-800 p-1.5 hover:cursor-pointer hover:bg-blue-600 hover:scale-105 text-white font-semibold rounded-md gap-2">
                    {connector.name}
                </button>
            ))}
        </div>
    )
    
}

function EthSend(){
    const { data: hash, sendTransaction } = useSendTransaction();

    function sendEth(){
        sendTransaction({
            to: document.getElementById('address').value,
            value: "1000000000000000000",
        })
    }
    return (
        <div className="flex flex-col gap-2 justify-center items-center p-4 m-4 bg-black">
                <label htmlFor="address" className="font-semibold text-2xl text-gray-100">Address</label>
                <input id="address" type="text" placeholder="Enter Address" className="mr-2 border-2 text-center bg-gray-50 rounded-sm p-2" />
                <button type="" className="bg-blue-800 p-1 text-white font-semibold rounded-md" onClick={sendEth}>Send 0.1 ETH</button>
                {hash}
        </div>
    )
}

export default Wagmi;

// interacting with a contract
   // read only function
   // write functions
   // write functions payable