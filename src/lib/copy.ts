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
    openTable: (n: number) => `Open table · ${n} ${n === 1 ? "spot" : "spots"} left`,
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
    single: "1-on-1",
    group: "Open table (up to 4 people)",
    sizeLabel: "Who can join?",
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
    open: "Open chats",
    checkins: "How did it go?",
    send: "Send",
    placeholder: "Say where you are",
    openChat: "Open chat",
  },

  profile: {
    // NOT IN BLUEPRINT: placeholder
    title: "Profile",
    finish: "Finish your profile to share or join.",
    firstName: "First name",
    bio: "One line about you",
    adult: "I confirm I'm 18 or older.",
    save: "Save profile",
    saved: "Profile saved.",
    paused: "Sharing and joining are paused on your account. Ask the person who invited you.",
    invalid: "Add your first name and a short line, and confirm your age.",
    photoLabel: "Change photo",
    photoSaved: "Photo saved.",
    photoFailed: "That photo didn't upload. Try a JPG, PNG or WebP.",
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

  safety: {
    // NOT IN BLUEPRINT except where noted
    reportOrBlock: "Report or block",
    reason: "What happened?",
    reasons: ["Harassment", "Pressure to go somewhere else", "Didn't show up", "Misleading profile", "Something else"],
    details: "Details (optional)",
    report: "Send report and block",
    block: "Block without reporting",
    explain: "Blocking hides you from each other and closes your chat.",
    emergency: "If you're in danger now, call 911. Somacord doesn't contact emergency services.",
    question: "Did they show up, and did you feel safe?", // §5E
    safe: "Yes to both",
    noShow: "They didn't show up",
    unsafe: "I didn't feel safe",
    private: "Your answer is private.",
    thanks: "Thanks for checking in.", // §5E
    arrive: "I've arrived",
    arriveHelp: "Uses your location once to check you're at the venue. It isn't saved.",
    arrivedOk: "Checked in.",
    arrivedFar: "You don't seem to be at the venue yet.",
    arrivedDenied: "Location is off. You can message that you're here instead.",
    arrivedMessage: (name: string) => `${name} checked in at the venue.`,
    sos: "Call 911",
    sosHelp: "Somacord doesn't contact anyone for you.",
  },

  reports: {
    title: "Reports",
    none: "Nothing to review.",
    about: "About",
    from: "From",
    remove: "Remove their access",
    restore: "Unpause their account",
    close: "Mark reviewed",
    checkins: "Check-in concerns",
  },

  legal: {
    rulesTitle: "Community rules",
    privacyTitle: "Privacy",
    draft: "Early test draft. Not yet reviewed by a lawyer.",
    rules: [
      "Somacord is for people 18 and older.",
      "It's for company, not dating.",
      "Meet only at the public place shown.",
      "No harassment or solicitation.",
      "Don't pressure anyone to go somewhere else, especially a home.",
      "Be who your profile says you are.",
      "At an open table, everyone approved shares one chat.",
      "Show up, or say you can't.",
      "To report a problem, tap Report or block on a person's activity, your chat, or the check-in screen. You can also block someone without reporting.",
      "If you're in danger now, call 911. Somacord doesn't contact emergency services.",
      "Breaking these rules can end your access.",
    ],
    // Must describe what the app really does. Update when that changes.
    privacy: [
      "We store your name, email, bio, age confirmation and profile photo, either your Google photo link or one you upload.",
      "We store your activities, join requests, chat messages, check-in answers, blocks and reports.",
      "Activities, chats and check-in answers are deleted about 30 days after the activity ends. Reports and blocks are kept.",
      "If you tap Show distances or I've arrived, your location is used once and isn't saved.",
      "Your live location is never shown to other people.",
      "People running this test can review reports, including names and emails.",
      "Our services include Google sign-in, Vercel hosting, Supabase storage and, if turned on, Resend email.",
      "To have your account and data deleted, ask the person who invited you. They remove it by hand, and reports about safety may be kept.",
    ],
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
    helper: "Use the email your invitation was sent to.",
    notInvited: "That email hasn't been invited yet. Use the address your invitation was sent to.",
    suspended: "This account is paused while a report is reviewed.",
    emailLabel: "Email",
    emailAction: "Email me a sign-in link",
    checkEmail: "Check your email for a sign-in link.",
    failed: "Sign-in didn't work. Please try again.",
    signOut: "Sign out",
  },
} as const;
