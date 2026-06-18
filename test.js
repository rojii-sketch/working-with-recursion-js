const decimalToBinary = (input) => {
  const num = 118
  if(num === 0){
    return ""
  }
    return decimalToBinary(Math.floor(num / 2)) + (num % 2).toString()
  
};
console.log(decimalToBinary())