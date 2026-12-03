/**
 * All user-facing strings live here so wording changes happen in one place.
 * Source of truth: docs/ux-blueprint.md (§5 screens, §7 key states).
 *
 * Strings marked "NOT IN BLUEPRINT" are placeholders the blueprint doesn't cover
 * (sign-in is outside its screens). They need review before launch.
 */
export const copy = {
  brand: {
    name: "Somacord",
    promise: "Do what you were going to do. Find someone to do it with.", // §1
  },

  nav: {
    // §4 (recommended, to be validated with customers)
    nearby: "Nearby",
    share: "Share",
    messages: "Messages",
    profile: "Profile",
  },

  nearby: {
    // §5A
    heading: "What's happening nearby?",
    supporting: "Everyday plans you can join.",
    cardAction: "Ask to join",
    emptyTitle: "Nothing nearby just yet.",
    emptyBody: "Share what you're already doing and see who wants to join.",
  },

  share: {
    // §5B
    title: "What are you up to?",
    prompt: "What are you doing?",
    placeholder: "Getting coffee",
    placeLabel: "Choose a public place",
    timeLabel: "When?",
    primaryAction: "Share activity",
    confirmation: "You're visible nearby.",
    comingSoon: "Sharing is coming soon.", // NOT IN BLUEPRINT: placeholder until the Share slice
  },

  messages: {
    // NOT IN BLUEPRINT: placeholders
    title: "Messages",
    empty: "Chats open after someone approves a request.",
  },

  profile: {
    // NOT IN BLUEPRINT: placeholder
    title: "Profile",
  },

  distance: {
    // docs/safety-requirements.md §2: distances are always coarse, never exact.
    underHalfMile: "Less than half a mile away",
    aboutOneMile: "About 1 mile away",
    aboutMiles: (miles: number) => `About ${miles} miles away`,
    tenPlusMiles: "10+ miles away",
  },

  activity: {
    // §5C
    primaryAction: "Ask to join",
    notePrompt: "Add a note (optional)",
    helper: "They'll review your profile before deciding.",
    requestSent: "Request sent. We'll let you know when they respond.",
  },

  approval: {
    // §5D
    approved: "You're welcome to join.",
    chatIntro: "Make a quick plan for meeting up.",
    quickMessage: "I'm here.",
    chatExpiry: "This chat closes after the meetup.",
  },

  states: {
    // §7
    noActivities: "Nothing nearby just yet.",
    noActivitiesAction: "Share what you're already doing.",
    locationNeeded:
      "Turn on location to see activities near you. Your live location isn't shown to other people.",
    noVenueResults:
      "We couldn't find that public place. Try a nearby café, restaurant, park, or other listed venue.",
    requestPending: "Request sent. They’ll let you know if you can join.",
    requestDeclined: "They can't meet up this time. There are more activities nearby.",
    activityEnded: "This activity is no longer available.",
    chatExpired: "This chat has closed. Thanks for connecting.",
    verificationIncomplete: "Finish your identity check to access this feature.",
    safetyConcern: "Need help? You can report this person or contact support.",
  },

  signIn: {
    // NOT IN BLUEPRINT: placeholders for the private-group phase.
    title: "Sign in to Somacord",
    private: "Somacord is invite-only right now.",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    action: "Email me a sign-in link",
    sentTitle: "Check your email",
    sentBody: "If this address has an invitation, a sign-in link is on its way. It works once.",
    tryAgain: "Use a different email",
    invalidEmail: "Enter a valid email address.",
    signOut: "Sign out",
  },
} as const;
