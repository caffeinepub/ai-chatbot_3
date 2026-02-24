import { useInternetIdentity } from '../hooks/useInternetIdentity';
import ChatHistory from '../components/ChatHistory';
import { Card, CardContent } from '@/components/ui/card';
import { LogIn, History } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HistoryPage() {
  const { identity, login } = useInternetIdentity();
  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md">
          <CardContent className="flex flex-col items-center justify-center py-12 px-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-600/10 flex items-center justify-center mb-4">
              <History className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Login Required</h3>
            <p className="text-sm text-muted-foreground text-center mb-6">
              Please log in to view your chat history.
            </p>
            <Button
              onClick={login}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-500/20"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <ChatHistory />;
}
