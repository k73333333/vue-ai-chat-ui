import ChatBox from './components/ChatBox/ChatBox.vue'
import ChatInput from './components/ChatInput/ChatInput.vue'
import MessageBubble from './components/MessageBubble/MessageBubble.vue'

export { ChatBox, ChatInput, MessageBubble }

const install = (app: any) => {
  app.component('ChatBox', ChatBox)
  app.component('ChatInput', ChatInput)
  app.component('MessageBubble', MessageBubble)
}

export default { install }
