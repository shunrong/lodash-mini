/**
 * 字符串操作工具函数
 */

/**
 * 首字母大写
 * @param str 要处理的字符串
 * @returns 首字母大写的字符串
 */
export function capitalize(str: string): string {
  if (!str || typeof str !== 'string') return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * 转换为驼峰命名
 * @param str 要转换的字符串
 * @returns 驼峰命名的字符串
 */
export function camelCase(str: string): string {
  if (!str || typeof str !== 'string') return '';
  
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return index === 0 ? word.toLowerCase() : word.toUpperCase();
    })
    .replace(/\s+/g, '')
    .replace(/[-_]/g, '');
}

/**
 * 转换为短横线命名
 * @param str 要转换的字符串
 * @returns 短横线命名的字符串
 */
export function kebabCase(str: string): string {
  if (!str || typeof str !== 'string') return '';
  
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}
