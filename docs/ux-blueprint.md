**SOMACORD**

UX Experience Blueprint

A simple, human way to turn everyday plans into shared moments

**DESIGN DIRECTION • CUSTOMER JOURNEY • SCREEN BLUEPRINT • PRODUCT COPY**

# 1. The product idea, made clear

Somacord helps people connect around things they are already doing. A person shares a simple everyday activity at an approved public place—getting coffee, grabbing lunch, walking a dog, studying at a café, or going to the gym. Nearby people can ask to join. The person sharing decides who joins.

**The product is not an event planner.** It does not ask people to invent an event, host a gathering, or write an invitation. It makes an existing everyday plan visible to people who may want to do the same thing.

## The one-sentence promise

> **Do what you were going to do. Find someone to do it with.**

## The core interaction

| **Person sharing**                                       | **Person joining**                                            |
|----------------------------------------------------------|---------------------------------------------------------------|
| “I'm getting coffee at 3.”                               | “I'd like to join.”                                           |
| Chooses a public place and a time, then shares the plan. | Finds the activity nearby and sends a request.                |
| Reviews the person's profile and approves or declines.   | Waits for approval, then uses a temporary chat to coordinate. |

Keep the language ordinary. In the interface, prefer “Share what you're doing” and “Join them” over “Create an event,” “Host,” or “Post a Pass.”

# 2. Design direction: Airbnb-level simplicity, Somacord identity

Use Airbnb as a reference for reducing effort and helping people feel confident choosing—not as a template to copy. Do not reproduce Airbnb's exact layout, icons, colors, card treatments, or navigation.

| **Borrow the principle**        | **Apply it to Somacord**                                                                                     |
|---------------------------------|--------------------------------------------------------------------------------------------------------------|
| Discovery feels effortless      | Open directly to nearby everyday activities. Make the next useful action obvious.                            |
| Photography helps people decide | Use genuine, recognizable public-place imagery where useful; keep activity, time, and distance easy to scan. |
| Cards answer the key questions  | Show what the person is doing, where, when, and whether they are verified.                                   |
| One clear action at a time      | Use a primary action such as “Ask to join.” Avoid competing buttons.                                         |
| Trust is visible, not buried    | Show approval requirements, verification, public venue details, and safety options at the right moment.      |
| The interface stays calm        | Use generous spacing, restrained color, clear type, and consistent components.                               |

## Visual personality

- Warm, open, everyday, and reassuring—not corporate, nightlife-oriented, or dating-app-like.

- Use the Somacord identity palette as a starting point: Ink Navy \#172B4D, Electric Blue \#3B82F6, Warm Coral \#FF6B5A, Soft Cream \#FFF7ED, Slate \#526174, and White.

- Use a modern sans-serif such as Inter or a comparable accessible typeface.

- Use real-life context and public-place photography. Avoid overly staged stock-photo scenes or images that imply romance.

- Use color to guide attention, not decorate every surface. Reserve the strongest accent for the main action and important safety states.

# 3. Customer journey map

Primary journey: a person has a small everyday plan, discovers someone nearby doing something similar, asks to join, meets in a public place, and feels comfortable returning to Somacord.

| **Journey stage**    | **Customer thought**                                           | **Customer feeling / need**                                | **Experience response**                                                                      | **Example copy**                                                                     |
|----------------------|----------------------------------------------------------------|------------------------------------------------------------|----------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------|
| 1\. Need / moment    | “I was going to get coffee. It could be nice not to go alone.” | Feels open to company, but does not want a big commitment. | Hear a simple promise: everyday plans can be shared.                                         | “Your day, with a little more company.”                                              |
| 2\. Discover         | “Is anyone nearby doing something I'd enjoy?”                  | Curious; needs relevance and quick understanding.          | Show nearby activities with clear place, time, activity, and trust cues.                     | “See what's happening nearby.”                                                       |
| 3\. Evaluate         | “Who is this? Is the place public? Does it feel comfortable?”  | Interested but cautious.                                   | Show profile basics, verification, venue details, group preference, and clear host approval. | “Meet in public. Join only when you're comfortable.”                                 |
| 4\. Request          | “Can I ask to come along without making it awkward?”           | Wants a low-pressure way to express interest.              | One clear request action; short optional note; explain that approval is required.            | “Ask to join.” / “The person sharing will approve your request.”                     |
| 5\. Coordinate       | “Where exactly should I meet them?”                            | Needs practical details, not endless messaging.            | Open a temporary chat after approval; show venue and time; provide concise meetup guidance.  | “You're in. Make a quick plan.”                                                      |
| 6\. Meet safely      | “I want to know the plan is still clear and public.”           | May feel excited or a little nervous.                      | Offer arrival check-in, trusted-contact sharing, report/block, and visible safety support.   | “Meet at the place shown. You can share your meetup details with someone you trust.” |
| 7\. Reflect / return | “Did that feel good? Would I do it again?”                     | Wants a simple way to give feedback and return.            | Private post-meetup safety check; easy route back to nearby activities.                      | “How did it go?” / “Find your next everyday plan.”                                   |

# 4. Recommended app structure

