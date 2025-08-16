/**
 * 数组操作工具函数
 */

/**
 * 将数组分割成指定大小的块
 * @param array 要分割的数组
 * @param size 每块的大小
 * @returns 分割后的二维数组
 */
export function chunk<T>(array: T[], size: number): T[][] {
  if (!Array.isArray(array) || size <= 0) return [];
  
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

/**
 * 展平数组
 * @param array 要展平的数组
 * @returns 展平后的数组
 */
export function flatten<T>(array: (T | T[])[]): T[] {
  const result: T[] = [];
  
  for (const item of array) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  
  return result;
}

/**
 * 数组去重
 * @param array 要去重的数组
 * @returns 去重后的数组
 */
export function uniq<T>(array: T[]): T[] {
  return [...new Set(array)];
}

/**
 * 根据指定函数对数组元素进行分组
 * @param array 要分组的数组
 * @param keyFn 生成分组键的函数
 * @returns 分组后的对象
 */
export function groupBy<T, K extends string | number | symbol>(
  array: T[],
  keyFn: (item: T) => K
): Record<K, T[]> {
  const result = {} as Record<K, T[]>;
  
  for (const item of array) {
    const key = keyFn(item);
    if (!result[key]) {
      result[key] = [];
    }
    result[key].push(item);
  }
  
  return result;
}
