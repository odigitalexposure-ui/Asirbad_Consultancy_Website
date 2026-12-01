/**
 * Proposed taxation and consultancy services for Asirbad Consultancy.
 * Note: These are proposed service categories reflecting standard consulting capabilities,
 * subject to individual consultation and confirmation with the consultant.
 */
export const SERVICES_DATA = [
  {
    id: "income-tax-consultancy",
    title: "Income Tax Consultancy",
    shortDescription:
      "Strategic and personalized advisory on income tax provisions for salaried individuals, professionals, and small businesses.",
    fullDescription:
      "Navigating income tax regulations requires attention to statutory provisions and individual circumstances. Our income tax consultancy offers structured guidance to help clients understand tax implications on salary, capital gains, house property, and business income.",
    involves: [
      "Review of income heads and applicable tax regimes (Old vs. New)",
      "Evaluation of available deductions and allowances under the Income Tax Act",
      "Analysis of capital gains from mutual funds, equities, or property",
      "Resolution of queries regarding tax notices, compliance, and TDS verification",
    ],
    suitableFor:
      "Salaried individuals, professionals, pensioners, and property owners",
    iconName: "tax-consultancy",
    featured: true,
  },
  {
    id: "income-tax-return-filing",
    title: "Income Tax Return Filing",
    shortDescription:
      "Systematic preparation and timely e-filing of Income Tax Returns (ITR-1 through ITR-4) with thorough document reconciliation.",
    fullDescription:
      "Accurate filing of returns ensures statutory compliance and avoids last-minute penalties or processing delays. We assist clients through every phase: document gathering, computation of total taxable income, AIS/TIS verification, and e-verification.",
    involves: [
      "Form 16 / Form 16A and Form 26AS cross-verification",
      "Annual Information Statement (AIS) and Taxpayer Information Summary (TIS) reconciliation",
      "Computation of total income, tax liability, and advance tax adjustments",
      "Filing the appropriate ITR form and providing final acknowledgment copies",
    ],
    suitableFor:
      "Salaried employees, individual taxpayers, consultants, and sole proprietors",
    iconName: "itr-filing",
    featured: true,
  },
  {
    id: "gst-consultancy",
    title: "GST Consultancy",
    shortDescription:
      "Clear advisory on Goods and Services Tax (GST) requirements, applicability thresholds, rates, and classification.",
    fullDescription:
      "GST laws have frequent notifications, circulars, and rate adjustments. We provide practical guidance on whether your business requires registration, proper invoice structuring, input tax credit (ITC) rules, and reverse charge mechanisms.",
    involves: [
      "Assessment of GST registration liability and threshold limits",
      "HSN/SAC code classification and applicable tax rate verification",
      "Input Tax Credit (ITC) eligibility rules and vendor compliance checks",
      "Guidance on GST invoicing formats and e-way bill obligations",
    ],
    suitableFor:
      "Traders, retailers, service providers, distributors, and growing enterprises",
    iconName: "gst-consultancy",
    featured: true,
  },
  {
    id: "gst-return-filing",
    title: "GST Return Filing",
    shortDescription:
      "Periodic GST compliance support including GSTR-1, GSTR-3B preparation, sales-purchase reconciliation, and timely submission.",
    fullDescription:
      "Timely monthly and quarterly GST filings prevent compounding late fees and blocked input credits. We support businesses in assembling purchase records, verifying sales ledgers, checking GSTR-2B credit statements, and filing returns accurately.",
    involves: [
      "Monthly and quarterly GSTR-1 outward supply compilation",
      "GSTR-3B tax computation and ITC claim reconciliation against GSTR-2B",
      "Assistance with annual return compilation (GSTR-9/9A) where applicable",
      "Tracking challan generation and online tax payments",
    ],
    suitableFor:
      "Registered GST businesses, proprietary concerns, and service firms",
    iconName: "gst-filing",
    featured: true,
  },
  {
    id: "tax-documentation-assistance",
    title: "Tax Documentation Assistance",
    shortDescription:
      "Organized collation and systematic maintenance of financial records, bank statements, challans, and statutory filings.",
    fullDescription:
      "Poor record-keeping is the primary cause of tax discrepancies and delayed responses. We help clients arrange their tax dossiers, organize investment proofs, preserve tax challans, and maintain an orderly archive of filings.",
    involves: [
      "Organizing investment proofs (80C, 80D, NPS, home loan interest certificates)",
      "Bank statement transaction categorization for tax analysis",
      "Archiving past year returns, assessment orders, and computation sheets",
      "Preparation of organized documentation folders for statutory references",
    ],
    suitableFor:
      "Individuals and businesses seeking structured, organized financial records",
    iconName: "documentation",
    featured: false,
  },
  {
    id: "tax-planning-guidance",
    title: "Tax Planning Guidance",
    shortDescription:
      "Prudent, lawful planning to optimize tax liabilities using legitimate deductions, exemptions, and timely investments.",
    fullDescription:
      "Tax planning is about proactive organization within the framework of prevailing tax laws. We guide clients on timing investments, choosing beneficial tax regimes, and structuring expenditures to legally minimize tax incidence.",
    involves: [
      "Comparative analysis between Old and New tax regimes based on personal profile",
      "Timely planning of statutory deductions before financial year-end",
      "Structuring long-term investments with consideration of capital gain exemptions",
      "Advance tax computation schedule to prevent interest under sections 234B/234C",
    ],
    suitableFor:
      "Salaried professionals, business owners, and individuals with diverse income",
    iconName: "planning",
    featured: false,
  },
  {
    id: "business-taxation-support",
    title: "Business Taxation Support",
    shortDescription:
      "Comprehensive tax advisory tailored to sole proprietorships, local businesses, and independent service providers.",
    fullDescription:
      "Small and medium business owners face complex demands balancing day-to-day operations with statutory taxes. We provide steady taxation support covering presumptive taxation schemes (Section 44AD/44ADA), trade-specific compliance, and books overview.",
    involves: [
      "Advisory on Presumptive Taxation Schemes under Sections 44AD and 44ADA",
      "Maintenance of turnover records and expense ledgers for tax evaluation",
      "TDS compliance advice on vendor payments, rent, and contract services",
      "Business-oriented tax health reviews prior to annual filing deadlines",
    ],
    suitableFor:
      "Sole proprietors, independent consultants, traders, and small enterprise owners",
    iconName: "business-support",
    featured: false,
  },
  {
    id: "tax-related-consultation",
    title: "Tax-Related Consultation",
    shortDescription:
      "One-on-one personalized consultation sessions to discuss specific tax scenarios, pending notices, or transition decisions.",
    fullDescription:
      "Sometimes you need clarity on a specific financial transaction—such as selling an inherited property, shifting jobs, receiving a tax department notification, or commencing a new freelance venture. We provide focused, attentive consultation.",
    involves: [
      "Direct one-on-one discussion with consultant Gobinda Kumar Mukherjee",
      "Clarification of tax notices, demand intimations, and rectification procedures",
      "Consultation on tax implications of property sale, gifts, and inheritance",
      "Actionable roadmap and checklist tailored to your specific case",
    ],
    suitableFor: "Anyone with specific, unique, or urgent tax questions",
    iconName: "consultation",
    featured: false,
  },
  {
    id: "property-registration",
    title: "Expert in Property Registration",
    shortDescription:
      "End-to-end documentation, stamp duty assessment, and registration support for residential and commercial property transactions.",
    fullDescription:
      "Property transactions involve strict legal documentation, stamp duty valuation, and statutory registration requirements. We assist buyers and sellers with preparing property deeds, verifying title documents, calculating stamp duty and registration fees, and coordinating smooth registration compliance.",
    involves: [
      "Verification of sale deeds, gift deeds, and previous chain of title documents",
      "Calculation of applicable stamp duty, registration fees, and TDS (Section 194-IA) where applicable",
      "Assistance with e-assessment, property valuation queries, and challan preparation",
      "Structured compilation of identity, PAN, and property tax records for registration",
    ],
    suitableFor:
      "Homebuyers, property sellers, families transferring inherited assets, and real estate investors",
    iconName: "property-registration",
    featured: false,
  },
];