Keep the main navigation small. A recommended starting structure:

| **Navigation item** | **Purpose**                                                  | **What the customer expects**                                  |
|---------------------|--------------------------------------------------------------|----------------------------------------------------------------|
| Nearby              | Main discovery feed and map/list switch.                     | Show me things people are already doing near me.               |
| Share               | A fast way to share an activity already in my plans.         | Let me tell nearby people what I'm doing.                      |
| Messages            | Approved requests and temporary meetup chats.                | Help me coordinate with people I've approved or asked to join. |
| Profile             | Identity, verification, preferences, safety, and membership. | Let me manage how I appear and what I feel comfortable with.   |

This is a design recommendation, not a navigation structure explicitly defined in the original concept. Validate it with customer testing before locking it.

# 5. Screen-by-screen experience blueprint

## A. Nearby — the home screen

Purpose: let someone understand what is happening nearby in a few seconds.

- A simple location/neighborhood heading: “Around you” or “Near \[neighborhood\]”.

- A clear list/map toggle; default to the list if it makes activities easier to scan.

- Activity cards with activity, public venue, approximate distance, time window, profile image/name, and relevant verification badge.

- Lightweight category filters only if testing shows people need them.

- A clear empty state that encourages sharing an existing plan rather than inventing an event.

**Suggested on-screen copy**

- Heading: “What's happening nearby?”

- Supporting line: “Everyday plans you can join.”

- Card action: “Ask to join”

- Empty state: “Nothing nearby just yet.” / “Share what you're already doing and see who wants to join.”

## B. Share what you're doing

Purpose: make sharing an existing plan feel quick and natural.

- Start with an activity prompt, not an event-creation form.

- Choose an activity from simple suggestions or enter a short everyday description.

- Choose a venue only from the approved public Overture Maps venue list; no custom pins or typed street addresses.

- Choose a simple time option such as Now, In 30 minutes, or In 1 hour, with a clear time window.

- Choose 1-on-1 or a small group option if available.

- Preview what nearby people will see before sharing.

**Suggested on-screen copy**

- Screen title: “What are you up to?”

- Prompt: “What are you doing?”

- Placeholder: “Getting coffee”

- Place label: “Choose a public place”

- Time label: “When?”

- Primary action: “Share activity”

- Confirmation: “You're visible nearby.”

## C. Activity details and request

Purpose: help someone decide whether they feel comfortable asking to join.

- Show the activity, time, venue, approximate distance, and the person's profile.

- Make public venue status and verification understandable without overwhelming the page.

- Show whether the person is open to one other person or a small group.

- Explain that sending a request does not automatically confirm a meetup.

- Offer a short optional note, not a long application.

**Suggested on-screen copy**

- Title: “Getting coffee”

- Details: “Today · 3:00 PM” / “Public place · About 1.2 miles away”

- Primary action: “Ask to join”

- Optional note prompt: “Add a note (optional)”

- Helper text: “They'll review your profile before deciding.”

- After request: “Request sent. We'll let you know when they respond.”

## D. Approval and quick chat

Purpose: coordinate the practical details after the person sharing approves.

- Open chat only after approval, consistent with the original concept.

- Keep the venue and time visible at the top of the conversation.

- Make the chat temporary and explain when it closes.

- Offer useful quick prompts such as “I'm here” or “I'm wearing a blue jacket.”

- Keep report and block actions accessible.

**Suggested on-screen copy**

- Approval: “You're welcome to join.”

- Chat intro: “Make a quick plan for meeting up.”

- Quick message: “I'm here.”

- Expiry note: “This chat closes after the meetup.”

## E. Check-in and after the meetup

Purpose: make safety support clear and make feedback private and simple.

- Show the agreed public venue and time.

- Offer trusted-contact sharing and SOS access before and during the meetup.

- Use check-in in a transparent way; explain location permission and what is checked.

- Afterward, ask a short private safety question.

- Provide report/block and support paths for concerns.

**Suggested on-screen copy**

- Before meetup: “Share your meetup details with someone you trust.”

- Check-in: “Have you arrived?”

- After meetup: “How did it go?”

- Safety prompt: “Did they show up, and did you feel safe?”

- Positive completion: “Thanks for checking in.”

# 6. Copy system: Apple-inspired clarity, Somacord's own voice

Use the qualities of concise product writing—plain language, useful labels, confidence, and restraint—without copying Apple's exact wording or signature phrases. Somacord should sound like a friendly, grounded person inviting someone into an ordinary moment.

| **Voice quality** | **Do**                                          | **Avoid**                                            |
|-------------------|-------------------------------------------------|------------------------------------------------------|
| Natural           | “Getting lunch?” / “Want to join?”              | “Initiate a social engagement.”                      |
| Low pressure      | “Ask to join” / “No pressure.”                  | “Don't miss out!” / “Join now!”                      |
| Clear             | “The person sharing will approve your request.” | “Your connection is pending host authorization.”     |
| Reassuring        | “Meet at the public place shown.”               | Vague claims such as “100% safe.”                    |
| Warm, not flirty  | “A little company?”                             | Romantic, suggestive, or dating-app language.        |
| Brief             | One idea per sentence; action-led buttons.      | Long explanations inside buttons or crowded screens. |

