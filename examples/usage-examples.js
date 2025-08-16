/**
 * @hilime/lodash-mini 使用示例
 */

// CommonJS 用法示例
const limeLodash = require('../dist/index.cjs.js');

console.log('🎯 @hilime/lodash-mini 使用示例\n');

// 1. 类型检查示例
console.log('1️⃣ 类型检查:');
console.log('isArray([1,2,3]):', limeLodash.isArray([1, 2, 3]));
console.log('isObject({a:1}):', limeLodash.isObject({ a: 1 }));
console.log('isEmpty([]):', limeLodash.isEmpty([]));
console.log('isEmpty([1]):', limeLodash.isEmpty([1]));

// 2. 数组操作示例
console.log('\n2️⃣ 数组操作:');
const numbers = [1, 2, 3, 4, 5, 6];
console.log('原数组:', numbers);
console.log('chunk(2):', limeLodash.chunk(numbers, 2));
console.log('chunk(3):', limeLodash.chunk(numbers, 3));

const nested = [1, [2, 3], [4, [5, 6]]];
console.log('嵌套数组:', nested);
console.log('flatten:', limeLodash.flatten(nested));

const duplicates = [1, 2, 2, 3, 3, 3, 4];
console.log('重复数组:', duplicates);
console.log('uniq:', limeLodash.uniq(duplicates));

const people = [
  { name: 'Alice', age: 30 },
  { name: 'Bob', age: 25 },
  { name: 'Charlie', age: 30 },
];
console.log('按年龄分组:', limeLodash.groupBy(people, person => person.age));

// 3. 对象操作示例
console.log('\n3️⃣ 对象操作:');
const person = { name: 'Alice', age: 30, city: 'Beijing', job: 'Engineer' };
console.log('原对象:', person);
console.log('pick([name, age]):', limeLodash.pick(person, ['name', 'age']));
console.log('omit([city, job]):', limeLodash.omit(person, ['city', 'job']));

const obj1 = { a: 1, b: { x: 1, y: 2 } };
const obj2 = { b: { y: 3, z: 4 }, c: 3 };
console.log('merge 示例:');
console.log('obj1:', obj1);
console.log('obj2:', obj2);
console.log('merged:', limeLodash.merge(obj1, obj2));

// 4. 字符串操作示例
console.log('\n4️⃣ 字符串操作:');
const strings = ['hello world', 'hello-world', 'helloWorld', 'Hello_World'];
strings.forEach(str => {
  console.log(`"${str}":`);
  console.log(`  capitalize: "${limeLodash.capitalize(str)}"`);
  console.log(`  camelCase:  "${limeLodash.camelCase(str)}"`);
  console.log(`  kebabCase:  "${limeLodash.kebabCase(str)}"`);
  console.log('');
});

// 5. 性能工具示例
console.log('5️⃣ 性能工具示例:');

// 防抖示例
let debounceCount = 0;
const debouncedFn = limeLodash.debounce(() => {
  debounceCount++;
  console.log(`防抖函数执行第 ${debounceCount} 次`);
}, 1000);

console.log('连续调用防抖函数（1秒内只会执行一次）:');
debouncedFn();
debouncedFn();
debouncedFn();

// 节流示例
let throttleCount = 0;
const throttledFn = limeLodash.throttle(() => {
  throttleCount++;
  console.log(`节流函数执行第 ${throttleCount} 次`);
}, 1000);

console.log('连续调用节流函数（每秒最多执行一次）:');
throttledFn();
setTimeout(() => throttledFn(), 500);
setTimeout(() => throttledFn(), 1500);

console.log('\n🎉 示例运行完成！');
