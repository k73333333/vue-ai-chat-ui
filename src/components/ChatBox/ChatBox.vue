<template>
  <div class="vue-ai-chat-box" ref="chatBoxRef">
    <div class="message-list">
      <div v-if="messages.length === 0" class="empty-state">
        <slot name="empty">
          <p>No messages yet.</p>
        </slot>
      </div>
      
      <MessageBubble
        v-for="(msg, index) in messages"
        :key="index"
        :content="msg.content"
        :role="msg.role"
        :streaming="msg.streaming"
      >
        <template #user-avatar>
          <slot name="user-avatar" />
        </template>
        <template #assistant-avatar>
          <slot name="assistant-avatar" />
        </template>
      </MessageBubble>
      
      <div v-if="loading && !hasStreamingMessage" class="loading-indicator">
        <div class="typing-indicator">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, computed, onMounted } from 'vue'
import MessageBubble from '../MessageBubble/MessageBubble.vue'

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
  streaming?: boolean
}

const props = withDefaults(defineProps<{
  messages: Message[]
  loading?: boolean
  autoScroll?: boolean
}>(), {
  messages: () => [],
  loading: false,
  autoScroll: true
})

const chatBoxRef = ref<HTMLElement | null>(null)

const scrollToBottom = () => {
  if (props.autoScroll && chatBoxRef.value) {
    chatBoxRef.value.scrollTop = chatBoxRef.value.scrollHeight
  }
}

const hasStreamingMessage = computed(() => props.messages.some(m => m.streaming))

watch(() => props.messages, () => {
  nextTick(scrollToBottom)
}, { deep: true })

watch(() => props.loading, (newVal) => {
  if (newVal) {
    nextTick(scrollToBottom)
  }
})

onMounted(() => {
  scrollToBottom()
})

defineExpose({
  scrollToBottom
})
</script>

<style lang="scss" scoped>
.vue-ai-chat-box {
  height: 100%;
  width: 100%;
  overflow-y: auto;
  padding: 20px;
  box-sizing: border-box;
  background-color: #fff;
  scroll-behavior: smooth;

  .message-list {
    display: flex;
    flex-direction: column;
  }

  .empty-state {
    text-align: center;
    color: #909399;
    margin-top: 40px;
  }

  .loading-indicator {
    display: flex;
    padding: 10px;
    
    .typing-indicator {
      display: inline-block;
      
      span {
        display: inline-block;
        width: 6px;
        height: 6px;
        background-color: #b1b3b8; // Element Plus text-secondary
        border-radius: 50%;
        animation: typing 1.4s infinite ease-in-out both;
        margin-right: 4px;
        
        &:nth-child(1) { animation-delay: -0.32s; }
        &:nth-child(2) { animation-delay: -0.16s; }
      }
    }
  }
}

@keyframes typing {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}
</style>
