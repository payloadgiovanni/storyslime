
import React, { useState, useRef, useEffect } from 'react';
import { Page, Message } from '../types.ts';
import { useGeminiChat } from '../hooks/useGeminiChat.ts';
import { useGamification } from '../hooks/useGamification.ts';

interface ChatPageProps {
  navigateTo: (page: Page) => void;
}

const ChatPage: React.FC<ChatPageProps> = ({ navigateTo }) => {
  const [character, setCharacter] = useState('');
  const [book, setBook] = useState('');
  const [chatStarted, setChatStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  
  const { sendMessage, isThinking, currentStream } = useGeminiChat();
  const { checkAndAwardBadges, awardBadge } = useGamification();
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, currentStream]);

  const handleStartChat = () => {
    if (character.trim() && book.trim()) {
      setChatStarted(true);
      const firstMessage: Message = {
        id: 'intro',
        sender: 'character',
        text: `Hi! I'm ${character} from ${book}. What's on your mind? Let's have some fun!`,
      };
      setMessages([firstMessage]);
    }
  };

  const handleSendMessage = async () => {
    if (input.trim() === '') return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: input,
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    checkAndAwardBadges(input);

    const systemPrompt = `You are ${character} from the book "${book}". Stay in character at all times. Your tone should be friendly, fun, story-driven, and age-appropriate for a child. Encourage creativity and imagination. Do not break character or mention that you are an AI.`;
    
    await sendMessage(input, systemPrompt);
  };
  
  useEffect(() => {
    if (currentStream) {
        const characterMessageId = `character-${Date.now()}`;
        setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage?.sender === 'character' && lastMessage.id.startsWith('character-stream')) {
                return [...prev.slice(0, -1), { ...lastMessage, text: currentStream }];
            }
            return [...prev, { id: `character-stream-${characterMessageId}`, sender: 'character', text: currentStream }];
        });
    }
  }, [currentStream]);

  useEffect(() => {
    if (!isThinking && messages.length > 0) {
        const lastMessage = messages[messages.length - 1];
        if (lastMessage?.sender === 'character' && lastMessage.id.startsWith('character-stream')) {
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { ...lastMessage, id: `character-${Date.now()}` };
                return newMessages;
            });
            if (messages.filter(m => m.sender === 'user').length >= 5) {
                awardBadge('hero');
            }
        }
    }
  }, [isThinking, messages.length, awardBadge]);


  if (!chatStarted) {
    return (
      <div className="w-full max-w-md mx-auto text-center">
        <h2 className="font-bungee-shade text-5xl text-white mb-6">Let's Chat!</h2>
        <div className="bg-white/80 p-8 rounded-2xl border-4 border-deep-purple text-deep-purple">
          <input
            type="text"
            value={character}
            onChange={(e) => setCharacter(e.target.value)}
            placeholder="Character Name (e.g., The Cat in the Hat)"
            className="w-full p-3 mb-4 rounded-lg border-2 border-deep-purple text-lg"
            aria-label="Character Name"
          />
          <input
            type="text"
            value={book}
            onChange={(e) => setBook(e.target.value)}
            placeholder="Book Title (e.g., The Cat in the Hat)"
            className="w-full p-3 mb-6 rounded-lg border-2 border-deep-purple text-lg"
            aria-label="Book Title"
          />
          <button
            onClick={handleStartChat}
            disabled={!character.trim() || !book.trim()}
            className="w-full bg-neon-lime text-deep-purple font-bold text-xl py-3 px-6 rounded-full transition-transform duration-200 hover:brightness-95 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Start Chatting
          </button>
        </div>
        <button onClick={() => navigateTo('landing')} className="mt-6 text-white font-bold hover:underline">
          &larr; Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
        <div className="text-center mb-4">
            <h3 className="text-3xl font-bold text-white">Chatting with {character}</h3>
            <button onClick={() => navigateTo('landing')} className="text-white font-bold hover:underline">
              &larr; End Chat & Go Home
            </button>
        </div>
        <div className="flex flex-col h-[75vh] w-full bg-white/80 rounded-2xl border-4 border-deep-purple overflow-hidden">
            <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4 text-black">
                {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-neon-lime text-deep-purple' : 'bg-gray-200 text-black'}`}>
                    <p className="text-lg">{msg.text}</p>
                    </div>
                </div>
                ))}
                {isThinking && !currentStream && (
                <div className="flex justify-start">
                    <div className="max-w-xs md:max-w-md p-3 rounded-2xl bg-gray-200 text-black">
                        <p className="text-lg animate-gooPulse">{character} is thinking...</p>
                    </div>
                </div>
                )}
            </div>
            <div className="p-4 border-t-2 border-deep-purple">
                <div className="flex space-x-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !isThinking && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 p-3 rounded-full border-2 border-deep-purple text-lg text-deep-purple"
                    disabled={isThinking}
                    aria-label="Your message"
                />
                <button
                    onClick={handleSendMessage}
                    disabled={isThinking}
                    className="bg-neon-lime text-deep-purple font-bold px-6 rounded-full transition-transform duration-200 hover:brightness-95 disabled:bg-gray-400"
                    aria-label="Send message"
                >
                    Send
                </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ChatPage;
