let age = 20;
let score = 85;
let weather = "sunny";

if (age < 18) {
  console.log("You are under 18");
} else if (age >= 18 && score >= 80) {
  console.log("Adult with a good score");
} else {
  console.log("Adult");
}

// another condition
if (weather === "sunny") {
  console.log("Go outside");
} else if (weather === "rain") {
  console.log("Take an umbrella");
} else {
  console.log("Stay home");
}

//What this shows
//if → checks first condition
//else if → checks more conditions
//else → runs if nothing matches
//&& → means AND (both must be true)
//=== → checks exact equality
