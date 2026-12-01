// Published Laundromat by MHOVE copy. content/legacy.ts is the independent audit baseline.

export {default as terms} from './terms.json';
export {default as privacy} from './privacy.json';

export const site = {
  name: 'Laundromat by MHOVE',
  title: 'Laundromat by MHOVE | Laundry, Dry Cleaning, Home & Office Cleaning, Fumigation',
  description: 'Explore laundry pickup, garment care, home cleaning, office janitorial and pest control in Nigeria. Ask for a quote or arrange a pickup on WhatsApp.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://laundromat-by-mhove.vercel.app',
  original: 'https://laundromatbymhove.com',
  displayPhone: '+234 812 904 4751',
  email: 'contactus@mhove.ng',
  customerIOS:'https://apps.apple.com/ng/app/laudromat/id6826253623',
  customerAndroid:'https://play.google.com/store/apps/details?id=com.mhoveappltd.laundromat',
  vendorIOS:'https://apps.apple.com/ng/app/laudromat-vendor/id6826253908',
  vendorAndroid:'https://play.google.com/store/apps/details?id=com.mhoveappltd.laundromat_vendor',
  agency:'https://www.abledigital.site/',
  // TODO: publish only owner-confirmed address, hours, operational coverage and social profiles.
  streetAddress: '', openingHours: [] as string[], areasServed: [] as string[], socials: [] as {name:string;url:string}[],
  // TODO: add approved quotes and consented customer names here.
  testimonials: [] as {quote:string; name:string}[],
};
export const brandLogos = {
  light: '/brand/laundromat-logo-light.png',
  blue: '/brand/laundromat-logo-blue.png',
} as const;