## Copy rules

- Write the way customers speak: coffee, lunch, walk, gym, study, join, nearby.

- Use verbs people understand: See, Share, Ask, Join, Approve, Meet, Check in.

- Buttons should describe the action, not the system: “Ask to join,” not “Submit request.”

- Explain safety honestly. Never promise that a verification badge guarantees a safe person or meetup.

- Avoid internal product language in customer-facing copy. “Passholder” and “Access Pass” should not be the first thing a new user has to understand.

- Use “activity” or the actual activity instead of “event.” Use “person sharing” instead of “host” where it sounds more natural.

# 7. Key states and microcopy

| **Situation**              | **Recommended copy**                                                                              |
|----------------------------|---------------------------------------------------------------------------------------------------|
| No activities nearby       | “Nothing nearby just yet.” / “Share what you're already doing.”                                   |
| Location permission needed | “Turn on location to see activities near you. Your live location isn't shown to other people.”    |
| No venue results           | “We couldn't find that public place. Try a nearby café, restaurant, park, or other listed venue.” |
| Request pending            | “Request sent. They’ll let you know if you can join.”                                             |
| Request declined           | “They can't meet up this time. There are more activities nearby.”                                 |
| Activity filled / ended    | “This activity is no longer available.”                                                           |
| Chat expired               | “This chat has closed. Thanks for connecting.”                                                    |
| Verification incomplete    | “Finish your identity check to access this feature.”                                              |
| Safety concern             | “Need help? You can report this person or contact support.”                                       |

# 8. Safety must feel built in—not bolted on

The following are grounded in the original Somacord concept. The exact interaction and disclosure language should be reviewed with product, engineering, privacy, and safety specialists before launch.

- Public places only: use approved Overture Maps categories and venue records; no user-created pins or typed addresses.

- No live public GPS dots: show venue, neighborhood, and approximate distance rather than a person's live position.

- Approval before connection: a request does not become a confirmed meetup until the person sharing approves.

- Identity and liveness: explain what the selfie check and optional government ID badge mean; do not overstate what they prove.

- Meetup safeguards: make arrival check-in, trusted-contact sharing, SOS, reporting, and blocking easy to find.

- Post-meetup feedback: ask privately whether the person showed up and whether the user felt safe.

**Important implementation note:** The source concept proposes silent GPS arrival checking. Before implementation, make location permissions, timing, purpose, data retention, and user controls explicit and legally/privacy reviewed. Do not describe background location checks as invisible or assume consent.

# 9. Membership should not interrupt the core promise

The original concept describes free access to browsing and joining 1–2 hangouts per week, with paid Passholders receiving unlimited spontaneous sharing, neighborhood alerts, and additional safety filters such as ID-verified-only meetups.

- Let a new customer understand and experience the core value before presenting an upgrade.

- Explain limits at the moment they matter, in plain language.

- Do not make safety feel paywalled. Core safety protections should apply to everyone; paid filters can add choice, not basic protection.

- Suggested limit message: “You've used your free joins for this week. Upgrade for more ways to join everyday plans.” Validate the exact limit and offer before launch.

# 10. What to prototype and test first

| **Prototype**             | **What to learn**                                        | **Success signal**                                                         |
|---------------------------|----------------------------------------------------------|----------------------------------------------------------------------------|
| Nearby activity feed      | Do people understand the idea without explanation?       | They can explain that these are real everyday plans, not organized events. |
| Share activity flow       | Can a person share what they're already doing quickly?   | They complete it without thinking they are creating an event.              |
| Activity detail + request | Do people understand who approves and what happens next? | They know a request is not automatic acceptance.                           |
| Approval + temporary chat | Can both people coordinate simply?                       | They find the venue/time and exchange only the details needed.             |
| Safety and check-in       | Do people understand the protections and controls?       | They can find trusted-contact, check-in, report, and block actions.        |

## Customer interview questions

- When you see “Share what you're doing,” what do you think will happen?

- Would you use this for something you already planned to do? What kind of activity?

- What would you need to know before asking to join someone?

- Does “Ask to join” feel comfortable, or would you use different words?

- What would make meeting someone from this app feel more comfortable?

- After seeing the screens, how would you explain Somacord to a friend?

# 11. Decisions to lock before high-fidelity UI design

- Final everyday activity model: free text, suggested activity tags, or both.

- Exact time-window behavior and how long an activity remains visible.

- Whether the feed defaults to list or map, based on usability testing.

- Profile information visible before a request is approved.

- Whether small-group options are available at launch and how group capacity works.

- Exact verification levels and what each badge communicates.

- Transparent location/check-in behavior, permissions, and retention.

- Free-use limits, Passholder benefits, and how upgrades are introduced.

# 12. One clear product test

**If someone opens Somacord for the first time, they should understand in five seconds:**

> **“These are people nearby doing everyday things. I can ask to join them—or share what I'm already doing.”**

If the design makes people think they need to organize an event, create a gathering, or use a dating app, the experience is drifting away from the concept.
