import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetMessages } from '../hooks/useGetMessages';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Loader2, MessageSquare, Calendar } from 'lucide-react';
import { useGetCallerUserProfile } from '../hooks/useGetCallerUserProfile';

export default function ChatHistory() {
  const { identity } = useInternetIdentity();
  const { data: messages, isLoading } = useGetMessages();
  const { data: userProfile } = useGetCallerUserProfile();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  if (!messages || messages.length === 0) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-600/10 flex items-center justify-center mb-4">
            <MessageSquare className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No chat history yet</h3>
          <p className="text-sm text-muted-foreground text-center">
            Start a conversation to see your chat history here.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Group messages by date
  const groupedMessages = messages.reduce((acc, message) => {
    const date = new Date(Number(message.timestamp) / 1000000).toLocaleDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(message);
    return acc;
  }, {} as Record<string, typeof messages>);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <MessageSquare className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Chat History</h2>
          <p className="text-sm text-muted-foreground">{messages.length} messages</p>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-16rem)]">
        <div className="space-y-6 pr-4">
          {Object.entries(groupedMessages).map(([date, dateMessages]) => (
            <Card key={date}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  {date}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {dateMessages.map((message, index) => (
                  <div key={index} className="space-y-2 pb-4 border-b last:border-b-0 last:pb-0">
                    <div className="flex items-start gap-2">
                      <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        {userProfile?.name || 'You'}:
                      </span>
                      <p className="text-sm flex-1">{message.content}</p>
                    </div>
                    <div className="text-xs text-muted-foreground pl-2">
                      {new Date(Number(message.timestamp) / 1000000).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
