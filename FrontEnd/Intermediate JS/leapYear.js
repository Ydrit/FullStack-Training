function isLeap(year) {
    
    // First, check if the year is divisible by 4.
    // % gives us the remainder after division.
    // If the remainder is 0, the year is divisible by 4.
    if (year % 4 === 0) {
        
        // However, years divisible by 100 are normally NOT leap years.
        if (year % 100 === 0) {
            
            // There is one exception:
            // If the year is also divisible by 400, it IS a leap year.
            if (year % 400 === 0) {
                return "Leap year.";
            } else {
                return "Not leap year.";
            }
            
        } else {
            // Divisible by 4 but NOT by 100.
            // Therefore, it is a leap year.
            return "Leap year.";
        }
        
    } else {
        // If the year isn't divisible by 4,
        // it cannot be a leap year.
        return "Not leap year.";
    }
}