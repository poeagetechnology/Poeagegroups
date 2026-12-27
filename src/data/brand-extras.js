// Layout, 3D hotspots, workflow and outputs for each brand page. Text describes how
// the work is done, never past results. See docs/CONTENT-VERIFICATION.md, question 5.
export const brandExtras = {
  technology: {
    hero: 'dark',
    order: ['about', 'signature', 'services', 'outputs', 'process', 'uses', 'industries', 'why', 'faq'],
    services: 'tabs', flow: 'line', why: 'light',
    hotspots: [
      { label: 'Robot arm', at: [-0.05, 1.12, 0.1], text: 'Robotics: a cell is designed around one repeated task, with the gripper, guarding and cycle time worked out first.' },
      { label: 'Linked nodes', at: [0.68, 1.22, 0.05], text: 'Artificial intelligence: a model learns from examples of your own parts, documents or orders, and its answers are checked against known results.' },
      { label: 'Work cell', at: [0.48, 0.32, 0.3], text: 'Automation: sensors at the station report counts and stoppages to a screen the supervisor can read.' },
    ],
    processTitle: 'From problem to working system',
    process: [
      { title: 'Feasibility', text: 'A visit or call to see the task, its variation and what it costs today.' },
      { title: 'Trial', text: 'The riskiest part is tested alone, on real samples or data.' },
      { title: 'Build', text: 'Machine, model and software are developed together against agreed measures.' },
      { title: 'Handover and support', text: 'Operators are trained, and faults have a named person to go to.' },
    ],
  },
  builders: {
    hero: 'plan',
    order: ['about', 'signature', 'services', 'uses', 'outputs', 'why', 'industries', 'faq'],
    services: 'index', why: 'dark',
    hotspots: [
      { label: 'Finished floors', at: [-0.2, 0.55, 0.35], text: 'Residential and commercial construction: glazing and finishes follow the written specification, floor by floor.' },
      { label: 'Exposed structure', at: [-0.2, 1.15, 0.3], text: 'Civil engineering: columns, slabs and steel are checked before they are covered.' },
      { label: 'Tower crane', at: [0.46, 1.68, -0.1], text: 'Construction management: one programme decides which trade, delivery and lift comes next.' },
    ],
    outputsTitle: 'What you should hold on paper',
    outputs: [
      { name: 'Specification', text: 'Materials, brands, grades and finishes for each part of the building.' },
      { name: 'Bill of quantities', text: 'Measured items with units, so two quotations can be compared.' },
      { name: 'Programme and payment stages', text: 'What is complete at each stage, and what falls due then.' },
    ],
  },
  nexus: {
    hero: 'reverse',
    order: ['signature', 'about', 'services', 'process', 'why', 'uses', 'outputs', 'industries', 'faq'],
    services: 'cards', flow: 'steps', why: 'light',
    hotspots: [
      { label: 'The brief', at: [0, 0.75, 0.1], text: 'Manpower consulting: the central figure is the role itself, defined before anyone is contacted.' },
      { label: 'The team', at: [0.55, 0.5, 0.35], text: 'Staffing and recruitment: people matched by skill, distance and shift, not by job title alone.' },
      { label: 'The network', at: [0.02, 1.42, 0], text: 'Talent acquisition: contacts kept warm for roles that open again and again.' },
    ],
    processTitle: 'How a requirement is filled',
    process: [
      { title: 'Brief', text: 'Role, shift, wage, location and start date are confirmed in writing.' },
      { title: 'Shortlist', text: 'Candidates hear those facts first, so the people you meet already accept them.' },
      { title: 'Selection', text: 'You interview or trial, and the decision is yours.' },
      { title: 'Joining and replacement', text: 'Documents and induction are completed. What happens if someone leaves is agreed at the start.' },
    ],
    outputsTitle: 'What an employer receives',
    outputs: [
      { name: 'Written role brief', text: 'One page that you, Nexus and the candidate all work from.' },
      { name: 'Screened shortlist', text: 'People whose availability, location and wage expectation have been checked.' },
      { name: 'Staffing terms', text: 'Responsibilities for wages, welfare and replacement, set out before anyone starts.' },
    ],
  },
  hub: {
    hero: 'stack',
    order: ['about', 'signature', 'outputs', 'services', 'uses', 'process', 'industries', 'why', 'faq'],
    services: 'carousel', flow: 'line', why: 'dark',
    hotspots: [
      { label: 'Storefront', at: [0, 0.55, 0.25], text: 'Online marketplace: one front door for buyers, whoever the seller is.' },
      { label: 'Parcels', at: [-0.42, 1.08, 0.12], text: 'Digital commerce: each order keeps its own status from checkout to dispatch.' },
      { label: 'Shopping bag', at: [0.1, 1.28, 0.1], text: 'Product discovery: search and categories that lead to a product, not to a seller’s name.' },
    ],
    processTitle: 'Joining as a seller, as planned',
    process: [
      { title: 'Register interest', text: 'Tell us what you make or sell and how you sell it now.' },
      { title: 'Catalogue check', text: 'Photographs, sizes, prices and required product details are reviewed.' },
      { title: 'Terms', text: 'Fees, returns and delivery duties are shared before you commit.' },
      { title: 'First listings', text: 'A small range goes up first, so problems are cheap to fix.' },
    ],
    outputsTitle: 'Products and platform',
  },
  'web-services': {
    hero: 'split',
    order: ['signature', 'about', 'services', 'process', 'outputs', 'uses', 'why', 'industries', 'faq'],
    services: 'bento', flow: 'steps', why: 'light',
    hotspots: [
      { label: 'Main screen', at: [0, 0.5, 0], text: 'Web design and development: the first screen answers the visitor’s first question.' },
      { label: 'Page windows', at: [-0.38, 1.18, 0.05], text: 'UI/UX: page flows are tried as simple prototypes before anything is built.' },
      { label: 'Phone', at: [0.74, 0.46, 0.4], text: 'Mobile first: most visitors arrive on a phone, so the small layout is designed first.' },
    ],
    processTitle: 'How a website gets built',
    process: [
      { title: 'Content first', text: 'What visitors ask, what you offer, and the photographs that prove it.' },
      { title: 'Prototype', text: 'A clickable outline of the main pages, tested on a phone.' },
      { title: 'Design and build', text: 'Pages are made for speed, search and easy editing together.' },
      { title: 'Launch and care', text: 'Old addresses are redirected, tracking is checked, and updates continue.' },
    ],
    outputsTitle: 'What you own at the end',
    outputs: [
      { name: 'The website and its source', text: 'Files, content and access in your name.' },
      { name: 'Domain and hosting logins', text: 'Registered to your business, not to a supplier.' },
      { name: 'An editing guide', text: 'Short instructions for the changes your own staff will make.' },
    ],
  },
  'it-solutions': {
    hero: 'dark',
    order: ['about', 'services', 'signature', 'process', 'outputs', 'why', 'uses', 'industries', 'faq'],
    services: 'rows', flow: 'steps', why: 'light',
    hotspots: [
      { label: 'Server racks', at: [0, 0.6, 0.28], text: 'Infrastructure support: servers, networks and devices monitored, patched and documented.' },
      { label: 'Connections', at: [0.34, 1.1, 0.05], text: 'Technology integration: data moves between systems by itself, and failures are reported.' },
      { label: 'Cloud', at: [0, 1.5, 0.1], text: 'Enterprise IT: accounts, email, storage and backup under one set of access rules.' },
    ],
    processTitle: 'How an engagement runs',
    process: [
      { title: 'Inventory', text: 'Systems, users, licences and access rights are listed. Surprises are normal.' },
      { title: 'Rank the risks', text: 'What would hurt most, and how likely it is.' },
      { title: 'Fix in order', text: 'Backups and access come first. Convenience comes later.' },
      { title: 'Look after it', text: 'Monitoring, updates and a restore test on a fixed schedule.' },
    ],
    outputsTitle: 'What you receive',
    outputs: [
      { name: 'System register', text: 'What you run, who owns it and when it needs renewing.' },
      { name: 'Priority plan', text: 'Work in order of risk, with costs you can approve line by line.' },
      { name: 'Recovery notes', text: 'How to get each critical system back, written for someone in a hurry.' },
    ],
  },
  'digital-marketing': {
    hero: 'reverse',
    order: ['about', 'signature', 'services', 'process', 'uses', 'outputs', 'industries', 'why', 'faq'],
    services: 'hTabs', flow: 'line', why: 'dark',
    hotspots: [
      { label: 'Megaphone', at: [-0.05, 0.5, 0.5], text: 'Campaigns and social media: one clear message, made from your own work and people.' },
      { label: 'Bars', at: [0.24, 0.62, -0.18], text: 'Performance marketing: results counted in enquiries and orders.' },
      { label: 'Trend line', at: [0.46, 1.2, -0.28], text: 'Search engine optimisation: gains that build over months and stay after the campaign ends.' },
    ],
    processTitle: 'The monthly cycle',
    process: [
      { title: 'Count properly', text: 'Forms, calls and chats are tracked before money is spent.' },
      { title: 'Choose', text: 'One or two channels with a budget limit, not all of them at once.' },
      { title: 'Run', text: 'Pages, adverts and posts go out to a written plan.' },
      { title: 'Review', text: 'What brought enquiries continues. What did not is stopped.' },
    ],
    outputsTitle: 'What you receive each month',
    outputs: [
      { name: 'Enquiry report', text: 'How many, from where and at what cost.' },
      { name: 'Change log', text: 'What was changed on your site and accounts, and why.' },
      { name: 'Next month’s plan', text: 'Three priorities, with the budget beside each.' },
    ],
  },
  crm: {
    hero: 'stack',
    order: ['signature', 'about', 'services', 'outputs', 'process', 'uses', 'why', 'industries', 'faq'],
    services: 'index', flow: 'line', why: 'light',
    hotspots: [
      { label: 'Pipeline', at: [0.25, 0.8, 0.05], text: 'Sales pipeline: each column is a stage, and each card is a deal with an owner.' },
      { label: 'Reports', at: [-0.33, 0.85, 0.05], text: 'Business analytics: where leads come from and how many become customers.' },
      { label: 'Contacts', at: [0.68, 1.0, 0.35], text: 'Customer management: the history stays with the customer, not with one employee.' },
    ],
    processTitle: 'Getting a team onto Poeage CRM',
    process: [
      { title: 'Map', text: 'Your current steps from enquiry to order, as they really happen.' },
      { title: 'Set up', text: 'Stages, fields and users. Fewer than you expect.' },
      { title: 'Import', text: 'Open leads and recent customers, cleaned of duplicates.' },
      { title: 'Use and trim', text: 'A weekly review for the first month, removing whatever nobody fills in.' },
    ],
    outputsTitle: 'Products',
  },
}

