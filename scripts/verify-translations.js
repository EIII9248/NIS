const fs = require('fs');
const path = require('path');

console.log('🔍 翻译文件验证');
console.log('');

// 检查翻译文件是否存在
const zhPath = path.join(__dirname, '../public/locales/zh/common.json');
const enPath = path.join(__dirname, '../public/locales/en/common.json');

console.log('📁 检查翻译文件：');
console.log(`中文翻译文件: ${fs.existsSync(zhPath) ? '✅ 存在' : '❌ 不存在'}`);
console.log(`英文翻译文件: ${fs.existsSync(enPath) ? '✅ 存在' : '❌ 不存在'}`);

if (fs.existsSync(zhPath)) {
  try {
    const zhData = JSON.parse(fs.readFileSync(zhPath, 'utf8'));
    console.log(`中文翻译键数量: ${Object.keys(zhData).length}`);
    
    // 检查关键翻译键
    const keyChecks = [
      'nav.home',
      'forum.title',
      'profile.title',
      'admission.title',
      'parent_communication.title',
      'schools.title',
      'announcements.title'
    ];
    
    console.log('\n🔑 检查关键翻译键：');
    keyChecks.forEach(key => {
      const keys = key.split('.');
      let value = zhData;
      for (const k of keys) {
        value = value?.[k];
      }
      console.log(`${key}: ${value ? '✅ 存在' : '❌ 缺失'}`);
    });
    
    // 检查公告翻译
    console.log('\n📢 检查公告翻译：');
    const announcementKeys = [
      'announcements.title',
      'announcements.create_announcement',
      'announcements.new_announcement',
      'announcements.announcement_title',
      'announcements.announcement_content',
      'announcements.no_announcements'
    ];
    
    announcementKeys.forEach(key => {
      const keys = key.split('.');
      let value = zhData;
      for (const k of keys) {
        value = value?.[k];
      }
      console.log(`${key}: ${value ? '✅ 存在' : '❌ 缺失'}`);
    });
    
  } catch (error) {
    console.log('❌ 中文翻译文件解析失败:', error.message);
  }
}

console.log('\n🎯 语言切换测试建议：');
console.log('1. 清除浏览器缓存 (Ctrl+Shift+R)');
console.log('2. 清除localStorage中的language设置');
console.log('3. 重新启动开发服务器');
console.log('4. 测试语言切换器功能');
console.log('');
console.log('🔧 如果问题持续存在，请检查：');
console.log('- 浏览器控制台是否有错误信息');
console.log('- 网络请求是否成功加载翻译文件');
console.log('- LanguageContext是否正确初始化'); 