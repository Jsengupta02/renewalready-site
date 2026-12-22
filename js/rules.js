// Generated from data/rules.json by ops/build_site_data.py. Do not edit by hand.
window.RR_RULES = {
 "meta": {
  "name": "UK subscription contract rules checklist",
  "version": "1.0",
  "checked": "2026-12-22",
  "applies_from": "2027-01-01",
  "sources": [
   {
    "id": "guidance",
    "title": "Guidance on the subscription contracts rules (DMCCA and SCRs), Department for Business and Trade, December 2026",
    "url": "https://assets.publishing.service.gov.uk/media/6acf97da2de3184ccf8b814e/subscription-contracts-rules-guidance.pdf"
   },
   {
    "id": "scrs",
    "title": "Consumer Subscription Contracts (Cancellation and Information) Regulations 2026 (SI 2026/1275)",
    "url": "https://www.legislation.gov.uk/ukdsi/2026/9780348287912/contents"
   },
   {
    "id": "dmcca",
    "title": "Digital Markets, Competition and Consumers Act 2024, Part 4, Chapter 2",
    "url": "https://www.legislation.gov.uk/ukpga/2024/13/part/4/chapter/2"
   }
  ],
  "note": "Each check paraphrases the December 2026 guidance. The 'ref' field is the guidance section to read. The legislation takes precedence over the guidance and over this checklist."
 },
 "areas": [
  {
   "id": "key",
   "title": "Key information at sign-up",
   "ref": "4.1 and Annex A"
  },
  {
   "id": "full",
   "title": "Full pre-contract information",
   "ref": "4.2 and Annex B"
  },
  {
   "id": "order",
   "title": "The order step",
   "ref": "4.3"
  },
  {
   "id": "remind",
   "title": "Reminder notices",
   "ref": "4.4 and Annex C"
  },
  {
   "id": "exit",
   "title": "Ending the subscription",
   "ref": "4.5 and 4.6"
  },
  {
   "id": "cool",
   "title": "Cooling-off rights",
   "ref": "6"
  },
  {
   "id": "pay",
   "title": "Payments and records",
   "ref": "4.7 and 8.2"
  }
 ],
 "checks": [
  {
   "id": "K1",
   "area": "key",
   "ref": "4.1; FAQ 17",
   "weight": 3,
   "implied_term": true,
   "title": "Key information is on the purchase screen itself",
   "requirement": "Before the customer commits, the key pre-contract information must be shown all together, set apart from other text, and readable without clicking a link or taking any extra step.",
   "question": "On the screen where a customer subscribes, is the key information shown together in one place, without them having to open a link?",
   "fix": "Add one key-information panel directly above or beside the subscribe button. A link to your terms does not count."
  },
  {
   "id": "K2",
   "area": "key",
   "ref": "Annex A",
   "weight": 3,
   "implied_term": true,
   "title": "It says the subscription renews and keeps charging",
   "requirement": "The key information must say that the contract continues or renews automatically, and that the customer keeps paying, unless they end it.",
   "question": "Does that panel say plainly that the subscription renews automatically and the customer keeps paying until they end it?",
   "fix": "Add a sentence such as: 'This subscription renews automatically every month and we charge you each time until you end it.'"
  },
  {
   "id": "K3",
   "area": "key",
   "ref": "Annex A",
   "weight": 2,
   "implied_term": true,
   "title": "Payment frequency, amount and monthly equivalent",
   "requirement": "State how often payments are taken and the minimum amount each time. If payments are not monthly, also give the monthly equivalent (for example £120 a year is equivalent to £10 a month).",
   "question": "Does it state how often you charge and how much each time, and the monthly equivalent if you bill weekly, quarterly or yearly?",
   "fix": "State the price with its frequency, and add the monthly equivalent for any plan that is not billed monthly."
  },
  {
   "id": "K4",
   "area": "key",
   "ref": "Annex A",
   "weight": 2,
   "implied_term": true,
   "title": "Minimum total and any minimum term",
   "requirement": "State the minimum total amount the customer will be liable for, and any minimum period before they can end the contract.",
   "question": "Does it state the minimum total the customer will pay, and any minimum term they are tied into?",
   "fix": "For a rolling plan the minimum total is one payment. For a tie-in, multiply the payment by the tied-in periods and state both."
  },
  {
   "id": "K5",
   "area": "key",
   "ref": "Annex A; 4.4.1(c)",
   "weight": 3,
   "implied_term": true,
   "applies_if": "trial",
   "title": "Trials and introductory prices are spelled out",
   "requirement": "For a free or discounted period, say that it renews onto a charge or a higher charge unless the customer ends it first, the date the first or higher charge falls due, and how much it will be.",
   "question": "If you offer a free trial or introductory price: does the panel say when the full charge starts and how much it will be?",
   "fix": "State the trial length, the date or day the first full charge is taken, and the full price."
  },
  {
   "id": "K6",
   "area": "key",
   "ref": "Annex A",
   "weight": 1,
   "implied_term": true,
   "title": "Your right to change the price or frequency",
   "requirement": "If your terms let you vary the amount or frequency of payments, the key information must give the details.",
   "question": "If your terms allow you to change the price or billing frequency, is that stated in the panel?",
   "fix": "Summarise the variation term in one sentence in the panel, or remove the term."
  },
  {
   "id": "K7",
   "area": "key",
   "ref": "Annex A",
   "weight": 3,
   "implied_term": true,
   "title": "How to end it, and how much notice",
   "requirement": "State how the customer can bring the contract to an end, with any address or contact details they need, and the amount of notice (if any) they must give.",
   "question": "Does the panel say how to end the subscription, where to do it, and how much notice is needed?",
   "fix": "Name the route ('Account, then Subscription, then End subscription') and the notice period, or say that no notice is needed."
  },
  {
   "id": "K8",
   "area": "key",
   "ref": "Annex A; 4.4.2",
   "weight": 2,
   "implied_term": true,
   "title": "When reminder notices will be sent",
   "requirement": "State the timeframe in which you will send reminder notices (for example 'between 7 and 10 days before each renewal payment that needs one'). The period must be reasonable, and you must then keep to it.",
   "question": "Does the panel say when you will send renewal reminders?",
   "fix": "Pick a window that gives customers real time to decide and act, state it in the panel, and configure your reminder emails to match."
  },
  {
   "id": "K9",
   "area": "key",
   "ref": "Annex A; 6",
   "weight": 2,
   "implied_term": true,
   "title": "Summary of cooling-off rights",
   "requirement": "Summarise the right to cancel in the 14-day initial cooling-off period (or say if it can be lost), any right to cancel in a renewal cooling-off period, and say that the full details are in the full pre-contract information.",
   "question": "Does the panel summarise the 14-day cooling-off right and point to where the full details are?",
   "fix": "Add a two-sentence cooling-off summary and a pointer to the full information."
  },
  {
   "id": "F1",
   "area": "full",
   "ref": "4.2; FAQ 18, 19",
   "weight": 2,
   "implied_term": false,
   "title": "Full information is one click away, all together",
   "requirement": "The full pre-contract information must be given or made available all together before sign-up. Online, a prominent, clearly labelled link that goes directly to it is acceptable. Information scattered through long terms and conditions is unlikely to count.",
   "question": "Is there a prominent, clearly labelled link at sign-up that goes straight to the full pre-contract information in one place?",
   "fix": "Create one 'Subscription information' page or section containing every Annex B item, and link to it directly from the purchase screen."
  },
  {
   "id": "F2",
   "area": "full",
   "ref": "4.2",
   "weight": 2,
   "implied_term": false,
   "title": "Full information is emailed after sign-up",
   "requirement": "If the full information was not given in writing on a durable medium before sign-up, you must give it that way (for example by email) as soon as reasonably practicable afterwards, and before goods are supplied or services begin.",
   "question": "Does your confirmation email (or letter) include the full pre-contract information itself, not just a link to your site?",
   "fix": "Put the full information in the body of the confirmation email or attach it as a PDF."
  },
  {
   "id": "F3",
   "area": "full",
   "ref": "Annex B",
   "weight": 2,
   "implied_term": false,
   "title": "The full information is complete",
   "requirement": "As far as they apply: main characteristics; trader name and trading name; business address, email and phone; delivery and other charges including tax; payment, delivery and performance arrangements; complaint handling policy; cooling-off details including refunds and returns; a reminder of Consumer Rights Act rights; after-sales support and guarantees; codes of conduct; deposits; digital content functionality and compatibility; out-of-court redress.",
   "question": "Does your full information cover your business name and address, contact details, all charges, your complaints process and the detailed cooling-off and refund rules?",
   "fix": "Work through the Annex B list and add each item that applies to you."
  },
  {
   "id": "O1",
   "area": "order",
   "ref": "4.3",
   "weight": 3,
   "implied_term": false,
   "title": "The final button acknowledges payment",
   "requirement": "The last step to enter the contract online must involve an express acknowledgement that the customer will be obliged to pay, for example a clearly labelled order button. If it does not, the customer is not bound by the contract.",
   "question": "Does your final sign-up button say that the customer is committing to pay (for example 'Subscribe and pay')?",
   "fix": "Relabel the final button. 'Continue', 'Get started' or 'Start free trial' on their own do not acknowledge an obligation to pay.",
   "applies_if": "online"
  },
  {
   "id": "O2",
   "area": "order",
   "ref": "4.3",
   "weight": 1,
   "implied_term": false,
   "title": "Delivery restrictions and payment methods are visible",
   "requirement": "Online, any delivery restrictions and the means of payment you accept must be given in writing and visible during the purchase process without clicking a link.",
   "question": "Are your accepted payment methods, and any delivery restrictions, visible during checkout without opening a link?",
   "fix": "Show accepted payment methods and delivery limits on the checkout screen.",
   "applies_if": "online"
  },
  {
   "id": "R1",
   "area": "remind",
   "ref": "4.4.1(a); FAQ 22",
   "weight": 3,
   "implied_term": true,
   "title": "Six-monthly reminders on rolling plans",
   "requirement": "For plans renewing more often than every 12 months (weekly, monthly, quarterly), send a reminder before the last renewal payment in each six-month period. For a monthly plan started 1 June, that means before the 1 December payment and then before the next 1 June payment.",
   "question": "For rolling plans: do you send a renewal reminder roughly every six months?",
   "fix": "Schedule a reminder ahead of the sixth monthly payment after sign-up and every sixth one after that. Most billing tools do not do this by default."
  },
  {
   "id": "R2",
   "area": "remind",
   "ref": "4.4.1(c); FAQ 23",
   "weight": 3,
   "implied_term": true,
   "applies_if": "trial",
   "title": "Reminder before a trial or discount ends",
   "requirement": "Send a reminder before the first renewal payment after a free period, or before the first payment at the higher rate after a discounted period.",
   "question": "If you offer a trial or introductory price: do you send a reminder before the first full charge?",
   "fix": "Trigger a reminder inside your stated window before the first full-price payment."
  },
  {
   "id": "R3",
   "area": "remind",
   "ref": "4.4.1(b); 4.4.2",
   "weight": 3,
   "implied_term": true,
   "applies_if": "annual",
   "title": "Two reminders before a renewal of 12 months or more",
   "requirement": "Where the contract renews onto a period of 12 months or longer, a reminder is needed for each renewal payment, plus an additional earlier reminder, sequenced so the customer is properly informed.",
   "question": "For annual plans: do you send two reminders before each renewal, one earlier and one closer to the date?",
   "fix": "Add a second, earlier reminder for annual renewals."
  },
  {
   "id": "R4",
   "area": "remind",
   "ref": "4.4; Annex C",
   "weight": 3,
   "implied_term": true,
   "title": "The reminder says what the rules require",
   "requirement": "A reminder must state: that the contract will renew and payment will be taken unless the customer ends it; the renewal amount and date; the previous amount; any increase and the difference; later payments and their frequency; the minimum total if they do not end it; the date of the next renewal payment after this one (or the end date); and how to end it, with contact details and the date by which they must act.",
   "question": "Do your reminders state the amount, the date, the previous amount and any increase, and exactly how and by when to end the subscription?",
   "fix": "Rewrite the reminder template to carry every Annex C item. A generic 'your subscription renews soon' email is not enough."
  },
  {
   "id": "R5",
   "area": "remind",
   "ref": "4.4; FAQ 8, 25",
   "weight": 2,
   "implied_term": true,
   "title": "Reminders are durable, obvious and not buried in marketing",
   "requirement": "Reminders must be in writing on a durable medium (email, SMS, paper), their purpose must be readily apparent (for example from the subject line), and the required information must be more prominent than anything else sent with it. Push or in-app notifications that cannot be retrieved do not count.",
   "question": "Are reminders sent by email, SMS or post, with a clear subject line, and with the reminder content ahead of any marketing?",
   "fix": "Send reminders by email or SMS, with a subject like 'Important: your subscription renews on 1 March', and put the required information first."
  },
  {
   "id": "E1",
   "area": "exit",
   "ref": "4.5.2",
   "weight": 3,
   "implied_term": true,
   "title": "Customers can end it at any time, in one go",
   "requirement": "Customers must be able to bring the contract to an end at any time, including straight after signing up, in a straightforward way and without steps that are not reasonably necessary. The policy intention is that leaving should be as easy as signing up; arrangements are more likely to comply if the customer can exit quickly and does not have to contact you more than once.",
   "question": "Can a customer stop their subscription renewing at any time, in a single short process?",
   "fix": "Remove waiting periods, call-backs and multi-contact processes from the exit route."
  },
  {
   "id": "E2",
   "area": "exit",
   "ref": "4.5.3",
   "weight": 3,
   "implied_term": true,
   "title": "Online sign-up means online exit",
   "requirement": "If customers can sign up online, they must be able to end the contract online, for example by a clearly labelled button on the site, in the app or in their account, or a simple webform. The guidance says offering only an email address does not meet the test for a straightforward online exit route.",
   "question": "If customers sign up online: can they end the subscription online through a button or simple form (not only by emailing or phoning you)?",
   "fix": "Add an 'End subscription' button to the account area, or a short public webform.",
   "applies_if": "online"
  },
  {
   "id": "E3",
   "area": "exit",
   "ref": "4.5.3",
   "weight": 2,
   "implied_term": true,
   "title": "Exit instructions are easy to find",
   "requirement": "Instructions for ending the contract online must be displayed online in a place, or places, where a customer looking to end the contract is likely to find them.",
   "question": "Are instructions for ending the subscription shown where a customer would look (help pages, account, footer)?",
   "fix": "Add a 'How to end your subscription' entry to your help centre and link it from the account page and footer.",
   "applies_if": "online"
  },
  {
   "id": "E4",
   "area": "exit",
   "ref": "4.5.2; 4.5.4",
   "weight": 2,
   "implied_term": true,
   "title": "No compulsory survey, no obstacle offers",
   "requirement": "A compulsory feedback form before exit is unlikely to comply. Offers must not prolong the exit or discourage the customer from completing it. Feedback can be optional, or requested after exit.",
   "question": "Can customers complete the exit without answering a survey or clicking through retention offers?",
   "fix": "Make the survey optional and limit any offer to a single screen with an equally prominent 'Continue to end subscription' button."
  },
  {
   "id": "E5",
   "area": "exit",
   "ref": "4.6",
   "weight": 2,
   "implied_term": false,
   "title": "End-of-contract notice within 24 hours",
   "requirement": "After a customer ends or cancels the contract, send an end-of-contract notice on a durable medium stating the date the contract ended or will end: within 24 hours if they ended it online, or within 3 working days otherwise. Its purpose must be obvious and the date more prominent than anything else in the message.",
   "question": "When a customer ends their subscription, do you send a confirmation within 24 hours that states the end date?",
   "fix": "Automate a confirmation email with a clear subject line and the end date in the first line."
  },
  {
   "id": "C1",
   "area": "cool",
   "ref": "6.1; 4.2",
   "weight": 2,
   "implied_term": false,
   "title": "14-day initial cooling-off is honoured and explained",
   "requirement": "Customers can cancel within 14 days of entering the contract (for goods, 14 days after receiving the first delivery). If the cooling-off information is not given properly before sign-up, the period keeps running until 14 days after you give it, up to a maximum of 12 months.",
   "question": "Do you let customers cancel within 14 days of signing up, and explain that right before they subscribe?",
   "fix": "Honour the 14-day right in your terms and process, and include the details in the full pre-contract information."
  },
  {
   "id": "C2",
   "area": "cool",
   "ref": "6.3; 6.4; FAQ 26, 27",
   "weight": 3,
   "implied_term": false,
   "applies_if": "trial_or_annual",
   "title": "Cooling-off notice after a trial ends or an annual plan renews",
   "requirement": "A new 14-day cooling-off period starts when a trial or discount ends and when a contract renews onto 12 months or more. On its first day, or as soon as reasonably practicable after, send a cooling-off notice on a durable medium, separately from any other information, stating that the contract is continuing, the right to cancel, when the period begins and ends, how to cancel and the consequences including any refund. It cannot be combined with a reminder notice or with marketing.",
   "question": "After a trial converts or an annual plan renews: do you send a separate notice telling the customer they have 14 days to cancel?",
   "fix": "Add a standalone cooling-off notice triggered on the renewal date. If you do not send it, the cooling-off period can run for up to 12 months."
  },
  {
   "id": "C3",
   "area": "cool",
   "ref": "6.2.3; FAQ 7",
   "weight": 1,
   "implied_term": false,
   "applies_if": "digital",
   "title": "Digital content: consent before the cooling-off right is lost",
   "requirement": "For contracts only for digital content, the initial cooling-off right is lost when supply begins only if the customer first gives express consent to supply starting, acknowledges they will lose the right, and you confirm both on a durable medium. A pre-ticked box or accepting general terms is not express consent.",
   "question": "If you supply digital content immediately: do you get an explicit tick-box consent and acknowledgement, and confirm it by email?",
   "fix": "Add an unticked checkbox with specific wording at checkout and repeat it in the confirmation email."
  },
  {
   "id": "P1",
   "area": "pay",
   "ref": "4.7",
   "weight": 2,
   "implied_term": false,
   "title": "No renewal charge before the period starts",
   "requirement": "A term that makes the customer liable for a renewal payment before the first day of the period it covers has no effect.",
   "question": "Do you take each renewal payment on or after the day the new period starts (never before)?",
   "fix": "Align the billing date with the renewal date, or move it later."
  },
  {
   "id": "P2",
   "area": "pay",
   "ref": "8.2",
   "weight": 1,
   "implied_term": false,
   "title": "You can prove each notice was sent",
   "requirement": "In a dispute about whether information or a notice was given, the trader must prove it was given correctly. A notice sent electronically is treated as given when sent.",
   "question": "Could you show, for any customer, when each reminder and notice was sent and what it said?",
   "fix": "Keep send logs and a copy of each template version with the dates it was in use."
  }
 ],
 "consequences": [
  {
   "ref": "5.1; 5.3",
   "text": "For four of the duties (key information, reminder notices, a reasonable reminder period and a straightforward exit route) a breach gives the customer a right to cancel for up to 12 months and they may be entitled to a refund of payments made since the breach."
  },
  {
   "ref": "4.3",
   "text": "If the final online step does not acknowledge the obligation to pay, the customer is not bound by the contract."
  },
  {
   "ref": "6.1; 6.4",
   "text": "If cooling-off information or a cooling-off notice is not given properly, the cooling-off period can be extended by up to 12 months."
  },
  {
   "ref": "10.2",
   "text": "Public enforcers can act where there is harm to the collective interest of consumers. The CMA can impose penalties of up to £300,000 or 10% of global turnover, whichever is higher."
  }
 ],
 "exclusions": [
  "Utilities",
  "Financial products such as banking, credit, insurance, pensions and investments",
  "Prescriptions and certain medical products (contact lenses and glasses are not excluded)",
  "Ofcom-regulated phone, mobile and broadband contracts",
  "Residential accommodation",
  "Micro-businesses delivering groceries themselves (for example a local milk round)",
  "Package travel",
  "Timeshares",
  "Childcare and school-age education",
  "Gambling",
  "Certain cultural and heritage charity memberships",
  "Business-to-business subscriptions"
 ]
};
