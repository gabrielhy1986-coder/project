module.exports = {
  root: true,

  env: {
    browser: true,
    node: true,
    es2021: true
  },

  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
    '@vue/typescript/recommended'
  ],

  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module'
  },

  globals: {
    defineProps: 'readonly',
    defineEmits: 'readonly',
    defineExpose: 'readonly',
    withDefaults: 'readonly'
  },

  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',

    'no-undef': 'off',
    'vue/multi-word-component-names': 'off',
    'vue/no-unused-vars': 'off',
    'vue/require-default-prop': 'off',
    'vue/no-v-model-argument': 'off',

    // ⭐ SOLUCIÓN DEL ERROR
    'vue/no-setup-props-destructure': 'off'
  }
}