export const stages = {
  'home-cleaning': {name:'Home', scene:'mop', title:['Fresh clothes.','Spotless spaces.'], theme:'var(--hero-home)', action:'Book Home Cleaning', description:'From wash-and-fold to deep home cleaning, office janitorial and fumigation, we collect, clean and deliver, so you get your time back.'},
  laundry: {name:'Laundry', scene:'white-shirt', title:['Beautifully washed.','Freshly pressed.'], theme:'var(--hero-laundry)', action:'Book a Pickup', description:'From a favourite shirt to a full week of laundry, arrange pickup and ask for the finish your fabrics need.'},
  'office-cleaning': {name:'Office', scene:'scrubber', title:['Clear desks.','Spotless workspaces.'], theme:'var(--hero-office)', action:'Get a Quote', description:'Arrange professional janitorial care for reception areas, meeting rooms and the floors that see everyone through the day.'},
  fumigation: {name:'Fumigation', scene:'sprayer', title:['Professional care.','Protected spaces.'], theme:'var(--hero-fumigation)', action:'Get a Quote', description:'Speak with a professional about pest management for your home or workplace and the preparation your property needs.'},
} as const;
export type Variant = keyof typeof stages;
export const variantOrder: Variant[] = ['laundry','home-cleaning','office-cleaning','fumigation'];
export type Service = {slug:string;name:string;short:string;title:[string,string];summary:string;audience:string;items:string[];model:string;photo:string;alt:string;theme:string;steps:string[];faq:[string,string][]};
export const services: Service[] = [
  {slug:'laundry',name:'Laundry & Dry Cleaning',short:'Garment care',title:['Premium','laundry care.'],summary:'From the white shirt you wear to work to the native attire you save for occasions, choose the care each piece needs.',audience:'Individuals, families and businesses',items:['Wash and fold','Wash and iron','Dry cleaning and steam pressing','Shirts, suits and trousers','Native and traditional attire','Delicate fabric care','Bedsheets, bedding and curtains','Laundry pickup and delivery'],model:'towels',photo:'laundry',alt:'Woman folding a towel at home',theme:'ice',steps:['Tell us which garments need care.','Agree collection details and flag delicate items.','Confirm your preferred finish and return arrangements.'],faq:[['Can I send native attire or delicate fabrics?','Yes. Describe the fabric and any care-label instructions when arranging your order.'],['How is pickup arranged?','Send your address and preferred collection time. The team confirms availability before collection.']]},
  {slug:'home-cleaning',name:'Residential & Deep Cleaning',short:'Home cleaning',title:['A home that','feels new.'],summary:'Choose the rooms and surfaces that need attention, from a lived-in kitchen to an entire move-in clean.',audience:'Residents, landlords and property managers',items:['General home and apartment cleaning','Residential deep cleaning','Kitchen and bathroom cleaning','Bedroom and living room care','Move-in and move-out cleaning','Comprehensive household cleaning'],model:'mop',photo:'home',alt:'Woman wearing gloves and wiping a kitchen worktop',theme:'pearl',steps:['Share your property size and priorities.','Confirm the rooms, materials and service scope.','Agree timing, access and the handover.'],faq:[['Can I request a move-in clean?','Yes. Include the property size, location and target move-in date.'],['Do I supply the equipment?','Confirm equipment, materials and access with the team before the appointment.']]},
  {slug:'office-cleaning',name:'Commercial & Office Janitorial',short:'Office cleaning',title:['Spotless','workspaces.'],summary:'Give reception, meeting rooms and busy shared spaces the right cleaning routine, with a scope that fits your working hours.',audience:'Offices, hotels, schools, retail and facilities teams',items:['Corporate offices and commercial properties','Workspace maintenance','Scheduled janitorial work','Office deep cleaning','Restroom and floor cleaning','Regular workplace hygiene'],model:'scrubber',photo:'office',alt:'A modern workplace with a polished floor',theme:'navy',steps:['Outline the building and access hours.','Agree a one-off or recurring service.','Confirm the quote and site handover.'],faq:[['Can cleaning be scheduled regularly?','Request a recurring plan with your preferred days and frequency.'],['How is a commercial quote prepared?','Share the location, floor area, service frequency and access requirements.']]},
  {slug:'fumigation',name:'Fumigation & Pest Control',short:'Pest control',title:['Safe, professional','pest control.'],summary:'Request professional pest management for your home or commercial property. The provider can advise on the appropriate assessment and treatment.',audience:'Households and commercial properties',items:['Residential pest management enquiries','Commercial pest management enquiries'],model:'sprayer',photo:'fumigation',alt:'Technician wearing protective equipment in a furnished room',theme:'teal',steps:['Describe the issue and property.','Discuss assessment and treatment options.','Follow the provider’s preparation and re-entry instructions.'],faq:[['What should I include in my enquiry?','Tell us the location, type of property and what you have observed.'],['How do I prepare for a visit?','Request instructions for the proposed treatment directly from the provider.']]},
  {slug:'upholstery-cleaning',name:'Upholstery & Carpet Care',short:'Fabric interiors',title:['A fresh start','for furnishings.'],summary:'Arrange care for the sofas, mattresses, rugs and carpets you use every day.',audience:'Homes, offices and hospitality',items:['Sofa and mattress cleaning','Rug and carpet care','Upholstery treatment','Steam cleaning where suitable'],model:'extractor',photo:'upholstery',alt:'Upholstery nozzle cleaning the cushion of a sofa',theme:'pearl',steps:['Describe the fabric and the item.','Discuss care-label requirements.','Agree the treatment and visit.'],faq:[['Can I enquire about a rug or sofa?','Yes. Include its size, material and any areas needing attention.']]},
  {slug:'post-construction-cleaning',name:'Post-Construction Cleaning',short:'After renovation',title:['From renovation','to ready.'],summary:'Ask about removing construction dust, residue and debris before you settle into a completed property.',audience:'Renovators, owners and facility managers',items:['Construction dust removal','Renovation cleanup','Residue removal','New property preparation'],model:'construction-vacuum',photo:'construction',alt:'Industrial vacuum in a room undergoing renovation',theme:'ice',steps:['Share your project scope.','Discuss residues, surfaces and access.','Agree the quote and inspection.'],faq:[['When should I arrange a clean?','Contact the team with your anticipated completion and handover dates.']]}
];
// TODO: the owner will supply the detailed fumigation and pest-control list.
export const packages = [
 ['Wash & fold','Everyday laundry, washed, dried and neatly folded.','laundry'],
 ['Wash & iron','Shirts and daily wear, pressed and ready for the wardrobe.','laundry'],
 ['Dry cleaning','Care for suits, native attire and delicate garments.','laundry'],
 ['Home deep clean','A room-by-room clean tailored to your property.','home-cleaning'],
 ['Office plan','Janitorial care matched to your team’s schedule.','office-cleaning'],
 ['Fumigation','Property assessment and treatment enquiries.','fumigation']
].map(([name,detail,service])=>({name,detail,service,from:null as number|null})); // TODO: approved naira prices.
export const journey = [['Book online','Choose your service and send your preferred time.'],['We pick up','Arrange laundry collection or access for an on-site service.'],['We clean','Your provider follows the agreed garment or property care instructions.'],['We deliver','Arrange the return of your clothes or the handover of your space.']];

