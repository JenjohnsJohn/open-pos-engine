import assert from 'node:assert/strict';
import {total} from './src/index.mjs';
const cart = [{price:250, quantity:2, discount:100, taxBps:1900}];
assert.deepEqual(total(cart), {subtotal:400,tax:76,due:476});
// boundaries
assert.equal(total([{price:5,taxBps:1000}]).tax,1);
assert.equal(total([]).due,0);
for (const line of [{price:-1},{price:1,discount:2},{price:0.1},{price:1,quantity:0},{price:Number.MAX_SAFE_INTEGER,quantity:2}])
  assert.throws(()=>total([line]), RangeError);
