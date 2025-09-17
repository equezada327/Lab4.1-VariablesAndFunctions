function formatFullName(firstName, lastName) {      
  if (!firstName || !lastName) {                    
    return "Invalid name input.";                  
  }

   const capFirst =                                 
    firstName.charAt(0).toUpperCase() +             
    firstName.slice(1).toLowerCase();              

   const capLast =
    lastName.charAt(0).toUpperCase() +
    lastName.slice(1).toLowerCase();

  
  
    return `${capLast}, ${capFirst}`;                 
}



// Task 2
console.log(formatFullName("Han", "Solo"));        

function calculateTotalCost(price, quantity, taxRate) {     
  if (                                                       
    typeof price !== "number" || isNaN(price) ||            
    typeof quantity !== "number" || isNaN(quantity) ||
    typeof taxRate !== "number" || isNaN(taxRate)
  ) {
    return "Invalid input.";                                
  }


  const subtotal = price * quantity;                        
  const total = subtotal * (1 + taxRate);                   



  const rounded = Math.round(total * 100) / 100;            
  return rounded;                                           
}


console.log(calculateTotalCost(10, 2, 0.1));   

console.log(calculateTotalCost(50, 1, 0.08));  

console.log(calculateTotalCost("x", 2, 0.1));  

// Task 3

function checkEligibility(age, isEmployed) {
  if (typeof age !== "number" || isNaN(age) || typeof isEmployed !== "boolean") {
    return "Invalid input.";
  }

  if (age > 18 && isEmployed) {
    return "You are eligible for the program.";
  } else if (age > 18 && !isEmployed) {
    return "You are conditionally eligible for the program.";
  } else {
    return "You are not eligible for the program.";
  }
}

// Task 4
function calculateTotalCostWithDiscount(price, quantity, taxRate, discount = 0) {  

  if (                                                                            
    typeof price !== "number" || isNaN(price) ||  

    typeof quantity !== "number" || isNaN(quantity) ||

    typeof taxRate !== "number" || isNaN(taxRate) ||

    typeof discount !== "number" || isNaN(discount)
  )
  
  {
    return "Invalid input.";                                                       
  }

  const total = subtotal * (1 + taxRate);                                          

  const rounded = Math.round(total * 100) / 100;                                   
  return rounded;                                                                  
}