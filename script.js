document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const translateModeBtn = document.getElementById('translateModeBtn');
    const linguaOSModeBtn = document.getElementById('linguaOSModeBtn');
    const translateMode = document.getElementById('translateMode');
    const linguaOSMode = document.getElementById('linguaOSMode');
    const sourceText = document.getElementById('sourceText');
    const targetLanguage = document.getElementById('targetLanguage');
    const translateBtn = document.getElementById('translateBtn');
    const translatedText = document.getElementById('translatedText');
    const copyTranslationBtn = document.getElementById('copyTranslation');
    const chatInput = document.getElementById('chatInput');
    const sendMessageBtn = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');
    const toast = document.getElementById('toast');
    const swapLanguagesBtn = document.getElementById('swapLanguages');
    const toolButtons = document.querySelectorAll('.tool-btn');
    
    // State
    let currentMode = 'translate';
    let isTyping = false;
    
    // Initialize the app
    function init() {
        // Set up event listeners
        setupEventListeners();
        // Set initial state
        updateUI();
    }
    
    // Set up all event listeners
    function setupEventListeners() {
        // Mode switching
        translateModeBtn.addEventListener('click', () => switchMode('translate'));
        linguaOSModeBtn.addEventListener('click', () => switchMode('linguaOS'));
        
        // Translate mode
        sourceText.addEventListener('input', validateTranslateForm);
        targetLanguage.addEventListener('change', validateTranslateForm);
        translateBtn.addEventListener('click', handleTranslation);
        copyTranslationBtn.addEventListener('click', copyToClipboard);
        swapLanguagesBtn.addEventListener('click', swapLanguages);
        
        // LinguaOS mode
        chatInput.addEventListener('input', validateChatInput);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (sendMessageBtn.disabled) return;
                handleSendMessage();
            }
        });
        sendMessageBtn.addEventListener('click', handleSendMessage);
        
        // Tool selection
        toolButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                toolButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                // Here you would update the chat context based on the selected tool
                showToast(`Switched to ${btn.querySelector('span').textContent} mode`);
            });
        });
    }
    
    // Switch between Translate and LinguaOS modes
    function switchMode(mode) {
        if (mode === currentMode) return;
        
        currentMode = mode;
        
        // Update UI
        updateUI();
        
        // Animate the transition
        const activeMode = mode === 'translate' ? translateMode : linguaOSMode;
        const inactiveMode = mode === 'translate' ? linguaOSMode : translateMode;
        
        activeMode.classList.remove('active');
        inactiveMode.classList.remove('active');
        
        // Small delay to allow for the fade out animation
        setTimeout(() => {
            inactiveMode.style.display = 'none';
            activeMode.style.display = 'block';
            
            // Small delay before adding active class to trigger animation
            setTimeout(() => {
                activeMode.classList.add('active');
            }, 10);
        }, 150);
        
        // Update active button
        translateModeBtn.classList.toggle('active', mode === 'translate');
        linguaOSModeBtn.classList.toggle('active', mode === 'linguaOS');
        
        // Focus the appropriate input
        if (mode === 'translate') {
            sourceText.focus();
        } else {
            chatInput.focus();
        }
    }
    
    // Update UI based on current state
    function updateUI() {
        // Update translate button state
        validateTranslateForm();
        // Update send button state
        validateChatInput();
    }
    
    // Validate translate form
    function validateTranslateForm() {
        const hasText = sourceText.value.trim().length > 0;
        const hasLanguage = targetLanguage.value !== '';
        
        translateBtn.disabled = !(hasText && hasLanguage);
    }
    
    // Validate chat input
    function validateChatInput() {
        const hasText = chatInput.value.trim().length > 0;
        sendMessageBtn.disabled = !hasText || isTyping;
    }
    
    // Handle translation
    async function handleTranslation() {
        if (translateBtn.disabled) return;
        
        const text = sourceText.value.trim();
        const language = targetLanguage.value;
        
        // Show loading state
        const loadingDots = translateBtn.querySelector('.loading-dots');
        const buttonText = translateBtn.querySelector('span');
        
        buttonText.style.opacity = '0';
        loadingDots.style.display = 'inline-flex';
        translateBtn.disabled = true;
        
        try {
            // In a real app, this would be an API call
            // For demo purposes, we'll simulate a delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Mock translation (in a real app, this would come from the API)
            const mockTranslations = {
                es: `[Translated to Spanish] ${text}`,
                fr: `[Traduit en français] ${text}`,
                de: `[Auf Deutsch übersetzt] ${text}`,
                it: `[Tradotto in italiano] ${text}`,
                pt: `[Traduzido para português] ${text}`,
                ru: `[Переведено на русский] ${text}`,
                zh: `[中文翻译] ${text}`,
                ja: `[日本語に翻訳] ${text}`
            };
            
            const translatedText = mockTranslations[language] || `[Translated] ${text}`;
            
            // Update UI with translated text
            document.getElementById('translatedText').textContent = translatedText;
            
            // Show success message
            showToast('Translation complete');
            
        } catch (error) {
            console.error('Translation error:', error);
            showToast('Translation failed. Please try again.', 'error');
        } finally {
            // Reset button state
            buttonText.style.opacity = '1';
            loadingDots.style.display = 'none';
            validateTranslateForm();
        }
    }
    
    // Handle sending a message in LinguaOS
    async function handleSendMessage() {
        const message = chatInput.value.trim();
        if (!message || isTyping) return;
        
        // Add user message to chat
        addMessage('user', message);
        
        // Clear input
        chatInput.value = '';
        validateChatInput();
        
        // Show typing indicator
        isTyping = true;
        const typingIndicator = showTypingIndicator();
        
        try {
            // In a real app, this would be an API call to your AI service
            // For demo purposes, we'll simulate a delay and return a mock response
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Mock response based on the selected tool
            const activeTool = document.querySelector('.tool-btn.active').dataset.tool;
            const mockResponses = {
                translate: `I can help you translate that. Here's a translation of "${message}": [Translation would appear here]`,
                explain: `Let me explain that for you. "${message}" is a phrase that can be broken down as follows: [Explanation would appear here]`,
                rewrite: `Here's a rewritten version of your text: [Rewritten text would appear here]`,
                learn: `To help you learn this phrase, let's break it down: [Learning content would appear here]`
            };
            
            const response = mockResponses[activeTool] || `I'm not sure how to respond to that. How can I assist you with languages today?`;
            
            // Add AI response to chat
            addMessage('ai', response);
            
        } catch (error) {
            console.error('Error sending message:', error);
            addMessage('ai', 'Sorry, I encountered an error. Please try again.');
        } finally {
            // Remove typing indicator
            isTyping = false;
            removeTypingIndicator(typingIndicator);
        }
    }
    
    // Add a message to the chat
    function addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'ai' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Show typing indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai-message';
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = '<i class="fas fa-robot"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.appendChild(typingDiv);
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        return messageDiv;
    }
    
    // Remove typing indicator
    function removeTypingIndicator(indicator) {
        if (indicator && indicator.parentNode) {
            indicator.parentNode.removeChild(indicator);
        }
    }
    
    // Copy translated text to clipboard
    async function copyToClipboard() {
        const text = translatedText.textContent;
        if (!text) return;
        
        try {
            await navigator.clipboard.writeText(text);
            showToast('Copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy:', err);
            showToast('Failed to copy text', 'error');
        }
    }
    
    // Swap source and target languages
    function swapLanguages() {
        // In a real app, you would swap the languages and retranslate
        // For now, we'll just show a message
        showToast('Language swap would happen here');
    }
    
    // Show toast notification
    function showToast(message, type = 'success') {
        toast.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.add('show');
        
        // Hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    // Initialize the app
    init();
});