export const faqGroups:{name:string;items:[string,string][]}[]=[
 {name:'Platform & availability',items:[['What is Laundromat by MHOVE?','Laundromat by MHOVE connects households and businesses with independent professionals for laundry, cleaning and facility care.'],['Where is Laundromat available?','Share your address and service in WhatsApp so the team can confirm current availability.'],['Is the customer app free to download?','See the official App Store or Google Play listing for current download information.']]},
 {name:'Laundry & dry cleaning',items:[['How does pickup and delivery work?','Send your service, address and preferred date. The team confirms whether pickup and delivery are available for your location.'],['Can you handle delicate fabrics and native attire?','Include the fabric type and any care instructions when you request laundry or dry cleaning.'],['What if a garment is damaged or misplaced?','Contact support with your booking reference. See the terms for the applicable conditions.']]},
 {name:'Home & office cleaning',items:[['What is included in a deep clean?','Discuss which rooms and surfaces you need cleaned, whether the property is occupied and any specific areas that need attention.'],['Do I need to provide supplies or equipment?','Confirm the equipment, supplies and any access requirements with the provider before your visit.'],['Can I arrange recurring office cleaning?','Yes. Send a quote enquiry with your location, preferred frequency and working hours.']]},
 {name:'Fumigation & pest control',items:[['What should I include in my pest-control enquiry?','Describe what you have noticed, your location and the property type so the provider can advise on assessment.'],['How do I prepare for a visit?','Ask the provider for preparation, pet and re-entry instructions for the planned treatment.'],['Is there a warranty against recurrence?','Confirm any applicable service terms with the provider before you book.']]},
 {name:'Payments & changes',items:[['Which payment methods can I use?','Check the order in the app or contact support for current payment methods.'],['How does escrow work?','The terms describe payment processing by Monnify and release after verified completion. Contact support about a specific order.'],['How can I cancel or reschedule?','Contact support with your booking reference. The terms describe cancellations before dispatch or pickup.']]},
 {name:'Service partners',items:[['How do I register my business?','Use the vendor app or the partner enquiry form to get information about onboarding.'],['When and how will I receive payouts?','Confirm current payout arrangements with the onboarding team.']]},
];

export const featuredMedia: Record<string, {file: string; alt: string; position: string}> = {
  laundry: {file:'laundry', alt:'White collared shirt surrounded by soap bubbles in blue water', position:'50% 48%'},
  'home-cleaning': {file:'residential', alt:'Cleaner in a blue uniform dusting a shelf in a home', position:'55% 45%'},
  'office-cleaning': {file:'office', alt:'Cleaner wiping a desk in a modern office', position:'55% 40%'},
  fumigation: {file:'fumigation', alt:'Technician in protective clothing with fogging equipment outdoors', position:'45% 50%'},
  'upholstery-cleaning': {file:'upholstery', alt:'An upholstery-care illustration showing a cloth and spray bottle beside a stained chair cushion', position:'53% 64%'},
};
export const constructionVideo = {
  pin: 'https://www.pinterest.com/pin/1123437069561165266/',
  embed: 'https://assets.pinterest.com/ext/embed.html?id=1123437069561165266',
};

