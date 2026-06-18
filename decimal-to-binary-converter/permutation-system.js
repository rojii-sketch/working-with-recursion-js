function permuteString(str, prefix = "", results = []) {
  // 1. Base Case: If the remaining string is empty, we found a complete permutation
  if (str.length === 0) {
    results.push(prefix);
    return results;
  }

  // 2. Iterate over each character in the remaining input string
  for (let i = 0; i < str.length; i++) {
    // Pick the current character to add to our prefix
    const currentChar = str[i];
    
    // Remove the current character from the string to get the "rest" of the string
    const remainingStr = str.slice(0, i) + str.slice(i + 1);
    
    // Recursively call the function with the updated string and expanded prefix
    permuteString(remainingStr, prefix + currentChar, results);
  }

  // 3. Before returning, filter the results array to remove any duplicates
  const uniqueResults = [...new Set(results)];

  // 4. Return the final unique results array
  return uniqueResults;
}

// Example usage:
console.log(permuteString("cat")); 
// Output: [ 'cat', 'cta', 'act', 'atc', 'tac', 'tca' ]