import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Send, Loader2, Sparkles, AlertCircle, ExternalLink } from 'lucide-react';
import MessageBubble from './MessageBubble';
import SubscriptionToggle from './SubscriptionToggle';
import { useSendMessage } from '../hooks/useSendMessage';
import { useGetCallerUserProfile } from '../hooks/useGetCallerUserProfile';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function ChatInterface() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string; timestamp: number }>>([]);
  const [configError, setConfigError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: userProfile } = useGetCallerUserProfile();
  const { identity } = useInternetIdentity();
  const { mutate: sendMessage, isPending } = useSendMessage();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage = input.trim();
    const timestamp = Date.now();
    setInput('');
    setConfigError(null); // Clear any previous config errors

    // Add user message immediately
    setMessages((prev) => [...prev, { role: 'user', content: userMessage, timestamp }]);

    // Send message and get response
    sendMessage(userMessage, {
      onSuccess: (botResponse) => {
        setMessages((prev) => [...prev, { role: 'assistant', content: botResponse, timestamp: Date.now() }]);
      },
      onError: (error) => {
        // Check if this is an API key configuration error
        if (error.message.includes('OpenAI API key is not configured')) {
          setConfigError(error.message);
          // Remove the user message since we couldn't process it
          setMessages((prev) => prev.slice(0, -1));
        } else {
          // For other errors, show inline error message
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              content: `Sorry, I encountered an error: ${error.message}. Please try again.`,
              timestamp: Date.now(),
            },
          ]);
        }
      },
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto">
      {/* Subscription toggle - only visible for authenticated users */}
      {identity && (
        <div className="mb-4 flex justify-end">
          <SubscriptionToggle />
        </div>
      )}

      {configError && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>OpenAI API Key Not Configured</AlertTitle>
          <AlertDescription className="mt-2 space-y-2">
            <p className="font-medium">To use this AI chatbot, you need to configure your OpenAI API key:</p>
            <ol className="list-decimal list-inside space-y-1 text-sm ml-2">
              <li>
                Get your API key from{' '}
                <a
                  href="https://platform.openai.com/api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline inline-flex items-center gap-1 hover:text-destructive-foreground"
                >
                  platform.openai.com/api-keys
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>Create a <code className="bg-destructive/10 px-1 py-0.5 rounded text-xs">.env</code> file in the frontend directory (copy from <code className="bg-destructive/10 px-1 py-0.5 rounded text-xs">.env.example</code>)</li>
              <li>Add your key: <code className="bg-destructive/10 px-1 py-0.5 rounded text-xs">VITE_OPENAI_API_KEY=your_actual_api_key</code></li>
              <li>Restart your development server</li>
            </ol>
            <p className="text-xs mt-2 italic">For production deployment, set the environment variable in your deployment platform.</p>
          </AlertDescription>
        </Alert>
      )}

      <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-2xl shadow-emerald-500/30 mb-6">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">
              Hello{userProfile?.name ? `, ${userProfile.name}` : ''}! 👋
            </h2>
            <p className="text-muted-foreground max-w-md">
              I'm your AI assistant powered by GPT-4o Mini. Ask me anything, and I'll do my best to help you!
            </p>
          </div>
        ) : (
          <div className="space-y-4 py-4">
            {messages.map((message, index) => (
              <MessageBubble
                key={index}
                content={message.content}
                role={message.role}
                timestamp={message.timestamp}
                userName={userProfile?.name}
              />
            ))}
            {isPending && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-accent">
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message... (Shift+Enter for new line)"
          className="resize-none min-h-[60px] max-h-[120px]"
          disabled={isPending}
        />
        <Button
          type="submit"
          disabled={!input.trim() || isPending}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-500/20 px-6"
        >
          {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </Button>
      </form>
    </div>
  );
}
