import { Card, CardContent } from '@/components/ui/card';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function AccessDeniedScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-md">
        <CardContent className="flex flex-col items-center justify-center py-12 px-6">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
            <ShieldAlert className="w-8 h-8 text-destructive" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Access Denied</h3>
          <p className="text-sm text-muted-foreground text-center mb-6">
            You don't have permission to access this page. Admin privileges are required.
          </p>
          <Button onClick={() => navigate({ to: '/' })} variant="outline">
            Go to Chat
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
