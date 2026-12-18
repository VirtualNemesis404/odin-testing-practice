import { capitalize,reverseString,calculator,caesarCipher,analyzeArray } from "./index.js";

test("String Capitalize",()=>{
    expect(capitalize("hello")).toBe("Hello")
})

test("Reverse String",()=>{
    expect(reverseString("hello")).toBe("olleh")
})

test("Calculator Add",()=>{
    expect(calculator.add(2,3)).toBe(5)
})
test("Calculator Subtract",()=>{
    expect(calculator.subtract(5,3)).toBe(2)
})
test("Calculator Multiply",()=>{
    expect(calculator.multiply(2,3)).toBe(6)
})
test("Calculator Divide",()=>{
    expect(calculator.divide(4,2)).toBe(2)
})

test("Caesar Cipher",()=>{
    expect(caesarCipher("xyz",3)).toBe("abc")
})

test("Caesar Cipher",()=>{
    expect(caesarCipher("HeLLo",3)).toBe("KhOOr")
})

test("Caesar Cipher",()=>{
    expect(caesarCipher("Hello, World!",3)).toBe("Khoor, Zruog!")
})

test("Analyze Array",()=>{
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
        })
})