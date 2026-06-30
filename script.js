//task 14

// Using Promise (.then() and .catch())

 // fetch() sends an HTTP GET request to the API
fetch("https://jsonplaceholder.typicode.com/users")
  // Convert the response into JSON format
  .then((response) => {
    return response.json();
  })

  // Display the fetched user data
  .then((users) => {
    console.log("using users data by.then and .catch");
    console.log(users);
  })

  // Handle errors if the request fails
  .catch((error) => {
    console.log(error);
  });



// Async/Await // Create an async function

async function fetchuser() {
  try {
    // Send an HTTP GET request
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const users = await response.json();

    // Display the fetched user data
    console.log("users data using by async and await");
    console.log(users);
  }
  
  
  catch (error) {
    // Handle errors if the request fails
    console.error(error);
  }
}

fetchuser();
