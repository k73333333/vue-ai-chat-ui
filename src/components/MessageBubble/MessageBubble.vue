<template>
  <div class="vue-ai-message-bubble" :class="[role, { 'streaming': streaming }]">
    <div class="avatar assistant-avatar" v-if="role === 'assistant'">
      <slot name="assistant-avatar">🤖</slot>
    </div>
    
    <div class="content-wrapper">
      <div class="content markdown-body" v-html="renderedContent"></div>
      <div v-if="streaming" class="cursor"></div>
    </div>

    <div class="avatar user-avatar" v-if="role === 'user'">
      <slot name="user-avatar">👤</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import 'highlight.js/styles/github.css' 

// Initialize MarkdownIt
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
});

// Set highlight function separately to avoid circular reference in initializer
md.options.highlight = function (str: string, lang: string): string {
  if (lang && hljs.getLanguage(lang)) {
    try {
      return '<pre class="hljs"><code>' +
             hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
             '</code></pre>';
    } catch (__) {}
  }

  return '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + '</code></pre>';
}

interface Props {
  content: string
  role: 'user' | 'assistant' | 'system'
  streaming?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  streaming: false
})

const renderedContent = computed(() => {
  return md.render(props.content || '')
})
</script>

<style lang="scss" scoped>
.vue-ai-message-bubble {
  display: flex;
  margin-bottom: 16px;
  width: 100%;
  
  &.user {
    justify-content: flex-end;
    .content-wrapper {
      align-items: flex-end;
      .content {
        background-color: #409eff; // Element Plus primary color
        color: white;
        border-radius: 8px 0 8px 8px;
      }
    }
  }
  
  &.assistant {
    justify-content: flex-start;
    .content-wrapper {
      align-items: flex-start;
      .content {
        background-color: #f4f4f5; // Element Plus info-light-9
        color: #303133;
        border-radius: 0 8px 8px 8px;
      }
    }
  }

  .avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #e4e7ed;
    flex-shrink: 0;
    font-size: 16px;
  }
  
  .assistant-avatar {
    margin-right: 12px;
  }
  
  .user-avatar {
    margin-left: 12px;
    background-color: #c6e2ff;
  }

  .content-wrapper {
    display: flex;
    flex-direction: column;
    max-width: 80%;
    
    .content {
      padding: 10px 16px;
      font-size: 14px;
      line-height: 1.6;
      word-break: break-word;
      overflow-wrap: break-word;
      
      // Markdown styles override for user bubble (white text)
      :deep(a) {
        color: inherit;
        text-decoration: underline;
      }
      
      :deep(pre) {
        margin: 8px 0;
        padding: 12px;
        background-color: #282c34; // Dark background for code blocks
        border-radius: 4px;
        overflow-x: auto;
        color: #abb2bf;
        
        code {
          background-color: transparent;
          padding: 0;
          color: inherit;
        }
      }
      
      :deep(p) {
        margin: 0 0 8px 0;
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }
  
  .cursor {
    display: inline-block;
    width: 6px;
    height: 16px;
    background-color: #303133;
    animation: blink 1s infinite;
    margin-top: 4px;
  }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>