// Existing copy for branches that the published configuration does not render.
export const conditionalCopy = {
  booking: {
    invalidDate: 'Choose a valid date.',
    saveOption: 'Save a copy of my request on the website.',
    saving: 'Saving a copy…',
    saved: 'A copy was saved.',
    saveFailed: 'The online copy could not be saved. Your WhatsApp draft is ready.',
    message: {
      opening: 'Hello Laundromat by MHOVE, I would like to arrange ',
      name: 'Name: ',
      phone: 'Phone: ',
      address: 'Address: ',
      preferred: 'Preferred: ',
      timezone: ', WAT)',
      notes: 'Notes: ',
    },
  },
  enquiry: {
    subjects: ['Support', 'Business quote', 'Partner enquiry'],
    status: 'Draft prepared.',
    reopenEmail: 'Open email again',
    separator: ' or ',
    whatsapp: 'continue in WhatsApp',
    ending: '.',
    message: 'Hello Laundromat by MHOVE, I have a ',
  },
  constructionVideo: {
    playerTitle: 'Cleaning video from Pinterest',
  },
} as const;

export const pageMetadata = {
 'how-it-works':['How it works','Arrange laundry or professional cleaning with Laundromat by MHOVE.'],
 about:['About Laundromat by MHOVE','One platform for professional care for clothes, households and facilities.'],
 download:['Download the Laundromat apps','Official iOS and Android links for the customer and vendor apps.'],
 vendors:['For service providers','Discover vendor onboarding and download the official Laundromat vendor app.'],
 'become-a-partner':['Become a partner','Contact Laundromat by MHOVE about joining the service provider network.'],
 businesses:['Commercial cleaning and business enquiries','Request a quote for office, hospitality and facility cleaning.'],
 faq:['Frequently asked questions','Find answers about services, bookings, payments and provider onboarding.'],
 support:['Customer and partner support','Ask Laundromat by MHOVE about services, orders and partnership.'],
 terms:['Terms and conditions','Read the Laundromat platform terms and conditions.'],
 privacy:['Privacy policy','Read how the Laundromat platform handles your information.']
} as const;

