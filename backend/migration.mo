import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  type OldActor = {
    userProfiles : Map.Map<Principal, {
      name : Text;
    }>;
    chatHistory : Map.Map<Principal, List.List<{
      sender : Principal;
      content : Text;
      timestamp : Int;
    }>>;
  };

  type NewActor = {
    userProfiles : Map.Map<Principal, {
      name : Text;
    }>;
    chatHistory : Map.Map<Principal, List.List<{
      sender : Principal;
      content : Text;
      timestamp : Int;
    }>>;
    subscribers : Map.Map<Principal, Bool>;
  };

  public func run(old : OldActor) : NewActor {
    { old with subscribers = Map.empty<Principal, Bool>() };
  };
};