export const technologyExamples = [
  { label: 'A faulty part', steps: ['A camera photographs each part as it leaves the press.', 'A trained model compares it with good and bad examples.', 'A small arm moves rejects to a tray for a person to confirm.', 'The defect type and time are saved, so the press can be corrected.'] },
  { label: 'A stopped machine', steps: ['A sensor notices that the count has not moved for two minutes.', 'Software checks whether it is a break, a changeover or a fault.', 'The right person gets an alert with the station and the likely cause.', 'The stoppage joins the shift report, with its length and reason.'] },
  { label: 'A low stock item', steps: ['Each sale and issue updates one stock figure.', 'The system weighs usage, lead time and open orders.', 'A purchase request is drafted for approval.', 'The delivery is matched to the order, and the record stays complete.'] },
]
export const technologyStages = ['Sense', 'Decide', 'Act', 'Record']

export const buildStages = [
  { title: 'Site and soil', text: 'Boundaries, levels, access and ground are checked before the design is fixed.', ask: 'Ask for the soil report and the survey drawing.' },
  { title: 'Drawings and approval', text: 'Layout, structure and services are drawn and submitted to the local authority.', ask: 'Ask for the approved plan before work begins.' },
  { title: 'Foundation', text: 'Excavation, steel and concrete go in while everything can still be seen.', ask: 'Ask for photographs of the steel before the pour.' },
  { title: 'Structure', text: 'Columns, beams, slabs and walls rise floor by floor, with curing time respected.', ask: 'Ask for concrete test results for each stage.' },
  { title: 'Services and finishes', text: 'Wiring, plumbing, plaster, flooring and paint follow the specification.', ask: 'Ask for the wiring and pipe layout before walls are closed.' },
  { title: 'Handover', text: 'Defects are listed and corrected, then keys and documents change hands.', ask: 'Ask for drawings as built, warranties and approvals in one file.' },
]

