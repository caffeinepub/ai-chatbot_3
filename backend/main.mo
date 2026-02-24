import Map "mo:core/Map";
import Time "mo:core/Time";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Migration "migration";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();

  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  public type Message = {
    sender : Principal;
    content : Text;
    timestamp : Int;
  };

  public type UsageStats = {
    totalUsers : Nat;
    totalMessages : Nat;
    activeUsers : Nat;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let chatHistory = Map.empty<Principal, List.List<Message>>();
  let subscribers = Map.empty<Principal, Bool>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func sendMessage(content : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };

    let message = {
      sender = caller;
      content;
      timestamp = Time.now();
    };

    let existingMessages = switch (chatHistory.get(caller)) {
      case (null) { List.empty<Message>() };
      case (?messages) { messages };
    };

    existingMessages.add(message);
    chatHistory.add(caller, existingMessages);
  };

  public query ({ caller }) func getMessages(user : Principal) : async [Message] {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only access your own messages or be admin");
    };

    switch (chatHistory.get(user)) {
      case (null) { [] };
      case (?messages) { messages.toArray() };
    };
  };

  public query ({ caller }) func getRecentMessages() : async [Message] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin access required");
    };
    let newMessages = List.empty<Message>();
    chatHistory.values().forEach(
      func(messages) {
        if (messages.size() > 0) {
          switch (messages.last()) {
            case (null) { () };
            case (?m) { newMessages.add(m) };
          };
        };
      }
    );
    newMessages.toArray();
  };

  public query ({ caller }) func getUserCount() : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin access required");
    };
    userProfiles.size();
  };

  public query ({ caller }) func getUsageStats() : async UsageStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin access required");
    };

    var totalMessages = 0;
    var activeUsers = 0;

    chatHistory.entries().forEach(
      func((user, messages)) {
        totalMessages += messages.size();
        if (messages.size() > 0) {
          activeUsers += 1;
        };
      }
    );

    {
      totalUsers = userProfiles.size();
      totalMessages;
      activeUsers;
    };
  };

  public shared ({ caller }) func subscribeToUpdates() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can subscribe");
    };
    subscribers.add(caller, true);
  };

  public shared ({ caller }) func unsubscribeFromUpdates() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can unsubscribe");
    };
    subscribers.remove(caller);
  };

  public query ({ caller }) func isSubscribed() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check subscription status");
    };
    switch (subscribers.get(caller)) {
      case (null) { false };
      case (?isSubscribed) { isSubscribed };
    };
  };
};
