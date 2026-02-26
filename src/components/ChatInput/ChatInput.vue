<template>
  <div class="vue-ai-chat-input" :class="{ 'is-disabled': disabled }">
    <div class="input-container">
      <div v-if="allowFile" class="tool-bar">
        <button class="tool-btn" @click="triggerFileSelect" title="Upload File">
          <svg viewBox="0 0 1024 1024" width="16" height="16">
            <path d="M576 128v288h288v480H160V128h416z m-32-64H128a32 32 0 0 0-32 32v832a32 32 0 0 0 32 32h768a32 32 0 0 0 32-32V384L608 64z" fill="currentColor"/>
          </svg>
        </button>
        <input type="file" ref="fileInput" @change="handleFileChange" style="display: none" />
        <span v-if="selectedFile" class="file-name">{{ selectedFile.name }} <span class="remove-file" @click.stop="clearFile">×</span></span>
      </div>

      <div class="textarea-wrapper">
        <textarea
          ref="textareaRef"
          v-model="inputValue"
          :placeholder="placeholder"
          :rows="rows"
          class="input-inner"
          @keydown="handleKeydown"
          @input="autoResize"
        ></textarea>
        
        <div class="send-action">
           <button class="send-btn" @click="handleSend" :disabled="(!inputValue.trim() && !selectedFile) || disabled">
             <span v-if="!loading">Send</span>
             <span v-else>...</span>
           </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  placeholder: {
    type: String,
    default: 'Type a message...'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  allowFile: {
    type: Boolean,
    default: true
  },
  allowMultiline: {
    type: Boolean,
    default: true
  },
  rows: {
    type: Number,
    default: 2
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['send', 'file-change'])

const inputValue = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)

const autoResize = () => {
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = textareaRef.value.scrollHeight + 'px'
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    if (!props.allowMultiline) {
      e.preventDefault()
      handleSend()
      return
    }
    
    // If multiline is allowed
    if (e.ctrlKey || e.metaKey) {
       // Ctrl+Enter to send
       e.preventDefault()
       handleSend()
    } else if (!e.shiftKey) {
      // Enter to send (if configured)
      // Usually Enter sends, Shift+Enter new line. 
      // Let's assume Enter sends by default unless prop says otherwise?
      // User said: "Enter sends" (回车发送)
      e.preventDefault()
      handleSend()
    }
    // Shift+Enter will just do default newline
  }
}

const handleSend = () => {
  if ((!inputValue.value.trim() && !selectedFile.value) || props.disabled || props.loading) return
  
  emit('send', {
    text: inputValue.value,
    file: selectedFile.value
  })
  
  inputValue.value = ''
  selectedFile.value = null
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
  }
}

const triggerFileSelect = () => {
  fileInput.value?.click()
}

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0] || null
    emit('file-change', selectedFile.value)
  }
}

const clearFile = () => {
  selectedFile.value = null
  if (fileInput.value) fileInput.value.value = ''
}

watch(() => props.rows, () => {
  nextTick(autoResize)
})
</script>

<style lang="scss" scoped>
.vue-ai-chat-input {
  width: 100%;
  background: #fff;
  border-top: 1px solid #dcdfe6;
  padding: 10px 20px;
  box-sizing: border-box;
  
  &.is-disabled {
    opacity: 0.6;
    pointer-events: none;
  }

  .input-container {
    display: flex;
    flex-direction: column;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    padding: 8px;
    background-color: #fff;
    transition: border-color 0.2s;
    
    &:focus-within {
      border-color: #409eff;
    }
  }

  .tool-bar {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    padding-bottom: 8px;
    border-bottom: 1px solid #ebeef5;
    
    .tool-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: #606266;
      padding: 4px;
      border-radius: 4px;
      &:hover {
        background-color: #f5f7fa;
        color: #409eff;
      }
    }
    
    .file-name {
      font-size: 12px;
      color: #606266;
      margin-left: 8px;
      background: #f4f4f5;
      padding: 2px 6px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      
      .remove-file {
        margin-left: 4px;
        cursor: pointer;
        color: #909399;
        &:hover {
          color: #f56c6c;
        }
      }
    }
  }

  .textarea-wrapper {
    display: flex;
    align-items: flex-end;
    
    .input-inner {
      flex: 1;
      border: none;
      resize: none;
      outline: none;
      font-family: inherit;
      font-size: 14px;
      line-height: 1.5;
      color: #606266;
      padding: 0;
      min-height: 24px;
      max-height: 150px;
      overflow-y: auto;
      
      &::placeholder {
        color: #c0c4cc;
      }
    }
    
    .send-action {
      margin-left: 10px;
      .send-btn {
        background-color: #409eff;
        color: white;
        border: none;
        border-radius: 4px;
        padding: 6px 16px;
        font-size: 14px;
        cursor: pointer;
        transition: background-color 0.2s;
        
        &:hover {
          background-color: #66b1ff;
        }
        
        &:disabled {
          background-color: #a0cfff;
          cursor: not-allowed;
        }
      }
    }
  }
}
</style>
