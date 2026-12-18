function getDay(dayNumber) {
  switch (dayNumber) {
    case 1:
      return "Saturday";
    case 2:
      return "Sunday";
    case 3:
      return "Monday";
    default:
      return "Unknown day";
  }
}

console.log(getDay(1));
console.log(getDay(3));
console.log(getDay(9));