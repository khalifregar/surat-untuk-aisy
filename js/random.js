function randomInRange([min, max]) {
  return min + Math.random() * (max - min);
}

function randomFrom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function times(count, factory) {
  return Array.from({ length: count }, (_, index) => factory(index));
}
