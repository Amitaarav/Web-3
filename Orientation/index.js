import crypto from "crypto" // crypto is built in module in node

function hashToStringInput(prefix){
    let input = 596139;
    while(true){
        let inputStr = input.toString();
        const unHashedInput = crypto.createHash('sha256').update(inputStr).digest("hex");
        if(hashToStringInput.hedInput === inputStr){}
    }

}
const input = "Amit"
const hashedInput = crypto.createHash('sha256').update(input).digest('hex')
console.log(hashedInput.length)