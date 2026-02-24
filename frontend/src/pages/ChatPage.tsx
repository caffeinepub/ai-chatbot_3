import { useInternetIdentity } from '../hooks/useInternetIdentity';
import ChatInterface from '../components/ChatInterface';
import { Card, CardContent } from '@/components/ui/card';
import { LogIn, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ChatPage() {
  const { identity, login } = useInternetIdentity();
  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md">
          <CardContent className="flex flex-col items-center justify-center py-12 px-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-2xl shadow-emerald-500/30 mb-6">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Welcome to AI Assistant</h3>
            <p className="text-sm text-muted-foreground text-center mb-6">
              Please log in to start chatting with your AI assistant powered by GPT-4o Mini.
            </p>
            <Button
              onClick={login}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-500/20"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Login to Continue
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <ChatInterface />;
}
