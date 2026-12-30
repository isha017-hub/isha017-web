console.log('1. Synchronous start');

setTimeout(() => console.log('4. setTimeout callback'), 0);
setImmediate(() => console.log('5. setImmediate callback'));
process.nextTick(() => console.log('3. process.nextTick callback'));

Promise.resolve().then(() => console.log('2. Promise microtask'));
console.log('1. Synchronous end');
