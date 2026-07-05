const initialChats = [
  {
    id: 1,
    name: 'John',
    avatar: 'https://i.pravatar.cc/100?img=12',
    status: 'online',
    messages: [
      { id: 1, text: 'Hey! Are you free this weekend?', time: '09:12', incoming: true },
      { id: 2, text: 'Hey John! Yeah, I think so. What\'s up?', time: '09:14', incoming: false, seen: true },
      { id: 3, text: 'Was thinking we could meet up for coffee ☕', time: '09:15', incoming: true },
      { id: 4, text: 'Haven\'t seen you in ages!', time: '09:15', incoming: true },
      { id: 5, text: 'Sounds great, I\'m in!', time: '09:17', incoming: false, seen: true },
      { id: 6, text: 'Saturday afternoon work for you?', time: '09:17', incoming: false, seen: true },
      { id: 7, text: 'Yes, perfect. Let\'s say 4 PM?', time: '09:20', incoming: true },
      { id: 8, text: 'Works for me 👍', time: '09:21', incoming: false, seen: true },
      { id: 9, text: 'That new café near the park looks nice, want to try it?', time: '09:23', incoming: true },
      { id: 10, text: 'Yeah I\'ve heard good things about their cold brew', time: '09:25', incoming: false, seen: true },
      { id: 11, text: 'Perfect, it\'s a plan then!', time: '09:26', incoming: true },
      { id: 12, text: 'By the way, did you finish that report?', time: '09:30', incoming: true },
      { id: 13, text: 'Almost done, just need to add the final charts', time: '09:32', incoming: false, seen: true },
      { id: 14, text: 'Should be ready by tonight', time: '09:32', incoming: false, seen: true },
      { id: 15, text: 'No rush, take your time', time: '09:35', incoming: true },
      { id: 16, text: 'Let me know if you need any help with it', time: '09:35', incoming: true },
      { id: 17, text: 'Thanks, really appreciate that 🙏', time: '09:40', incoming: false, seen: true },
      { id: 18, text: 'Anytime! That\'s what friends are for', time: '09:41', incoming: true },
      { id: 19, text: 'Alright, talk later. Have a great day!', time: '10:40', incoming: false, seen: true },
      { id: 20, text: 'Sure, see you tomorrow!', time: '10:42', incoming: true }
    ],
    unreadCount: 0
  },
  {
    id: 2,
    name: 'Emma',
    avatar: 'https://i.pravatar.cc/100?img=47',
    status: 'last seen recently',
    messages: [
      { id: 1, text: 'Can you send me the presentation?', time: '09:00', incoming: true },
      { id: 2, text: 'Check the files I sent', time: '09:58', incoming: true }
    ],
    unreadCount: 2
  },
  {
    id: 3,
    name: 'Alex',
    avatar: 'https://i.pravatar.cc/100?img=33',
    status: 'online',
    messages: [
      { id: 1, text: 'Did you see that meme?', time: 'Yesterday', incoming: true },
      { id: 2, text: 'Haha that\'s hilarious 😂', time: 'Yesterday', incoming: false, seen: true }
    ],
    unreadCount: 0
  },
  {
    id: 4,
    name: 'Sophia',
    avatar: 'https://i.pravatar.cc/100?img=45',
    status: 'last seen at 10:00',
    messages: [
      { id: 1, text: 'Call me when you\'re free', time: 'Yesterday', incoming: true }
    ],
    unreadCount: 5
  },
  {
    id: 5,
    name: 'Michael',
    avatar: 'https://i.pravatar.cc/100?img=14',
    status: 'last seen recently',
    messages: [
      { id: 1, text: 'Sent the invoice, please confirm', time: 'Monday', incoming: true }
    ],
    unreadCount: 0
  },
  {
    id: 6,
    name: 'Daniel',
    avatar: 'https://i.pravatar.cc/100?img=8',
    status: 'online',
    messages: [
      { id: 1, text: 'Let\'s catch up this weekend', time: 'Monday', incoming: true }
    ],
    unreadCount: 0
  },
  {
    id: 7,
    name: 'College Group',
    avatar: 'https://i.pravatar.cc/100?img=22',
    status: '32 members',
    messages: [
      { id: 1, text: 'Ravi: Anyone has the notes?', time: 'Sunday', incoming: true }
    ],
    unreadCount: 12
  }
];