export const informationCopy = {
  contactOurTeam: "Contact our team",
  tellUsWhat: "Tell us what",
  shareYour: "Share your",
  youNeed: "you need.",
  requirements: "requirements.",
  addTheServiceAndA: "Add the service and a few details so the team can direct your enquiry.",
  frequentlyAskedQuestions: "Frequently asked questions ",
  lastUpdated: "Last updated ",
  laundromatLegal: "Laundromat legal",
  viewPublishedPolicy: "View published policy",
  careThatFits: "Care that fits",
  yourDay: "your day.",
  fromFindingAServiceTo: "From finding a service to arranging pickup, see how to get started.",
  howItWorks: "How it works",
  bookAPickup: "Book a Pickup",
  laundromat: "Laundromat,",
  onYourPhone: "on your phone.",
  chooseTheCustomerAppTo: "Choose the customer app to explore available services or the vendor app to register and manage your business.",
  officialApps: "Official apps",
  customerApp: "Customer app",
  vendorApp: "Vendor app",
  youBringTheExpertise: "You bring the expertise.",
  weHelpYouConnect: "We help you connect.",
  growYourLaundryCleaningOr: "Grow your laundry, cleaning or facility care business by registering as a Laundromat service partner.",
  forServiceProviders: "For service providers",
  becomeAPartner: "Become a Partner",
  downloadVendorApp: "Download Vendor App",
  gettingStarted: "Getting started",
  setUp: "Set up ",
  yourBusiness: "your business.",
  registerThroughTheVendorApp: "Register through the vendor app or contact the onboarding team with your questions.",
  bringYourBusiness: "Bring your business",
  toLaundromat: "to Laundromat.",
  tellUsAboutYourServices: "Tell us about your services or start registration in the official vendor app.",
  partnerOnboarding: "Partner onboarding",
  cleanerSpaces: "Cleaner spaces.",
  betterBusiness: "Better business.",
  arrangeOfficeCleaningAndFacility: "Arrange office cleaning and facility care for workplaces, hotels, retail spaces and managed properties.",
  commercialCleaning: "Commercial cleaning",
  requestABusinessQuote: "Request a Business Quote",
  cleanMade: "Clean made",
  effortless: "effortless.",
  laundromatByMhoveIsA: "Laundromat by MHOVE is a professional laundry, cleaning, hygiene and property-maintenance platform for individuals, households, businesses and organisations.",
  aboutLaundromat: "About Laundromat",
  exploreServices: "Explore Services",
  moreTimeFor: "More time for ",
  fromLaundryAndUpholsteryTo: "From laundry and upholstery to offices and commercial properties, find the care you need and connect with a provider through one platform.",
  frequentlyAsked: "Frequently asked",
  questions: "questions.",
  findPracticalAnswersAboutServices: "Find practical answers about services, pickups, bookings and becoming a partner.",
  helpCentre: "Help centre",
  contactSupport: "Contact Support",
  howCan: "How can",
  weHelp: "we help?",
  contactUsAboutOrdersServices: "Contact us about orders, services and provider onboarding.",
  customerAndPartnerSupport: "Customer and partner support",
  browseFaqs: "Browse FAQs",
} as const;

export const bookPageCopy = {
  bookA: "Book a",
  pickup: "pickup.",
  arrangeLaundryPickupOrAsk: "Arrange laundry pickup or ask about cleaning at your address. The team confirms the scope, quote and timing in WhatsApp.",
  arrangeAService: "Arrange a service",
  tellUsWhat: "Tell us what ",
  needsCare: "needs care.",
  fillInYourAddressAnd: "Fill in your address and preferred time, then review your draft in WhatsApp.",
} as const;

export const notFoundCopy = {
  pageNotFound: "Page not found",
  thisPageIs: "This page is",
  inTheWash: "in the wash.",
  returnHomeOrExploreOur: "Return home or explore our laundry and cleaning services.",
  returnHome: "Return home",
} as const;

export const servicesPageCopy = {
  professionalCare: "Professional care,",
  atYourService: "at your service.",
  sixWaysToCareFor: "Six ways to care for the clothes, homes and workplaces in your day.",
  laundromatServices: "Laundromat services",
  arrangeAService: "Arrange a Service ",
  explore: "Explore ",
} as const;

export const serviceDetailCopy = {
  getAQuote: "Get a Quote ",
  arrangeAService: "Arrange a Service ",
  allServices: "All services",
  whatYouCan: "What you can ",
  request: "request.",
  howToArrangeIt: "How to arrange it",
  fromRequest: "From request ",
  toService: "to service.",
  common: "Common ",
  questions: "questions.",
  tellUsWhat: "Tell us what ",
  needsCare: "needs care.",
  getAQuote2: "Get a Quote",
  arrangeAService2: "Arrange a Service",
} as const;

export const appShowcaseCopy = {
  vendorPreviewCaption: "Customer app preview — vendor app interface differs.",
  vendorApp: "Vendor app",
  customerApp: "Customer app",
  careForYourBusiness: "Care for your business.",
  careAtYour: "Care at your",
  reachMoreCustomers: "Reach more customers.",
  fingertips: "fingertips.",
  useTheVendorAppTo: "Use the vendor app to register your business and manage supported service requests.",
  discoverAvailableServicesAndView: "Discover available services and view your orders in the Laundromat customer app.",
  scanToOpenThe: "Scan to open the ",
  vendor: "vendor",
  customer: "customer",
  iphoneListing: " iPhone listing",
  scanWithAnIphoneTo: "Scan with an iPhone to open the App Store listing.",
  becomeAPartner: "Become a partner",
  exploreTheApps: "Explore the apps",
} as const;

