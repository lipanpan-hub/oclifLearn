import {includeIgnoreFile} from '@eslint/compat'
import oclif from 'eslint-config-oclif'
import prettier from 'eslint-config-prettier'
import globals from 'globals'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const gitignorePath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '.gitignore')

export default [
  includeIgnoreFile(gitignorePath),
  ...oclif,
  prettier,
  {
    // 禁用纯风格偏好的排序规则，无实际代码质量价值
    rules: {
      'perfectionist/sort-objects': 'off',
      'perfectionist/sort-classes': 'off',
      'perfectionist/sort-jsx-props': 'off',
      'perfectionist/sort-interfaces': 'off',
      'perfectionist/sort-imports': 'off',
      'perfectionist/sort-union-types': 'off',
      'perfectionist/sort-object-types': 'off',
      'perfectionist/sort-named-imports': 'off',
      'perfectionist/sort-array-includes': 'off',
      'perfectionist/sort-switch-case': 'off',
      'perfectionist/sort-enums': 'off',
      '@stylistic/lines-between-class-members': 'off',
      '@stylistic/padding-line-between-statements': 'off',
      'unicorn/filename-case': 'off',
      'unicorn/prefer-ternary': 'off',
      'unicorn/no-array-reduce': 'off',
      'unicorn/no-negated-condition': 'off',
      'unicorn/prefer-global-this': 'off',
      'unicorn/prefer-query-selector': 'off',
      'unicorn/import-style': 'off',
      'no-await-in-loop': 'off',
      'no-bitwise': 'off',
      complexity: 'off',
      'max-depth': 'off',
      'max-params': 'off',
      // fetch/Headers 在 Node 18 已可用，与 engines 声明一致，此规则误报
      'n/no-unsupported-features/node-builtins': 'off',
    },
  },
  {
    // webdemo 为浏览器端演示代码，需要 browser 全局变量与宽松的测试类型
    files: ['src/webdemo/**/*.{ts,tsx}'],
    languageOptions: {
      globals: {...globals.browser},
    },
    rules: {
      'no-undef': 'off',
    },
  },
  {
    // 测试代码与类型声明文件允许 any；.d.ts 的空对象类型是标准 shim 占位写法
    files: ['test/**/*.ts', '**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  },
]
