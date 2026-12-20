# open-pos-engine

Integer money totals, line discounts and tax rounding.

**Developer preview · MIT**

Use integer minor units in one currency. Subtract a fixed discount per line before adding exclusive tax in basis points. Round half up per line. This calculator does not settle payments or implement fiscal compliance.

## Example

```js
import {total} from './src/index.mjs';
const cart = [{price:250, quantity:2, discount:100, taxBps:1900}];
console.log(total(cart), {subtotal:400,tax:76,due:476});
```

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