export const bookingFormCopy = {
  fullName: "Full name",
  yourFullName: "Your full name",
  phoneNumber: "Phone number",
  phonePlaceholder: "e.g. 080…",
  service: "Service",
  chooseAService: "Choose a service",
  serviceOrPickupAddress: "Service or pickup address",
  streetAndArea: "Street and area",
  preferredDate: "Preferred date",
  preferredTime: "Preferred time",
  flexible: "Flexible",
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  notes: "Notes ",
  optional: "(optional)",
  anythingWeShouldKnow: "Anything we should know?",
  saveCopyOption: "Save a copy of my request on the website.",
  continueToWhatsApp: "Continue to WhatsApp",
  sendTheDraftInWhatsapp: "Send the draft in WhatsApp to request a time. ",
  privacyPolicy: "Privacy policy",
  draftReady: " Your WhatsApp draft is ready.",
  openWhatsappAgain: "Open WhatsApp again",
  separator: "·",
  useEmail: "Use email",
} as const;

export const constructionCopy = {
  cleaningVideo: "Cleaning video",
  seeCleanup: "See cleanup ",
  inAction: "in action.",
  aCleaningClipFromPinterest: "A cleaning clip from Pinterest.",
  watchOnPinterest: "Watch on Pinterest ",
  cleaningVideoFromPinterest: "Cleaning video from Pinterest",
  playCleaningVideo: "Play cleaning video",
} as const;

export const editorialCopy = {
  serviceIllustration: "Service illustration",
  vendorPreviewCaption: "Customer app preview — vendor app interface differs.",
  serviceHighlights: "Service highlights",
  exploreOurServices: "Explore our services",
  goodCareChanges: "Good care changes ",
  everything: "everything.",
  fromYourFavouriteShirtTo: "From your favourite shirt to the spaces you share, choose professional care that fits your day.",
  explore: "Explore ",
  floorCaption: "Illustrative floor study",
  serviceModelPrefix: "3D demonstration for ",
  watchCleaningVideo: "Watch cleaning video",
  animatedFrontLoadingWasherWith: "Animated front-loading washer with garments inside",
  garmentCare: "Garment care",
  fromTheWash: "From the wash ",
  toTheWardrobe: "to the wardrobe.",
  chooseWashAndFoldIroning: "Choose wash and fold, ironing or dry cleaning. Tell us about care labels, delicate fabrics and any items that need special attention when you arrange collection.",
  seeLaundryOptions: "See laundry options ",
  howItWorks: "How it works",
  pickupClean: "Pickup. Clean. ",
  deliverDone: "Deliver. Done.",
  pickAServiceTellUs: "Pick a service, tell us where you need it and agree a time with the team.",
  packages: "Packages",
  findTheRight: "Find the right ",
  fit: "fit.",
  shareAFewDetailsAbout: "Share a few details about your garments or property and request a quote.",
  requestAQuote: "Request a quote",
  from: "From ₦",
  serviceAvailability: "Service availability",
  professionalCare: "Professional care, ",
  closerToYou: "closer to you.",
  tellUsYourAreaAnd: "Tell us your area and the service you need. The team can confirm current availability for your address.",
  checkYourArea: "Check your area ",
  fromOur: "From our ",
  customers: "customers.",
} as const;

