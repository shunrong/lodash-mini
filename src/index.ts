/**
 * lime-lodash-demo - 一个轻量级的工具函数库
 * 使用 esbuild 构建，支持多种模块格式
 */

// 导出所有工具函数
export { isArray, isObject, isString, isNumber, isFunction, isEmpty } from './utils/type-check';
export { debounce, throttle } from './utils/performance';
export { chunk, flatten, uniq, groupBy } from './utils/array';
export { pick, omit, merge } from './utils/object';
export { capitalize, camelCase, kebabCase } from './utils/string';

// 默认导出一个包含所有函数的对象
import * as typeCheck from './utils/type-check';
import * as performance from './utils/performance';
import * as array from './utils/array';
import * as object from './utils/object';
import * as string from './utils/string';

const limeLodash = {
  // 类型检查
  ...typeCheck,
  // 性能优化
  ...performance,
  // 数组操作
  ...array,
  // 对象操作
  ...object,
  // 字符串操作
  ...string,
};

export default limeLodash;
