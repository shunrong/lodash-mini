/**
 * 测试 @hilime/lodash-mini 构建产物的功能
 */

const path = require('path');

// 测试不同格式的构建产物
async function testBuilds() {
  console.log('🧪 开始测试构建产物...\n');
  
  // 测试 CommonJS 格式
  console.log('📦 测试 CommonJS 格式:');
  try {
    const cjsLib = require('../dist/index.cjs.js');
    testFunctions(cjsLib, 'CommonJS');
  } catch (error) {
    console.error('❌ CommonJS 测试失败:', error.message);
  }
  
  // 测试 ESM 格式 (通过动态导入)
  console.log('\n📦 测试 ESM 格式:');
  try {
    const esmLib = await import('../dist/index.esm.js');
    testFunctions(esmLib, 'ESM');
  } catch (error) {
    console.error('❌ ESM 测试失败:', error.message);
  }
  
  // 显示文件大小信息
  console.log('\n📊 文件大小信息:');
  showFileSizes();
}

// 测试函数功能
function testFunctions(lib, format) {
  const tests = [
    // 类型检查测试
    {
      name: 'isArray',
      fn: () => lib.isArray([1, 2, 3]) === true && lib.isArray('hello') === false,
    },
    {
      name: 'isObject',
      fn: () => lib.isObject({}) === true && lib.isObject([]) === false,
    },
    {
      name: 'isEmpty',
      fn: () => lib.isEmpty([]) === true && lib.isEmpty([1]) === false,
    },
    
    // 数组操作测试
    {
      name: 'chunk',
      fn: () => {
        const result = lib.chunk([1, 2, 3, 4, 5], 2);
        return JSON.stringify(result) === JSON.stringify([[1, 2], [3, 4], [5]]);
      },
    },
    {
      name: 'flatten',
      fn: () => {
        const result = lib.flatten([1, [2, 3], [4, [5]]]);
        return JSON.stringify(result) === JSON.stringify([1, 2, 3, 4, 5]);
      },
    },
    {
      name: 'uniq',
      fn: () => {
        const result = lib.uniq([1, 2, 2, 3, 3, 3]);
        return JSON.stringify(result) === JSON.stringify([1, 2, 3]);
      },
    },
    
    // 对象操作测试
    {
      name: 'pick',
      fn: () => {
        const result = lib.pick({ a: 1, b: 2, c: 3 }, ['a', 'c']);
        return JSON.stringify(result) === JSON.stringify({ a: 1, c: 3 });
      },
    },
    {
      name: 'omit',
      fn: () => {
        const result = lib.omit({ a: 1, b: 2, c: 3 }, ['b']);
        return JSON.stringify(result) === JSON.stringify({ a: 1, c: 3 });
      },
    },
    
    // 字符串操作测试
    {
      name: 'capitalize',
      fn: () => lib.capitalize('hello') === 'Hello',
    },
    {
      name: 'camelCase',
      fn: () => lib.camelCase('hello-world') === 'helloWorld',
    },
    {
      name: 'kebabCase',
      fn: () => lib.kebabCase('helloWorld') === 'hello-world',
    },
  ];
  
  let passed = 0;
  let failed = 0;
  
  for (const test of tests) {
    try {
      if (test.fn()) {
        console.log(`  ✅ ${test.name}`);
        passed++;
      } else {
        console.log(`  ❌ ${test.name} - 测试失败`);
        failed++;
      }
    } catch (error) {
      console.log(`  ❌ ${test.name} - 错误: ${error.message}`);
      failed++;
    }
  }
  
  console.log(`\n${format} 测试结果: ${passed} 通过, ${failed} 失败`);
}

// 显示文件大小
function showFileSizes() {
  const fs = require('fs');
  const files = [
    'dist/index.esm.js',
    'dist/index.cjs.js', 
    'dist/index.iife.js',
    'dist/index.d.ts',
  ];
  
  for (const file of files) {
    if (fs.existsSync(file)) {
      const stats = fs.statSync(file);
      const size = (stats.size / 1024).toFixed(2);
      console.log(`  ${path.basename(file).padEnd(15)} - ${size} KB`);
    }
  }
}

// 运行测试
testBuilds().catch(console.error);
