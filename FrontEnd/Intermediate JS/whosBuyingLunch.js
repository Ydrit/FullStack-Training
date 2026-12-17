function whosPaying(names) {
    
    // Generate a random number between 0 and the length of the array
    var randomIndex = Math.floor(Math.random() * names.length);
    
    // Get the name at that random position
    var randomName = names[randomIndex];
    
    // Return the required sentence
    return randomName + " is going to buy lunch today!";
  
}