let chats = [...initialChats];
let activeChatId = 1;

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const chatListEl = document.getElementById('chat-list');
  const chatMessagesEl = document.getElementById('chat-messages');
  const searchInput = document.getElementById('search-input');
  const messageInput = document.getElementById('message-input');
  const sendButton = document.getElementById('send-button');
  const topbarAvatar = document.getElementById('topbar-avatar');
  const topbarName = document.getElementById('topbar-name');
  const topbarStatus = document.getElementById('topbar-status');

  // Render Functions
  function renderChatList(filterText = '') {
    chatListEl.innerHTML = '';
    
    const filteredChats = chats.filter(chat => 
      chat.name.toLowerCase().includes(filterText.toLowerCase())
    );

    filteredChats.forEach(chat => {
      const lastMessage = chat.messages[chat.messages.length - 1];
      
      const li = document.createElement('li');
      li.className = `chat-item ${chat.id === activeChatId ? 'active' : ''}`;
      li.onclick = () => selectChat(chat.id);
      
      li.innerHTML = `
        <img src="${chat.avatar}" alt="${chat.name}" class="avatar" />
        <div class="chat-info">
          <div class="chat-top">
            <span class="chat-name">${chat.name}</span>
            <span class="chat-time">${lastMessage ? lastMessage.time : ''}</span>
          </div>
          <div class="chat-bottom">
            <span class="last-message">${lastMessage ? lastMessage.text : ''}</span>
            ${chat.unreadCount > 0 ? `<span class="unread-badge">${chat.unreadCount}</span>` : ''}
          </div>
        </div>
      `;
      
      chatListEl.appendChild(li);
    });
  }

  function renderMessages() {
    const chat = chats.find(c => c.id === activeChatId);
    if (!chat) return;
    
    // Update top bar
    topbarAvatar.src = chat.avatar;
    topbarName.textContent = chat.name;
    topbarStatus.textContent = chat.status;
    
    // Render messages
    chatMessagesEl.innerHTML = '<span class="date-divider"><span>Today</span></span>';
    
    chat.messages.forEach(msg => {
      const div = document.createElement('div');
      div.className = `message ${msg.incoming ? 'incoming' : 'outgoing'}`;
      
      let seenIcon = '';
      if (!msg.incoming) {
         seenIcon = msg.seen ? '<i class="fa-solid fa-check-double seen"></i>' : '<i class="fa-solid fa-check seen"></i>';
      }
      
      div.innerHTML = `
        <p>${msg.text}</p>
        <span class="msg-time">${msg.time} ${seenIcon}</span>
      `;
      
      chatMessagesEl.appendChild(div);
    });
    
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function selectChat(id) {
    activeChatId = id;
    
    // Clear unread count for selected chat
    const chat = chats.find(c => c.id === id);
    if (chat) chat.unreadCount = 0;
    
    renderChatList(searchInput.value);
    renderMessages();
  }

  function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return;
    
    const chat = chats.find(c => c.id === activeChatId);
    if (!chat) return;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    chat.messages.push({
      id: Date.now(),
      text: text,
      time: time,
      incoming: false,
      seen: false
    });
    
    messageInput.value = '';
    sendButton.classList.remove('fa-paper-plane');
    sendButton.classList.add('fa-microphone');
    
    // Re-render
    renderChatList(searchInput.value);
    renderMessages();
    
    // Simulate reply
    setTimeout(() => {
      chat.messages.push({
        id: Date.now(),
        text: 'Ok, got it! 👍',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        incoming: true
      });
      
      // Mark last sent message as seen
      const lastSent = chat.messages.slice().reverse().find(m => !m.incoming);
      if (lastSent) lastSent.seen = true;
      
      // If we are not currently viewing this chat, increment unread badge
      if (activeChatId !== chat.id) {
        chat.unreadCount += 1;
        renderChatList(searchInput.value);
      } else {
        renderChatList(searchInput.value);
        renderMessages();
      }
      
    }, 1500);
  }

  // Event Listeners
  searchInput.addEventListener('input', (e) => {
    renderChatList(e.target.value);
  });

  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  sendButton.addEventListener('click', () => {
    if (messageInput.value.trim() !== '') sendMessage();
  });
  
  messageInput.addEventListener('input', () => {
      if(messageInput.value.trim() !== '') {
          sendButton.classList.remove('fa-microphone');
          sendButton.classList.add('fa-paper-plane');
          sendButton.style.color = '#229ED9';
      } else {
          sendButton.classList.remove('fa-paper-plane');
          sendButton.classList.add('fa-microphone');
          sendButton.style.color = 'var(--primary-blue)';
      }
  });

  // Initial Render
  renderChatList();
  renderMessages();
});