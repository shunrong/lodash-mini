const esbuild = require('esbuild');
const path = require('path');
const fs = require('fs');

// 解析命令行参数
const args = process.argv.slice(2);
const isDev = args.includes('--dev');
const isWatch = args.includes('--watch');

// 确保 dist 目录存在
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// 基础构建配置
const baseConfig = {
  entryPoints: ['src/index.ts'],
  bundle: true,
  sourcemap: isDev,
  minify: !isDev,
  target: ['es2020'],
  tsconfig: 'tsconfig.json',
};

// 构建配置数组
const buildConfigs = [
  // ESM 格式
  {
    ...baseConfig,
    format: 'esm',
    outfile: 'dist/index.esm.js',
    platform: 'neutral',
  },
  // CommonJS 格式
  {
    ...baseConfig,
    format: 'cjs',
    outfile: 'dist/index.cjs.js',
    platform: 'node',
  },
  // IIFE 格式 (浏览器)
  {
    ...baseConfig,
    format: 'iife',
    outfile: 'dist/index.iife.js',
    globalName: 'LimeLodash',
    platform: 'browser',
  },
];

// 构建函数
async function build() {
  console.log('🚀 开始构建...\n');
  
  try {
    for (const config of buildConfigs) {
      const formatName = config.format.toUpperCase();
      console.log(`📦 构建 ${formatName} 格式...`);
      
      if (isWatch) {
        // 监听模式
        const context = await esbuild.context(config);
        await context.watch();
        console.log(`👀 ${formatName} 格式监听中...`);
      } else {
        // 一次性构建
        const result = await esbuild.build(config);
        
        if (result.errors.length > 0) {
          console.error(`❌ ${formatName} 构建失败:`, result.errors);
        } else {
          console.log(`✅ ${formatName} 构建成功 -> ${config.outfile}`);
        }
      }
    }
    
    if (!isWatch) {
      // 生成类型声明文件
      console.log('\n🔧 生成 TypeScript 类型声明文件...');
      await generateTypes();
      console.log('✅ 类型声明文件生成完成');
      
      // 显示构建统计信息
      await showBuildStats();
    } else {
      console.log('\n👀 监听模式已启动，文件变化时会自动重新构建...');
      console.log('按 Ctrl+C 退出监听模式');
    }
    
  } catch (error) {
    console.error('❌ 构建失败:', error);
    process.exit(1);
  }
}

// 生成类型声明文件
async function generateTypes() {
  const { spawn } = require('child_process');
  
  return new Promise((resolve, reject) => {
    const tsc = spawn('npx', ['tsc', '--emitDeclarationOnly'], {
      stdio: 'inherit',
      shell: true
    });
    
    tsc.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`TypeScript 编译失败，退出码: ${code}`));
      }
    });
  });
}

// 显示构建统计信息
async function showBuildStats() {
  console.log('\n📊 构建统计信息:');
  console.log('='.repeat(50));
  
  const files = [
    { name: 'ESM', path: 'dist/index.esm.js' },
    { name: 'CommonJS', path: 'dist/index.cjs.js' },
    { name: 'IIFE', path: 'dist/index.iife.js' },
    { name: 'Types', path: 'dist/index.d.ts' },
  ];
  
  for (const file of files) {
    const filePath = path.join(__dirname, file.path);
    if (fs.existsSync(filePath)) {
      const stats = fs.statSync(filePath);
      const size = (stats.size / 1024).toFixed(2);
      console.log(`${file.name.padEnd(10)} | ${file.path.padEnd(20)} | ${size} KB`);
    }
  }
  console.log('='.repeat(50));
}

// 错误处理
process.on('SIGINT', () => {
  console.log('\n👋 构建已取消');
  process.exit(0);
});

// 开始构建
build().catch(console.error);