export const enquiryFormCopy = {
  fullName: "Full name",
  emailAddress: "Email address",
  businessName: "Business name",
  phoneNumber: "Phone number",
  state: "State",
  city: "City",
  businessAddress: "Business address",
  yearsInBusiness: "Years in business",
  propertyLocation: "Property location",
  cleaningFrequency: "Cleaning frequency",
  oneTime: "One-time",
  weekly: "Weekly",
  monthly: "Monthly",
  other: "Other",
  service: "Service",
  generalEnquiry: "General enquiry",
  bookingReference: "Booking reference ",
  optional: "(optional)",
  message: "Message",
  iAgreeToUseMy: "I agree to use my details for this enquiry. ",
  privacyPolicy: "Privacy policy",
  openEmailDraft: "Open email draft",
  yourEmailAppOpensWith: "Your email app opens with the draft ready for you to send.",
  draftPrepared: "Draft prepared.",
  openEmailAgain: "Open email again",
  or: " or ",
  continueInWhatsapp: "continue in WhatsApp",
  separator: ".",
} as const;

export const faqCopy = {
  searchQuestions: "Search questions ",
  searchPlaceholder: "Try “pickup” or “cleaning”",
  filterQuestions: "Filter questions",
  noResults: "No questions match that search. Try another term or choose All.",
} as const;

export const garments = [['white-shirt','White shirt','Pressed and ready to hang.'],['blazer','Jackets','Care for suits and structured pieces.'],['kaftan','Native attire','Flag trims, embroidery and care instructions.'],['towels','Towels & bedding','Arrange care for everyday household linen.'],['tee','Everyday wear','Choose wash and fold or wash and iron.']];

export const garmentCopy = {
  inTheGarmentStudio: " in the garment studio",
  garmentStudio: "Garment studio",
  careForEvery: "Care for every ",
  fabric: "fabric.",
  chooseAGarment: "Choose a garment",
} as const;

export const heroCopy = {
  eyebrow: "Professional laundry & cleaning",
  viewServices: "View Services",
  modelSuffix: " service studio model",
  pickerLabel: "Preview a service",
  scrollToExplore: "Scroll to explore",
  playMotion: "Play motion",
  pauseMotion: "Pause motion",
  care: " care",
  separator: " / ",
} as const;

export const homeBookingCopy = {
  openTheBookingForm: "Open the booking form",
} as const;

export const mobileMenuCopy = {
  mobileNavigation: "Mobile navigation",
} as const;

export const phoneVisualDescriptions = {overview:'Laundromat customer app home, vendors, orders and account on floating phones',welcome:'Laundromat customer app sign-in, home and account on floating phones',tracking:'Laundromat customer app orders and delivery tracking on floating phones'} as const;

export const customerAppScreens = [['login','Sign in'],['home','Discover services'],['vendors','Find nearby vendors'],['orders','My orders'],['tracking','Track your order'],['completed','Completed order'],['profile','Profile and account']];

export const phoneScreensCopy = {
  insideTheCustomerApp: "Inside the customer app",
  seeTheApp: "See the app ",
  inAction: "in action.",
  exploreTheActualLaundromatCustomer: "Explore the actual Laundromat customer app screens, from sign-in and service discovery to tracking your orders.",
  scrollToExploreTheSeven: "Scroll to explore the seven customer app screenshots",
  screenAltSuffix: " in the Laundromat customer app",
} as const;

export const mainNavigation = [['/services','Services'],['/how-it-works','How it works'],['/vendors','For partners'],['/support','Support']];

export const chromeCopy = {
  homeLabel: "Laundromat by MHOVE home",
  laundromat: "Laundromat",
  byMhove: "BY MHOVE",
  skipToContent: "Skip to content",
  mainNavigation: "Main navigation",
  bookNow: "Book now ",
  closeMenu: "Close menu",
  openMenu: "Open menu",
  chatWithLaundromatByMhove: "Chat with Laundromat by MHOVE on WhatsApp",
  bookAPickup: "Book a pickup",
  cleanMade: "Clean made ",
  effortless: "effortless.",
  bookAPickup2: "Book a Pickup",
  ourServices: "Our services",
  explore: "Explore",
  helpContact: "Help & contact",
  frequentlyAskedQuestions: "Frequently asked questions",
  contactSupport: "Contact support",
  termsConditions: "Terms & conditions",
  privacyPolicy: "Privacy policy",
  label2026LaundromatByMhove: "© 2026 Laundromat by MHOVE",
  credit: "Designed & Developed by ",
  ableDigital: "Able Digital",
} as const;

