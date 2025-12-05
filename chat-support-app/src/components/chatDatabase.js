const chatDatabase = {
  chats: {},

  addChat(email) {
    if (!this.chats[email]) {
      this.chats[email] = {
        email,
        messages: [],
        unread: 0,
        createdAt: Date.now(),
      };
    }
    return this.chats[email];
  },

  addMessage(email, message) {
    if (!this.chats[email]) {
      this.addChat(email);
    }

    this.chats[email].messages.push({
      ...message,
      timestamp: Date.now(),
      id: Date.now() + Math.random(),
    });

    if (!message.isAdmin) {
      this.chats[email].unread++;
    }
  },

  markAsRead(email) {
    if (this.chats[email]) {
      this.chats[email].unread = 0;
    }
  },

  getChats() {
    return Object.values(this.chats).sort((a, b) => b.createdAt - a.createdAt);
  },

  getChat(email) {
    return this.chats[email];
  },
};

export default chatDatabase;
