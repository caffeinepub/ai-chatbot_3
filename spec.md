# Specification

## Summary
**Goal:** Add an actor-based messaging system with user subscriptions to enable users to opt-in for notifications about new messages or events.

**Planned changes:**
- Implement subscription management system in the backend main actor with subscribe/unsubscribe endpoints
- Add persistent storage for user subscriptions that survives canister upgrades
- Create a subscription toggle UI component in the chat interface for authenticated users
- Add React Query hooks (useGetSubscriptionStatus and useToggleSubscription) for managing subscription state

**User-visible outcome:** Authenticated users can toggle a subscription button in the chat interface to opt-in or opt-out of receiving notifications about new messages or events. The subscription status persists across sessions.
