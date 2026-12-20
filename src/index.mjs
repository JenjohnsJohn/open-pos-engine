function integer(n, min=0, max=Number.MAX_SAFE_INTEGER) {
  if (!Number.isSafeInteger(n) || n < min || n > max) throw RangeError('invalid amount');
  return n;
}
export function total(lines) {
  let subtotal = 0, tax = 0;
  for (const {price, quantity=1, discount=0, taxBps=0} of lines) {
    const gross = integer(integer(price) * integer(quantity,1));
    const net = gross - integer(discount,0,gross);
    const numerator = BigInt(net) * BigInt(integer(taxBps,0,10000));
    subtotal = integer(subtotal + net);
    tax = integer(tax + Number((numerator + 5000n) / 10000n));
  }
  return {subtotal, tax, due:integer(subtotal + tax)};
}
