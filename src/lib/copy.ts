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

  header: {
    earlyTest: "Early test", // NOT IN BLUEPRINT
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
    // NOT IN BLUEPRINT: below
    tags: ["Quick bite", "Coffee or cowork", "Dog walk", "Gym session"],
    noteLabel: "Add a short note (optional)",
    publicOnly: "Public places only. Your live location isn't shown. Activities last one hour.",
    quietHours: "Activities can't start between 11 PM and 6 AM. Pick another time.",
    venueSearch: "Search places",
    find: "Find",
    now: "Now",
    in30: "In 30 minutes",
    in60: "In 1 hour",
    preview: "Preview",
    previewTitle: "What nearby people will see",
    edit: "Make changes",
    failed: "That didn't work. Check each field and try again.",
  },

  messages: {
    // NOT IN BLUEPRINT: placeholders
    title: "Messages",
    empty: "Chats open after someone approves a request.",
    yours: "Your activities",
    asked: "Activities you asked to join",
    chatSoon: "Chat is coming soon.",
  },

  profile: {
    // NOT IN BLUEPRINT: placeholder
    title: "Profile",
    attribution: "Place data from Overture Maps Foundation (overturemaps.org).",
  },

  distance: {
    // docs/safety-requirements.md §2: distances are always coarse, never exact.
    underHalfMile: "Less than half a mile away",
    aboutOneMile: "About 1 mile away",
    aboutMiles: (miles: number) => `About ${miles} miles away`,
    tenPlusMiles: "10+ miles away",
  },

  activity: {
    // NOT IN BLUEPRINT
    useLocation: "Show distances",
    tellFriend: "Tell a friend",
    copied: "Details copied. Paste them into a message.",
    shareFailed: "Sharing didn't work. Send the details to your friend yourself.",
    shareText: (d: { title: string; place: string; time: string; who: string }) =>
      `I'm meeting ${d.who} through Somacord: ${d.title} at ${d.place}, ${d.time}.`,
    yours: "Your activity",
    requests: "Requests to join",
    noRequests: "No requests yet.",
    approve: "Approve",
    decline: "Decline",
    someone: "A member",
    pending: "Waiting",
    declined: "Declined",
    publicPlace: "Public place",
    today: "Today",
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
    google: "Continue with Google",
    googleOpening: "Opening Google…",
    helper: "Use the Google account your invitation was sent to.",
    notInvited: "That Google account hasn't been invited yet. Try the account your invitation was sent to.",
    failed: "Sign-in didn't work. Please try again.",
    signOut: "Sign out",
  },
} as const;