export const storeLinkCopy = {
  download: "Download ",
  appOn: " app on ",
  vendorApp: "Vendor app",
  customerApp: "Customer app",
} as const;

export const homePageCopy = {
  partner: {
    eyebrow: 'For service professionals',
    title: 'Build your business',
    accent: 'with us.',
    action: 'Explore vendor tools',
  },
  booking: {
    eyebrow: 'Arrange a service',
    title: 'Book a',
    accent: 'pickup.',
    lead: 'Tell us what needs care. Your details open in WhatsApp so you can send the request and confirm a time with the team.',
  },
} as const;

export const comparisonCopy = {
  eyebrow: 'See the difference',
  title: 'From dull',
  accent: 'to gleaming.',
  lead: 'Move the divider to explore how a finish can change across three surfaces.',
  chooseSurface: 'Choose a surface',
  revealPrefix: 'Reveal before and after for ',
  beforeDescription: ' before the illustrative treatment',
  afterDescription: ' after the illustrative treatment',
  before: 'Before',
  after: 'After',
  note: 'Illustrative surface studies.',
  surfaces: [
    { id: 'marble', label: 'Marble floor', position: '50% 98%' },
    { id: 'linen', label: 'Linen', position: '50% 49%' },
    { id: 'kitchen', label: 'Kitchen', position: '50% 82%' },
  ],
} as const;

export const metadataCopy = {
  titleTemplate: '%s | Laundromat by MHOVE',
  shareImage: 'Laundromat by MHOVE cleaning studio',
  offerCatalog: 'Laundry, cleaning and property care',
  booking: {
    title: 'Book a pickup',
    description: 'Request laundry pickup or professional cleaning with Laundromat by MHOVE. Arrange your preferred date on WhatsApp.',
  },
  services: {
    title: 'Laundry and cleaning services',
    description: 'Explore laundry and dry cleaning, residential cleaning, office janitorial, pest control, upholstery and post-construction cleaning.',
  },
  breadcrumbs: { home: 'Home', services: 'Services' },
} as const;

export const trustHighlights = [
  ['bag', 'Pickup & delivery', 'Schedule garment care'],
  ['home', 'Homes & offices', 'Find the right service'],
  ['chat', 'WhatsApp booking', 'Confirm directly with the team'],
] as const;

export const partnerSteps = [
  ['Register', 'Enter your business details in the vendor app.'],
  ['Complete verification', 'Follow the verification steps required for your services.'],
  ['Set up services', 'Add your offering and availability where supported.'],
  ['Manage requests', 'Use the vendor app to manage eligible bookings.'],
] as const;

export const mobileNavigationLinks = [['/download', 'Download the apps'], ['/faq', 'Frequently asked questions']];

export const footerNavigationLinks = [
  ['/about', 'About us'], ['/how-it-works', 'How it works'], ['/businesses', 'For businesses'],
  ['/vendors', 'For service partners'], ['/become-a-partner', 'Become a partner'], ['/download', 'Download the apps'],
];

export const contactGreetings = {
  floating: 'Hello Laundromat by MHOVE, I have a service enquiry.',
  footer: 'Hello, I have a Laundromat enquiry.',
} as const;

export const storeNames = { apple: 'App Store', android: 'Google Play' } as const;
export const allQuestions = 'All';
export const introModelSuffix = ' 3D visual';

export const bookingValidation = {
  name: 'Enter your name.',
  contactNumber: 'Enter a contact number.',
  phone: 'Enter a valid phone number.',
  service: 'Choose a service.',
  address: 'Enter the service or collection address.',
  date: 'Choose a date.',
  futureDate: 'Choose today or a future date.',
  notes: 'Keep notes under 600 characters.',
  reviewDraft: 'Review your details, then tap Send. The team will confirm availability.',
  emailSubject: 'Service request',
} as const;
