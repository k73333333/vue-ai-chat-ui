<template>
  <div class="app-container">
    <div class="header">
      <h2>Vue AI Chat UI Demo</h2>
    </div>
    <div class="chat-wrapper">
      <ChatBox 
        :messages="messages" 
        :loading="loading"
        @scroll-top="handleScrollTop"
      >
        <template #assistant-avatar>
          🤖
        </template>
        <template #user-avatar>
          🧑
        </template>
      </ChatBox>
      <ChatInput 
        @send="handleSend" 
        :loading="loading" 
        placeholder="Ask something..."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ChatBox, ChatInput } from '../src/index' 

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
  streaming?: boolean
}

const messages = ref<Message[]>([
  { role: 'assistant', content: 'Hello! I am your AI assistant. How can I help you today?' }
])
const loading = ref(false)

const handleScrollTop = () => {
  console.log('Scrolled to top')
}

const handleSend = async (data: { text: string, file: File | null }) => {
  const { text, file } = data
  
  let content = text
  if (file) {
    content = `[File uploaded: ${file.name}]\n\n${text}`
  }
  
  messages.value.push({ role: 'user', content })
  
  loading.value = true
  
  // Simulate network delay
  setTimeout(() => {
    loading.value = false
    const responseMsg = { 
      role: 'assistant' as const, 
      content: '', 
      streaming: true 
    }
    messages.value.push(responseMsg)
    
    // Simulate streaming
    const fullResponse = "Here is a **Markdown** response with some code:\n\n```javascript\nconst a = 10;\nconsole.log(a);\n```\n\nAnd a list:\n- Item 1\n- Item 2"
    let i = 0
    const interval = setInterval(() => {
      const lastMsg = messages.value[messages.value.length - 1]
      if (i < fullResponse.length && lastMsg) {
        lastMsg.content += fullResponse[i]
        i++
      } else {
        clearInterval(interval)
        if (lastMsg) {
          lastMsg.streaming = false
        }
      }
    }, 50)
    
  }, 1000)
}
</script>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
.app-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #eef0f3;
  padding: 20px;
  box-sizing: border-box;
}
.header {
  margin-bottom: 20px;
  color: #333;
}
.chat-wrapper {
  width: 100%;
  max-width: 800px;
  height: 80vh;
  background: white;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  overflow: hidden;
}
</style>
