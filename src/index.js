
export function capitalize(string){
    return string[0].toUpperCase() + string.slice(1)
}

export function reverseString(string){
    const array = string.split("") 
    return array.reverse().join("")
}

export const calculator = {
    add : (a,b) => a+b,
    subtract : (a,b) => a-b,
    multiply : (a,b) => a*b,
    divide : (a,b) => a/b
}

export function caesarCipher(string,shiftFactor=3){
    let encryptedArray = []
    const array = string.split("")
    array.forEach((char)=> {
        if(/[a-zA-Z]/.test(char)){   
            let encryptCharCode = char.charCodeAt() + shiftFactor;
            if (encryptCharCode > 122){
                encryptCharCode -= 26
            }
            const encryptChar = String.fromCharCode(encryptCharCode)
            encryptedArray.push(encryptChar)
        }
        else{
            encryptedArray.push(char)
        }
    })
    const encryptedString = encryptedArray.join("")
    return encryptedString
}

export function analyzeArray(array){

    const average = array.reduce((sum,value)=>sum+value,0)/array.length
    const min = Math.min(...array)
    const max = Math.max(...array)
    const length = array.length

    return {
        average,
        min,
        max,
        length
    }

}