export const hubRoles = ['Seller', 'Buyer', 'Platform team']
export const hubJourney = [
  { stage: 'List', cells: ['Adds photographs, sizes, price and stock', 'Sees nothing yet', 'Checks that required details are present'] },
  { stage: 'Discover', cells: ['Appears in search and categories', 'Compares items from several sellers', 'Keeps categories and search accurate'] },
  { stage: 'Order', cells: ['Receives the order and confirms stock', 'Pays once, even for two sellers', 'Splits the order and records each part'] },
  { stage: 'Dispatch', cells: ['Packs and hands over the parcel', 'Follows each parcel', 'Steps in when a dispatch is late'] },
  { stage: 'After the sale', cells: ['Handles returns under clear rules', 'Can raise a problem in one place', 'Decides disputes and monitors quality'] },
]

export const itChecks = [
  { q: 'Has anyone restored a file from your backup in the last six months?', risk: 'Backups that nobody has tested', fix: 'Restore one real file this week and note how long it takes.', weight: 5 },
  { q: 'Do former employees lose access on the day they leave?', risk: 'Old accounts that still work', fix: 'List all accounts, disable the ones without an owner and add access to the leaving checklist.', weight: 5 },
  { q: 'Is two-step sign-in on for email and accounting?', risk: 'One stolen password opens everything', fix: 'Turn it on for administrators today and for everyone else this month.', weight: 4 },
  { q: 'Would work continue if one particular laptop failed?', risk: 'Critical files on a single machine', fix: 'Move shared files to storage with permissions and backup.', weight: 4 },
  { q: 'Do orders move between systems without retyping?', risk: 'Retyping and the mistakes it brings', fix: 'Pick the entry repeated most often and connect those two systems first.', weight: 2 },
  { q: 'Does someone other than your supplier hold the admin passwords?', risk: 'Being locked out of your own systems', fix: 'Collect administrator logins into a password manager the business owns.', weight: 3 },
]

export const crmStages = [
  { name: 'New', next: 'Call back today' },
  { name: 'Contacted', next: 'Agree what they need and by when' },
  { name: 'Quoted', next: 'Follow up on the date you promised' },
  { name: 'Negotiating', next: 'Confirm terms and who signs' },
  { name: 'Won', next: 'Hand over to delivery with full notes' },
]
export const crmLeads = [
  { id: 1, name: 'Showroom interior', source: 'Website form', owner: 'Owner A', stage: 0 },
  { id: 2, name: 'Annual maintenance', source: 'Phone call', owner: 'Owner B', stage: 1 },
  { id: 3, name: 'Export catalogue', source: 'Referral', owner: 'Owner A', stage: 2 },
]
