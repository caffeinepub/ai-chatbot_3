import { Bell, BellOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetSubscriptionStatus } from '../hooks/useGetSubscriptionStatus';
import { useToggleSubscription } from '../hooks/useToggleSubscription';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function SubscriptionToggle() {
  const { identity } = useInternetIdentity();
  const { data: isSubscribed, isLoading, isFetched, error } = useGetSubscriptionStatus();
  const { mutate: toggleSubscription, isPending } = useToggleSubscription();

  // Only show for authenticated users
  if (!identity) {
    return null;
  }

  const handleToggle = () => {
    toggleSubscription();
  };

  // Show loading state while fetching initial status
  if (isLoading || !isFetched) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50">
        <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Loading...</span>
      </div>
    );
  }

  // Show error state if fetch failed
  if (error) {
    return (
      <Alert variant="destructive" className="mb-4">
        <AlertDescription className="text-sm">
          Failed to load subscription status. Please try again.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Button
      onClick={handleToggle}
      disabled={isPending}
      variant={isSubscribed ? 'default' : 'outline'}
      size="sm"
      className={
        isSubscribed
          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md'
          : ''
      }
    >
      {isPending ? (
        <Loader2 className="w-4 h-4 animate-spin mr-2" />
      ) : isSubscribed ? (
        <Bell className="w-4 h-4 mr-2" />
      ) : (
        <BellOff className="w-4 h-4 mr-2" />
      )}
      {isPending ? 'Updating...' : isSubscribed ? 'Subscribed' : 'Subscribe'}
    </Button>
  );
}
