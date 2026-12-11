function increment(value) {
  return value + 1;
}

function decrement(value) {
  return value > 0 ? value - 1 : 0;
}

if (typeof module !== "undefined") {
  module.exports = { increment, decrement };
}
