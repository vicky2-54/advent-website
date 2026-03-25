const chatContainer = document.querySelector('.chat-interface');
const messages = document.querySelectorAll('.chat-message');

// Animate messages one by one like typing
messages.forEach((msg, i) => {
    setTimeout(() => {
        msg.style.opacity = '1';
        msg.style.transform = 'translateY(0)';
    }, i * 400); // 400ms delay per message
});

// Auto scroll to bottom
chatContainer.scrollTop = chatContainer.scrollHeight;

