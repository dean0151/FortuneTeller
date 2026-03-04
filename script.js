console.clear();

const fortune1 = "It's gonna rain.";
const fortune2 = "You're gonna be late for work.";
const fortune3 = "Coffee shop's closed.";
const fortune4 = "Buses are on strike.";
const fortune5 = "You're gonna sleep like a baby.";

const randomNumber = Math.floor(Math.random() * 5) +1;

let selectedFortune;

if (randomNumber === 1) {
  selectedFortune = fortune1
}

if (randomNumber === 2) {
  selectedFortune = fortune2
}

if (randomNumber === 3) {
  selectedFortune = fortune3
}

if (randomNumber === 4) {
  selectedFortune = fortune4
} 

if (randomNumber === 5) {
  selectedFortune = fortune5
}

console.log(selectedFortune); 