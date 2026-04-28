
import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from '@/components/ui/use-toast';

interface Message {
  id: number;
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 0, 
      type: 'bot', 
      text: 'Hello! I\'m the DHRB AI Assistant. How can I help you with your health records or blockchain questions today?', 
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [apiKey, setApiKey] = useState<string | null>(localStorage.getItem('openai_api_key'));
  const [showApiKeyPrompt, setShowApiKeyPrompt] = useState(!apiKey);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSaveApiKey = () => {
    if (apiKey && apiKey.trim() !== '') {
      localStorage.setItem('openai_api_key', apiKey);
      setShowApiKeyPrompt(false);
      toast({
        title: "API Key Saved",
        description: "Your OpenAI API key has been saved for this session.",
      });
    } else {
      toast({
        title: "Invalid API Key",
        description: "Please enter a valid OpenAI API key.",
        variant: "destructive"
      });
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
    // Check for API key
    if (!apiKey) {
      setShowApiKeyPrompt(true);
      return;
    }

    const newMessage: Message = {
      id: messages.length,
      type: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsProcessing(true);

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'You are an AI assistant for DHRB (Decentralized Health Records Blockchain). Your purpose is to help users understand how the platform works, answer questions about blockchain health records, security features, and guide them through using the application. Be helpful, concise, and focus on health data privacy and blockchain technology. If asked about specific medical advice, clarify that you are not a medical professional.'
            },
            ...messages.map(msg => ({
              role: msg.type === 'user' ? 'user' : 'assistant',
              content: msg.text
            })),
            {
              role: 'user',
              content: input
            }
          ],
          max_tokens: 500
        })
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      const botResponse = data.choices[0].message.content;

      const botMessage: Message = {
        id: messages.length + 1,
        type: 'bot',
        text: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error calling OpenAI API:', error);
      
      // Handle API errors
      const errorMessage: Message = {
        id: messages.length + 1,
        type: 'bot',
        text: "I'm having trouble connecting to my knowledge base right now. This could be due to an invalid API key or a network issue. Please try again later or contact support if the problem persists.",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
      toast({
        title: "Connection Error",
        description: "Could not connect to the OpenAI API. Please check your API key.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (showApiKeyPrompt) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="text-health-500" />
            OpenAI API Key Required
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            To use the chatbot, you need to provide your OpenAI API key. This key will be stored in your browser and not sent to our servers.
          </p>
          <div className="flex flex-col space-y-4">
            <Input
              type="password"
              placeholder="Enter your OpenAI API key"
              value={apiKey || ''}
              onChange={(e) => setApiKey(e.target.value)}
              className="flex-1"
            />
            <div className="flex justify-end gap-2">
              <Button 
                variant="outline" 
                onClick={() => setShowApiKeyPrompt(false)}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleSaveApiKey}
                className="bg-health-500 hover:bg-health-600"
              >
                Save Key
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full border shadow-xl">
      <CardHeader className="bg-gray-50 dark:bg-gray-800 border-b">
        <CardTitle className="flex items-center gap-2">
          <Bot className="text-health-500" />
          DHRB Health Assistant
        </CardTitle>
      </CardHeader>
      <ScrollArea className="h-[400px] p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div 
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.type === 'user' 
                    ? 'bg-health-500 text-white' 
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {message.type === 'bot' ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                  <span className="font-medium">
                    {message.type === 'user' ? 'You' : 'Health Assistant'}
                  </span>
                  <span className="text-xs opacity-70">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
                <div className="whitespace-pre-wrap">
                  {message.text}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      <CardFooter className="border-t p-4">
        <div className="flex w-full gap-2">
          <Input
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={isProcessing}
            className="flex-1"
          />
          <Button 
            onClick={handleSendMessage} 
            disabled={isProcessing || !input.trim()}
            className="bg-health-500 hover:bg-health-600"
          >
            {isProcessing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default Chatbot;
