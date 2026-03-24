export function generateHistory(basePrice, points = 60) {
  const history = [];
  let price = basePrice * (0.92 + Math.random() * 0.08);
  for (let i = 0; i < points; i++) {
    price += (Math.random() - 0.49) * basePrice * 0.004;
    price = Math.max(price, basePrice * 0.8);
    history.push(parseFloat(price.toFixed(2)));
  }
  return history;
}