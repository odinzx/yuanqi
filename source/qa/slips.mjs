import { receiptBook } from '../src/leaf/receipts.js'
import assert from 'node:assert/strict'
const [wait, twice, again, six] = [0, 1, 2, 3].map(receiptBook)
assert.equal(wait.mark, null)
assert.equal(wait.value, null)
assert.deepEqual(
  [twice, again, six].map((x) => [x.paid, x.people.length, x.n, x.mark]),
  [
    [5, 5, 0.5, 0],
    [6, 5, 0.5, 0],
    [6, 6, 0.6, 0.4]
  ]
)
assert.deepEqual(again.value, twice.value)
assert.equal(six.value.value.toFixed(2), '2877.30')
assert.equal(again.value.value.toFixed(2), '1928.71')
assert.equal((six.value.value - again.value.value).toFixed(2), '948.59')
assert(Math.abs(six.value.value / again.value.value - Math.exp(0.4)) < 1e-10)
console.log('Unresolved, duplicate, additional purchase, 6th buyer OK')
