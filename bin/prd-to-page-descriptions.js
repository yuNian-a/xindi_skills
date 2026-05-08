#!/usr/bin/env node

const { installSkill, listSkills } = require('../lib/install');

const args = process.argv.slice(2);
const isGlobal = args.includes('--global') || args.includes('-g');
const filteredArgs = args.filter(a => a !== '--global' && a !== '-g');

async function main() {
  try {
    if (filteredArgs.length === 0 || filteredArgs[0] === 'help' || filteredArgs[0] === '--help' || filteredArgs[0] === '-h') {
      console.log(`
📦 PRD to Page Descriptions 安装工具

用法:
  npx prd-to-page-descriptions <command> [options]

命令:
  list                         列出所有可用的 skills
  install <skill-id>            安装到当前项目（.agents/skills/）
  install <skill-id> --global   安装到全局 Cursor（~/.cursor/skills/）
  help                         显示帮助信息

示例:
  npx prd-to-page-descriptions list
  npx prd-to-page-descriptions install prd-to-page-descriptions
  npx prd-to-page-descriptions install prd-to-page-descriptions --global
      `);
      return;
    }

    const command = filteredArgs[0];

    if (command === 'list') {
      await listSkills();
    } else if (command === 'install') {
      if (filteredArgs.length < 2) {
        console.error('❌ 错误: 请指定要安装的 skill ID');
        console.log('\n💡 使用 "npx prd-to-page-descriptions list" 查看可用的 skills');
        process.exit(1);
      }
      const skillId = filteredArgs[1];
      await installSkill(skillId, { global: isGlobal });
    } else {
      console.error(`❌ 未知命令: ${command}`);
      console.log('\n💡 使用 "npx prd-to-page-descriptions help" 查看帮助信息');
      process.exit(1);
    }
  } catch (error) {
    console.error(`\n❌ 错误: ${error.message}`);
    process.exit(1);
  }
}

main();
