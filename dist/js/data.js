/* ==========================================================================
   AIMAN SUFIAN — PERSONAL BRAND PORTFOLIO V3
   Structured single source of truth (easy to update with new cases & assets)
   ========================================================================== */

window.PORTFOLIO_V3 = {
  meta: {
    name: "Aiman Bin Sufian",
    shortName: "Aiman Sufian",
    location: "Petaling Jaya / Kuala Lumpur",
    timezone: "UTC+8",
    email: "aiman.sufian98@gmail.com",
    pantasEmail: "pantas.studio26@gmail.com",
    linkedin: "https://www.linkedin.com/in/aimansufian",
    github: "https://github.com/AimanSufian98",
    portrait: "./assets/images/portrait.jpg",
    avatar: "./assets/images/portrait-avatar.jpg",
  },

  pathways: [
    {
      id: "all",
      label: "Unified View",
      short: "All",
      note: "Complete view uniting commercial brand growth, digital product execution, and AI-enabled transformation.",
    },
    {
      id: "brand",
      label: "Pathway A · Brand Strategy & Commercial Growth",
      short: "Brand & Growth",
      note: "Highlighting brand P&L ownership, NPD launches, integrated FMCG activation, media ROI, and commercial planning.",
      primaryCv: "brand",
    },
    {
      id: "digital",
      label: "Pathway B · Digital Product, AI & Transformation",
      short: "Digital, AI & Ops",
      note: "Highlighting enterprise platform UAT, custom AI workflows, live operational web apps, Power BI & process automation.",
      primaryCv: "digital",
    },
  ],

  cvs: {
    brand: {
      label: "Brand Marketing CV",
      href: "./assets/cv/Aiman_Bin_Sufian_CV_Brand_Marketing.pdf",
      filename: "Aiman_Bin_Sufian_CV_Brand_Marketing.pdf",
    },
    digital: {
      label: "Digital Product & AI CV",
      href: "./assets/cv/Aiman_Bin_Sufian_CV_Digital_AI.pdf",
      filename: "Aiman_Bin_Sufian_CV_Digital_AI.pdf",
    },
  },

  /* Section 02 — Professional Impact (explicitly attributed by scope) */
  impact: [
    {
      number: 11000,
      prefix: "RM",
      suffix: "",
      display: "RM11,000",
      label: "Agency production costs saved",
      detail: "Introduced and ran an in-house AI visual workflow for social and on-ground campaign assets in 2026.",
      scope: "Individual Initiative",
      pathway: "digital",
    },
    {
      number: 2.8,
      prefix: "",
      suffix: "M+",
      decimals: 1,
      display: "2.8M+",
      label: "Measured social campaign views",
      detail: "Combined cross-platform views across Oligo’s 2026 Always-On social activation strategy.",
      scope: "Campaign Outcome",
      pathway: "brand",
    },
    {
      number: 2.2,
      prefix: "",
      suffix: "M+",
      decimals: 1,
      display: "2.2M+",
      label: "Absolut Bazaar digital reach",
      detail: "22× the 100K target across 8 Power Root brands at MITEC, including 1.44M viral views at RM0.013/view.",
      scope: "Multi-Brand Team Outcome",
      pathway: "brand",
    },
    {
      number: 99,
      prefix: "+",
      suffix: "%",
      display: "+99%",
      label: "Oligo school-channel sell-in growth",
      detail: "Surfaced through monthly SKU-to-channel sell-in reconciliation to anchor 2027 CEO & Director brand plans.",
      scope: "Commercial Growth & Analysis",
      pathway: "brand",
    },
    {
      number: 8,
      prefix: "",
      suffix: " Skills · 10 Staff",
      display: "8 Skills · 10 Staff",
      label: "AI enablement across Brand & Content",
      detail: "Built 8 reusable Claude skills and organised a 3-day externally facilitated AI workshop for the 10-person team.",
      scope: "Team Enablement",
      pathway: "digital",
    },
    {
      number: 400,
      prefix: "",
      suffix: " Guests",
      display: "400 Guests",
      label: "Supported live on Wedding Event OS",
      detail: "Independently engineered and operated a dual-interface desk check-in & QR guest wayfinding app on the day.",
      scope: "Independent Product",
      pathway: "digital",
    },
  ],

  /* Section 03 — Professional Experience Chapters */
  experience: [
    {
      id: "power-root",
      company: "Power Root Marketing Sdn Bhd",
      brandAccent: "#1C6B3C",
      brandSecondary: "#C93A22",
      location: "Petaling Jaya, Malaysia",
      period: "Sep 2024 – Present",
      role: "Senior Brand Executive — Oligo, Extra Power Root & XP Energy",
      brands: ["Oligo", "XP Energy", "Extra Power Root"],
      summary:
        "Commercial brand lead across three FMCG beverage portfolios and main point of contact for AI adoption across the 10-person Brand & Content team.",
      pillars: [
        {
          title: "Brand P&L, NPD & Go-to-Market",
          text: "Own annual brand calendars, A&P budgets, NPD pricing/margin cases, and launch execution—including Oligo 350g (Aug 2026), Oligo Hazelnut (artwork, EAN barcodes, halal submission), and XP Energy (Apr 2026).",
        },
        {
          title: "Commercial Planning & Consumer Insight",
          text: "Reconcile six national Excel exports monthly from SKU to channel level and build Power BI dashboards with AI coding tools; surfaced +99% Oligo school growth to anchor 2027 CEO/Director plans, ran a 3-agency media pitch won below first-plan budget, and profiled Oligo consumers via NIQ household data.",
        },
        {
          title: "AI Adoption & Marketing Operations",
          text: "Saved RM11,000 in 2026 agency costs via in-house AI visuals, built 8 reusable Claude skills & a multi-agent workflow, automated Drive-to-A&P quotation tracking, prototyped the Oligo website for agency launch, and delivered a 3-day AI workshop for 10 staff.",
        },
      ],
    },
    {
      id: "nestle",
      company: "Nestlé Malaysia",
      brandAccent: "#0E6838",
      brandSecondary: "#0E6838",
      location: "Petaling Jaya, Malaysia",
      period: "Sep 2023 – Aug 2024",
      role: "Brand Marketing Executive — Ready-to-Drink (RTD)",
      brands: ["MILO Ready-to-Drink", "RTD Portfolio"],
      summary:
        "Executed integrated consumer marketing, nationwide festive retail activation, and channel capability building inside Malaysia’s flagship beverage organisation.",
      pillars: [
        {
          title: "Integrated Festive & Retail Activation",
          text: "Led Ready-to-Drink Hari Raya 2024 execution end-to-end across consumer contest mechanics, nationwide POSM, on-ground roadshows, and in-store retail activation.",
        },
        {
          title: "Product Launch Campaigns",
          text: "Led selected consumer marketing campaigns supporting the MILO Boost Up launch across Ready-to-Drink touchpoints.",
        },
        {
          title: "School-Channel Commercial Training",
          text: "Designed and delivered structured training equipping the Business Development team to enter and grow the school channel.",
        },
      ],
    },
    {
      id: "samsung",
      company: "Samsung Malaysia Electronics",
      brandAccent: "#1636A8",
      brandSecondary: "#1636A8",
      location: "Kuala Lumpur, Malaysia",
      period: "Oct 2021 – Sep 2023",
      role: "Key Account Manager, Mass Merchant (Dec 2022 – Sep 2023) & Management Associate (Oct 2021 – Dec 2022)",
      brands: ["Galaxy Z Fold5", "S-Connect", "Lazada & Shopee"],
      summary:
        "Selected as 1 of 15 Management Associates from 500+ applicants across four rotations (PMO, Product Marketing, Brand Governance, E-Commerce) before stepping up to own the Courts Malaysia account.",
      pillars: [
        {
          title: "Key Account Management & Flagship Launch",
          text: "Owned monthly sell-in planning for Courts Malaysia, combining SKU-level forecasting, in-store display optimisation, and sell-out analytics to drive the Galaxy Z Fold5 launch.",
        },
        {
          title: "S-Connect Digital Platform Enablement",
          text: "Bridged commercial teams and IT: documented sell-in, sell-through and sell-out requirements, ran UAT on inventory visibility, product limits, imagery and BOM-code mapping, authored the user playbook and trained field sales.",
        },
        {
          title: "E-Commerce, BI Validation & Leadership",
          text: "Executed 11.11 / 12.12 Lazada & Shopee campaigns, drove the Galaxy Z Fold3/Flip3 Exclusive Trade-In Programme, defined & validated Tableau and Qlik Sense distributor reporting requirements, and mentored a student team to 1st place in Samsung Solve for Tomorrow.",
        },
      ],
    },
  ],

  /* Section 04 — 8 Selected Corporate Case Studies (exact 9-part editorial structure) */
  caseStudies: [
    {
      id: "xp-energy",
      number: "01",
      company: "Power Root",
      brandColor: "#C93A22",
      year: "2026",
      ownership: "Employer-Owned Corporate Work",
      pathways: ["brand"],
      category: "brand",
      title: "XP Energy — Launching & Positioning a New Energy Drink",
      subtitle:
        "Entering Malaysia’s crowded youth energy category during a brand IP contract hold—using cultural communities, gaming integration and convenience retail instead of heavy ATL spend.",
      headlineMetrics: ["Apr 2026 Launch", "HOK In-Game Live", "12K Redline Traffic"],
      visuals: [
        {
          src: "./assets/images/xp-esports-booth.jpg",
          caption: "XP Energy × Honor of Kings (MY Road to EWC) esports booth, branded chillers & sampling",
        },
        {
          src: "./assets/images/xp-redline-live.jpg",
          caption: "On-ground execution at Redline Fitness Games — ‘Last Man Hanging’ Dead Hang Challenge",
        },
        {
          src: "./assets/images/xp-3d-commercial.jpg",
          caption: "In-house AI 3D hero visual concept for XP Energy Loco Lychee & Yolo Yuzu",
        },
      ],
      sections: {
        context:
          "Power Root introduced XP Energy (Loco Lychee & Yolo Yuzu) to capture younger Malaysian convenience-channel consumers seeking sparkling, functional energy without legacy brand baggage.",
        problem:
          "A brand IP contract hold constrained traditional ATL launch assets right as XP Energy needed immediate store velocity at 7-Eleven and credible awareness among Gen-Z gamers, runners, and fitness communities.",
        role:
          "Senior Brand Executive owning go-to-market strategy, launch chain activation (7-Eleven), community partnership selection, creative production, KOL briefing, and on-ground experiential execution.",
        strategy:
          "Shift away from expensive top-down media into high-credibility youth subcultures—embedding XP Energy directly inside gaming (Honor of Kings), functional fitness (Redline), night run clubs, and anime culture (Cos-Mic) while supporting retail off-take through chain-exclusive promotions.",
        execution:
          "Launched XP Energy through 7-Eleven in April 2026 backed by community sampling, KOL content, an 8-week nationwide Shell consumer promotion, retailer-exclusive contests with 7-Eleven and Mydin, Honor of Kings in-game XP can redemption, and the 5m × 5m XP Hub & Dead Hang Challenge at Redline Fitness Games.",
        deliverables:
          "2026 GTM launch plan, 7-Eleven/Mydin/Shell promo mechanics, Honor of Kings in-game & esports activation pack, Redline Dead Hang customer journey & leaderboard operations, and in-house AI 3D key visuals.",
        outcomes:
          "Launched on schedule in April 2026 across 7-Eleven; activated 12,000 total event traffic (6,000 active participants) at Redline Fitness Games; brought XP cans live inside Honor of Kings; and contributed to Power Root’s 2027 portfolio plans presented to the Director & CEO (note: combined EPR/XP retail sell-in growth reflects collective commercial and sales execution).",
        learnings:
          "When ATL budgets are tight, owning physical moments where consumers genuinely need energy—a dead-hang bar, a midnight run club, or a ranked esports watch party—builds faster trial and stronger social proof than generic awareness banners.",
        competencies: [
          "Go-to-Market Launch",
          "Youth Brand Positioning",
          "Experiential & Gaming Partnerships",
          "Trade & Chain Activation",
          "Creative Direction",
        ],
      },
    },
    {
      id: "oligo-growth",
      number: "02",
      company: "Power Root",
      brandColor: "#1C6B3C",
      year: "2024–Present",
      ownership: "Employer-Owned Corporate Work",
      pathways: ["brand"],
      category: "brand",
      title: "Oligo — Brand Growth, Innovation & Consumer Activation",
      subtitle:
        "Growing an established chocolate malt brand through school-channel focus, disciplined NPD commercialisation, landmark Merdeka 118 sponsorship, and multi-brand bazaar scale.",
      headlineMetrics: ["+99% School Channel", "2.8M+ Social Views", "2.2M+ Bazaar Reach"],
      visuals: [
        {
          src: "./assets/images/bazaar-oligo-azizul.jpg",
          caption: "Absolut Bazaar MITEC — Oligo booth with Dato’ Azizulhasni Awang (2.2M+ multi-brand reach)",
        },
        {
          src: "./assets/images/oligo-merdeka118.jpg",
          caption: "Oligo × The Sky Race at Merdeka 118 (9,000+ participants · exclusive malt beverage)",
        },
        {
          src: "./assets/images/skyrace-media.jpg",
          caption: "Earned national media coverage across Malay Mail, Harian Metro & Remaja",
        },
        {
          src: "./assets/images/oligo-350g-pack.jpg",
          caption: "Oligo 350g national pack launch (Aug 2026) backed by sales-force distribution contest",
        },
      ],
      sections: {
        context:
          "Oligo competes in Malaysia’s heavily entrenched chocolate malt beverage category against dominant multinational incumbents, requiring sharper channel selection, pack accessibility, and standout cultural moments.",
        problem:
          "Competing head-on on national TV spend was uneconomical. Oligo needed clear consumer profiling, defensible NPD pricing/margins, and high-visibility activations that delivered measurable media return and retail sell-in.",
        role:
          "Brand lead for Oligo spanning annual brand planning, A&P budget management, NIQ consumer profiling, NPD pricing/margin cases, packaging & halal coordination, 3-agency media pitching, and flagship event execution.",
        strategy:
          "Double down on verified growth pockets (school channel), broaden household trial with accessible pack architecture (Oligo 350g) and flavour innovation (Oligo Hazelnut), reallocate media from ATL production into creators, and anchor earned PR around iconic Malaysian endurance moments.",
        execution:
          "Launched Oligo 350g (Aug 2026) with a sales-force distribution contest; coordinated R&D, packaging, regulatory, trade and finance to take Oligo Hazelnut through artwork, EAN barcodes and halal submission; activated Oligo as exclusive malt beverage at The Sky Race Merdeka 118 (9,000+ climbers); led Power Root’s 4-day, 8-brand MITEC Absolut Bazaar execution & post-mortem; and ran a 3-agency media pitch.",
        deliverables:
          "2027 CEO/Director brand strategy, NIQ target consumer profile, NPD P&L & margin cases, multi-year IP partnership phased budget case, Absolut Bazaar investment-reset post-mortem, and Sky Race renewal negotiation case.",
        outcomes:
          "Commercial sell-in reviews surfaced +99% growth in Oligo’s school channel; Always-On 2026 social reached 2.8M+ combined views; Absolut Bazaar delivered 2.2M+ digital reach (22× target, collective 8-brand effort with Oligo leading packaged brand sales); Sky Race earned Malay Mail, Harian Metro & Remaja press; and the 3-agency media pitch appointed our partner below first-plan budget.",
        learnings:
          "Post-mortems matter as much as launches: auditing actual cost-per-view and event ROI gave leadership the clarity to reset large-format sponsorship economics and negotiate tougher 2027 renewal terms.",
        competencies: [
          "Brand Strategy & P&L",
          "NPD & Regulatory Coordination",
          "NIQ Consumer Insight",
          "Media Agency Pitching",
          "Sponsorship ROI & Negotiation",
        ],
      },
    },
    {
      id: "milo-rtd",
      number: "03",
      company: "Nestlé Malaysia",
      brandColor: "#0E6838",
      year: "Sep 2023 – Aug 2024",
      ownership: "Employer-Owned Corporate Work",
      pathways: ["brand"],
      category: "brand",
      title: "MILO & RTD — Integrated Consumer Marketing",
      subtitle:
        "Executing nationwide festive activation, product launch support, and commercial school-channel training inside Malaysia’s most iconic Ready-to-Drink portfolio.",
      headlineMetrics: ["Hari Raya 2024 RTD", "MILO Boost Up", "BD School Training"],
      diagram: {
        label: "Conceptual Execution Architecture (Original Nestlé campaign assets remain employer-confidential)",
        nodes: [
          "National Brand Calendar",
          "Contest & POSM Design",
          "Roadshows & Retail Activation",
          "BD School-Channel Enablement",
        ],
      },
      sections: {
        context:
          "Nestlé’s Ready-to-Drink portfolio—anchored by MILO—operates at nationwide scale across hypermarkets, convenience stores, traditional trade, and institutional channels during peak Malaysian festive seasons.",
        problem:
          "Peak festive campaigns like Hari Raya and new sub-range launches (MILO Boost Up) require tight synchronisation between consumer promotions, in-store visibility, roadshow logistics, and frontline Business Development execution.",
        role:
          "Brand Marketing Executive (RTD) responsible for executing nationwide Hari Raya 2024 RTD campaigns, leading selected MILO Boost Up launch campaigns, and building school-channel training for Business Development.",
        strategy:
          "Pair high-impact festive retail theatre and clear consumer contest mechanics with practical commercial training so frontline sales teams could convert brand demand into sustained school-channel distribution.",
        execution:
          "Orchestrated Ready-to-Drink Hari Raya 2024 execution across consumer contest mechanics, POSM rollout, roadshows and retail activation; managed selected MILO Boost Up launch deliverables; and authored and delivered dedicated school-channel entry and growth training for Business Development.",
        deliverables:
          "Hari Raya 2024 integrated campaign rollout (contests, POSM, roadshows), MILO Boost Up campaign assets, and the Business Development school-channel training programme.",
        outcomes:
          "Delivered full nationwide festive execution on schedule across retail and roadshow touchpoints, equipped Business Development teams with repeatable school-channel playbooks, and built the exact channel-execution discipline later applied to Power Root’s school channel.",
        learnings:
          "A national campaign only wins in the last three feet of the shop floor. Equipping Business Development teams with clear, practical channel playbooks multiplies every ringgit spent above the line.",
        competencies: [
          "Integrated Campaign Execution",
          "Retail Activation & POSM",
          "Consumer Contest Mechanics",
          "Cross-Functional Coordination",
          "Commercial Training",
        ],
      },
    },
    {
      id: "samsung-sconnect",
      number: "04",
      company: "Samsung Malaysia",
      brandColor: "#1636A8",
      year: "2021–2023",
      ownership: "Employer-Owned Corporate Work",
      pathways: ["digital"],
      category: "digital",
      title: "Samsung S-Connect — Digital Platform Implementation",
      subtitle:
        "Translating messy field-sales realities across sell-in, sell-through and sell-out into testable IT requirements, rigorous UAT, and sales-team adoption.",
      headlineMetrics: ["3 Sales Flows Mapped", "End-to-End UAT", "Sales Playbook & Training"],
      diagram: {
        label: "Conceptual Platform Rollout Workflow (Internal Samsung S-Connect UI remains employer-confidential)",
        nodes: [
          "Field Sales Discovery",
          "IT Business Requirements",
          "UAT (Stock, Limits, BOM)",
          "Playbook & Sales Training",
        ],
      },
      sections: {
        context:
          "Samsung Malaysia rolled out S-Connect to digitise visibility and ordering across sell-in, sell-through, and sell-out workflows for internal sales teams and trade partners.",
        problem:
          "Enterprise sales platforms fail when IT builds against assumptions rather than field realities—incorrect product order limits, broken imagery, or mis-mapped bill-of-materials (BOM) bundle codes can cause order errors right during peak launches.",
        role:
          "Management Associate acting as the commercial-to-IT bridge: documenting business requirements, designing and executing UAT test cases, authoring the user playbook, and training the sales team.",
        strategy:
          "Map real sales order workflows end-to-end before development sign-off, test edge cases ruthlessly during UAT, and treat user enablement (playbook + hands-on training) as part of the product rather than an afterthought.",
        execution:
          "Documented business requirements with IT across sell-in, sell-through and sell-out flows; conducted UAT covering inventory visibility, product order limits, product imagery, and BOM-code bundle mapping; resolved defects with IT prior to go-live; then wrote the user playbook and trained field sales.",
        deliverables:
          "Commercial business requirements specification, UAT test matrix & defect validation sign-offs, S-Connect user playbook, and live sales-team training sessions.",
        outcomes:
          "Delivered validated platform readiness across core sales workflows and equipped field sales teams with clear self-serve guidance, reducing rollout friction at launch.",
        learnings:
          "Prioritising real commercial edge cases during UAT slowed sign-off slightly—a deliberate trade-off that prevented far costlier order confusion once field sales went live.",
        competencies: [
          "Digital Product Requirements",
          "User Acceptance Testing (UAT)",
          "BOM & Inventory Mapping",
          "Change Management & Training",
          "IT–Business Translation",
        ],
      },
    },
    {
      id: "samsung-ecommerce",
      number: "05",
      company: "Samsung Malaysia",
      brandColor: "#1636A8",
      year: "2021–2023",
      ownership: "Employer-Owned Corporate Work",
      pathways: ["brand", "digital"],
      category: "brand",
      title: "Samsung — E-Commerce & Commercial Growth",
      subtitle:
        "Driving flagship Galaxy foldable launches at Courts Malaysia, peak 11.11 / 12.12 marketplace campaigns on Lazada & Shopee, and validated BI distributor reporting.",
      headlineMetrics: ["Galaxy Z Fold5 Launch", "11.11 / 12.12 Mega Sales", "Tableau & Qlik Validation"],
      diagram: {
        label: "Commercial & Marketplace Operating Loop (Internal Samsung dashboards remain confidential)",
        nodes: [
          "SKU Forecasting & Targets",
          "Display & Trade-In Mechanics",
          "11.11 / 12.12 Marketplace",
          "Tableau / Qlik Validation",
        ],
      },
      sections: {
        context:
          "Spanning Samsung’s E-Commerce, Product Marketing, Brand Governance, and Mass Merchant Key Account teams, commercial execution required balancing premium flagship positioning with high-velocity retail and marketplace targets.",
        problem:
          "High-ticket foldable smartphones (Galaxy Z Fold / Flip) demanded disciplined SKU-level sell-in planning, compelling trade-in conversion mechanics, and trustworthy distributor reporting across offline and online channels.",
        role:
          "Key Account Manager for Courts Malaysia (Dec 2022 – Sep 2023) and Management Associate across four rotations (Oct 2021 – Dec 2022), plus student mentor for Samsung Solve for Tomorrow.",
        strategy:
          "Connect granular SKU forecasting and in-store display optimisation with promotional conversion levers (trade-in programmes and mega-sale marketplace events) backed by validated distributor dashboards.",
        execution:
          "Managed monthly sell-in planning for Courts Malaysia and drove the Galaxy Z Fold5 retail launch through SKU forecasting, display optimisation and sell-out analysis; ran 11.11 and 12.12 campaigns on Lazada and Shopee; drove the Galaxy Z Fold3/Flip3 Exclusive Trade-In Programme; defined & validated Tableau and Qlik Sense distributor dashboard requirements; and mentored a student team in Samsung Solve for Tomorrow.",
        deliverables:
          "Courts Malaysia monthly sell-in forecasts & Z Fold5 launch plan, 11.11 / 12.12 Lazada & Shopee campaign execution, Fold3/Flip3 Trade-In rollout, and Tableau/Qlik Sense reporting requirements & validation sign-offs.",
        outcomes:
          "Delivered end-to-end flagship retail launch execution at Courts Malaysia, executed peak year-end e-commerce campaigns across both major Malaysian marketplaces, validated accurate distributor BI outputs, and mentored a student team to 1st place in Samsung Solve for Tomorrow.",
        learnings:
          "Owning a retail key account teaches you to read sell-out velocity early—when you understand stock cover and margin at SKU level, every marketing campaign becomes sharper.",
        competencies: [
          "Key Account Management",
          "SKU Forecasting & Sell-Out Analysis",
          "Marketplace E-Commerce (Lazada/Shopee)",
          "BI Requirements & Validation",
          "Flagship Product Marketing",
        ],
      },
    },
    {
      id: "ai-transformation",
      number: "06",
      company: "Power Root",
      brandColor: "#223D31",
      year: "2025–Present",
      ownership: "Employer-Owned Corporate Work (Led Internally)",
      pathways: ["digital"],
      category: "digital",
      title: "AI Marketing Transformation — Team Enablement & Workflow Development",
      subtitle:
        "Turning ad-hoc AI experimentation into a structured, human-approved operating model for a lean 10-person Brand & Content team.",
      headlineMetrics: ["RM11,000 Saved (2026)", "8 Custom Claude Skills", "10 Staff Enabled"],
      visuals: [
        {
          src: "./assets/images/xp-3d-commercial.jpg",
          caption: "Example output from the in-house AI creative visual workflow (XP Energy Dual-SKU 3D concept)",
        },
      ],
      diagram: {
        label: "Multi-Agent Marketing OS Architecture (Human approval enforced at every release gate)",
        nodes: [
          "Commercial Brief",
          "Orchestrator Agent",
          "6 Specialist Skills",
          "Human Brand Sign-Off",
        ],
      },
      sections: {
        context:
          "A lean 10-person Brand & Content team managing multiple FMCG brands faced growing demand for decks, sales analysis, procurement documents, and rapid social visuals while protecting A&P budgets.",
        problem:
          "Generic AI prompting created inconsistent quality, off-brand visual ‘slop’, and duplicated effort across colleagues—while external agency visual production drained brand budgets.",
        role:
          "Main point of contact for AI adoption at Power Root: designed the multi-agent workflow, built 8 custom Claude skills, introduced AI visual/video production, set training guidelines, and organised a 3-day externally facilitated workshop.",
        strategy:
          "Position AI as an efficiency multiplier—never as an autonomous replacement for brand judgement. Standardise recurring workflows into reusable skills with defined handoffs, prove real cost savings first, and upskill the whole team together.",
        execution:
          "Built 8 custom Claude skills for sales decks, reporting, procurement paperwork, and visual/video prompting; designed a multi-agent workflow (orchestrator + 6 specialists for design, copy, briefs, finance paperwork, research, and timelines); produced campaign visuals in-house using Higgsfield, Kling, Google Flow/Veo and Nano Banana; and ran a 3-day externally facilitated AI workshop for all 10 Brand & Content staff.",
        deliverables:
          "8 reusable Claude skills, Multi-Agent Marketing OS workflow with handoff specs, AI visual production pipeline, team training guidelines, and 3-day workshop curriculum.",
        outcomes:
          "Saved RM11,000 in external agency visual production costs in 2026 (individual initiative); enabled 10 Brand & Content colleagues with practical, repeatable workflows; and embedded mandatory human review so quality and budget discipline remain intact.",
        learnings:
          "The hardest part of AI transformation isn’t writing prompts—it’s designing clear human approval gates and workflows simple enough that busy marketers actually reach for them next month.",
        competencies: [
          "AI Transformation Leadership",
          "Agentic Workflow Architecture",
          "Prompt & Skill Engineering",
          "Change Management & Upskilling",
          "Creative AI Production",
        ],
      },
    },
    {
      id: "marketing-ops",
      number: "07",
      company: "Power Root",
      brandColor: "#223D31",
      year: "2025–2026",
      ownership: "Employer-Owned Corporate Work",
      pathways: ["digital", "brand"],
      category: "digital",
      title: "Marketing Operations — A&P Tracking, BI Dashboards & Process Automation",
      subtitle:
        "Eliminating manual reporting friction across six fragmented sales exports, quotation-driven A&P tracking, and rapid AI web prototyping.",
      headlineMetrics: ["6 Exports Reconciled", "Auto A&P Tracker", "Oligo Web Prototype"],
      diagram: {
        label: "Commercial Reporting & A&P Operations Pipeline",
        nodes: [
          "Drive Quotations / 6 Exports",
          "Reconciliation & Parsing",
          "Power BI & A&P Tracker",
          "CEO / Director Decisions",
        ],
      },
      sections: {
        context:
          "Managing multi-brand A&P budgets and monthly national sell-in reviews required pulling data from six separate Excel exports and reconciling agency quotations manually across Google Drive.",
        problem:
          "Manual data collation delayed visibility into channel growth pockets and A&P commitment levels, while static slide briefs slowed down external agency website builds.",
        role:
          "Designed and built the monthly sell-in reconciliation model, Power BI dashboards (built with AI coding tools: Codex & Claude Code), automated Google Drive-to-A&P tracker, and Oligo brand-experience website prototype.",
        strategy:
          "Keep underlying commercial numbers transparent and finance-auditable in Excel while layering lightweight automation, Power BI visualisations, and working prototypes to cut cycle time.",
        execution:
          "Reconciled six Excel exports from SKU to channel level every month and generated Power BI dashboards via AI coding tools; automated the A&P budget tracker so uploading vendor quotations to Google Drive updates commitments automatically; and prototyped the Oligo brand-experience website with AI tools before handing it to the agency for launch adaptation.",
        deliverables:
          "Monthly SKU-to-channel sell-in engine, Power BI commercial dashboards, automated Google Drive A&P tracker, and interactive Oligo website prototype.",
        outcomes:
          "Surfaced +99% Oligo school-channel growth to anchor 2027 CEO/Director brand plans; cut manual A&P tracker upkeep through Drive automation; and gave the web agency a working Oligo prototype instead of static wireframes.",
        learnings:
          "A working prototype or automated sheet beats a 40-slide requirements deck—shipping something tangible aligns finance, leadership, and agencies in half the time.",
        competencies: [
          "Commercial Data Reconciliation",
          "Power BI (AI-Assisted Build)",
          "Process Automation (Google Workspace)",
          "Rapid Web Prototyping",
          "A&P Financial Governance",
        ],
      },
    },
    {
      id: "xp-prize-draw",
      number: "08",
      company: "Power Root",
      brandColor: "#C93A22",
      year: "2026",
      ownership: "Employer-Owned Corporate Work",
      pathways: ["digital"],
      category: "digital",
      title: "XP Prize Draw Engine — Building a Live Consumer Engagement Product",
      subtitle:
        "Shipping a verifiable, broadcast-ready Instagram Live contest product on Google Forms, Sheets & Apps Script—complete with audit logging and an offline fallback.",
      headlineMetrics: ["Duplicate Removal", "Full Audit Log", "Offline Fallback Added"],
      diagram: {
        label: "Live Contest Product Architecture (Resilient Broadcast Mode)",
        nodes: [
          "Google Forms Entries",
          "Sheets + Dedupe Script",
          "Logged Winner Draw",
          "IG Live Display + Offline Mode",
        ],
      },
      sections: {
        context:
          "During XP Energy’s 2026 retail and community activations, live Instagram contest draws needed to feel exciting on screen while meeting strict internal audit and fairness expectations.",
        problem:
          "Spreadsheets and random number generators look amateur on Instagram Live, risk drawing duplicate winners, leave no verifiable audit trail, and break down completely if external web hosting fails mid-broadcast.",
        role:
          "Sole product builder—defined contest requirements, wrote the Google Apps Script backend logic, built the full-screen live broadcast UI, and engineered the offline fallback.",
        strategy:
          "Build on transparent Google Workspace infrastructure (Forms + Sheets + Apps Script) so brand and finance teams could inspect entries directly, trading custom backend complexity for operational speed and auditability.",
        execution:
          "Connected Google Forms entry capture to a structured Sheets ledger; scripted automated duplicate-winner removal and timestamped audit logging via Apps Script; built a full-screen Instagram Live winner display; and engineered an offline fallback mode after encountering an external hosting failure during live operations.",
        deliverables:
          "End-to-end Google Forms → Sheets → Apps Script draw engine, automated deduplication & audit log, Instagram Live broadcast display view, and offline fallback package.",
        outcomes:
          "Deployed live for XP Energy consumer draws, guaranteed traceable winner verification for internal governance, and eliminated single-point-of-failure broadcast risk via the offline fallback (draw-app impact kept strictly separate from retail sell-in metrics).",
        learnings:
          "Real product management starts after launch day: experiencing a hosting failure in production forced a better, resilient offline architecture that made the tool genuinely dependable.",
        competencies: [
          "Product Prototyping & Shipping",
          "Google Apps Script",
          "Audit & Governance Design",
          "Live Broadcast UX",
          "Operational Resilience",
        ],
      },
    },
  ],

  /* Section 05 — Built Independently (strict ownership & lifecycle clarity) */
  independentProjects: [
    {
      id: "pantas-studio",
      name: "Pantas Studio",
      ownership: "Independent Venture",
      status: "Active Studio · Spec & Client Pathways",
      tone: "forest",
      tagline: "Brand thinking. AI speed.",
      description:
        "An independent AI-enabled creative studio founded by Aiman for Malaysian consumer and D2C brands—focused on commercial key visuals, short-form Meta/TikTok video ads, and structured hook testing.",
      highlights: [
        "Starts from the brand brief and Malaysian cultural context rather than generic AI templates.",
        "Tests distinct creative hooks (attention, CTR, cost-per-purchase) while holding core edit structure constant.",
        "Pitch decks include clearly labelled speculative concepts (e.g., Nudecco hook tests, Green Doors concept)—distinguished transparently from paid client commissions.",
      ],
      ctaLabel: "Inquire via Pantas Studio",
      ctaHref: "mailto:pantas.studio26@gmail.com?subject=Pantas%20Studio%20Inquiry",
    },
    {
      id: "wedding-event-os",
      name: "Wedding Event OS",
      ownership: "Independent Personal Project",
      status: "Launched & Operated Live (400 Guests)",
      tone: "lime",
      tagline: "One guest spreadsheet. Two calm live interfaces.",
      description:
        "An independently engineered two-part web application built for a 400-guest reception—separating fast front-desk check-in for the wedding planner from instant QR seating & wayfinding on guests’ phones.",
      highlights: [
        "Direct spreadsheet upload preserved the planner’s existing master guest list with zero manual migration.",
        "Operated live on the event day alongside the wedding planner during peak guest arrivals.",
        "Companion independent builds include a product-sample testing tracker, survey form, and live response dashboards.",
      ],
    },
    {
      id: "ai-marketing-os",
      name: "AI Marketing Operating System",
      ownership: "Independent Architecture · Applied Internally",
      status: "Working System (8 Skills · 6 Specialists)",
      tone: "forest",
      tagline: "Structured multi-agent handoffs with mandatory human sign-off.",
      description:
        "A modular marketing workflow architecture combining an orchestrator, specialist agent roles (design, copy, briefs, finance paperwork, research, timelines), and human approval gates.",
      highlights: [
        "Eliminates repetitive prompt engineering by codifying brand guardrails and required inputs per task.",
        "Operationalised across a 10-person corporate marketing team while remaining transferable to other lean teams.",
        "Built around one rule: AI accelerates preparation and first drafts; people own strategy and final approval.",
      ],
    },
    {
      id: "myr-credit-monitor",
      name: "MYR Credit Monitor & Rating Benchmark",
      ownership: "Independent Concept",
      status: "Working Prototype (Sample Issuers)",
      tone: "slate",
      tagline: "Two dashboards replace scattered checks—removing manual collation, not judgment.",
      description:
        "An independent financial monitoring workflow concept pairing a daily 8am Malaysia macro & sector Credit News Monitor with a quarterly 6-factor Credit Rating Benchmark comparing internal scores against RAM and MARC.",
      highlights: [
        "Built using real Malaysian macro/sector news paired with sample issuers for demonstration.",
        "Covers 3 of 7 analyst workflow steps (daily news triage, 8-quarter ratio tracking, agency score comparison) while keeping credit opinion human-authored.",
        "Clearly classified as a working prototype / independent product concept—not an employer production deployment.",
      ],
    },
    {
      id: "horeca-strategy",
      name: "Independent Brand Strategy Proposals",
      ownership: "Speculative Outside-In Work",
      status: "Speculative Concept · Not Commissioned",
      tone: "slate",
      tagline: "Commercial brand strategy built from public market data.",
      description:
        "Self-initiated strategic proposals—including a December 2026 Malaysian HoReCa dairy & culinary market entry plan structuring a 90-day Klang Valley pilot (40 outlets, 2 hotels) across five cheese brands, plus brand revitalisation concepts.",
      highlights: [
        "Demonstrates top-down executive structuring: commercial sizing, portfolio role definition, phased pilot economics (~RM173K prove-then-scale gate), and risk management.",
        "Includes creative brand revitalisation concepts (e.g., Chesdale concept films and jingles).",
        "Explicitly flagged as outside-in speculative strategic work—never commercially commissioned or launched.",
      ],
    },
  ],

  /* Section 06 — How I Work (6-stage methodology + value chain) */
  methodology: {
    valueChain: [
      "Consumer Insight",
      "Business Opportunity",
      "Product or Campaign",
      "Execution System",
      "Business Outcome",
    ],
    stages: [
      {
        step: "01",
        name: "Discover",
        headline: "Start with reconciled data and shelf reality—not assumptions.",
        description:
          "Audit SKU-level sell-in, NIQ household purchase data, field-sales bottlenecks, and cultural contexts before writing a brief or a line of code.",
        proof: "Reconciled 6 national Excel exports at Power Root; mapped real Samsung sales-order edge cases before S-Connect UAT.",
      },
      {
        step: "02",
        name: "Strategise",
        headline: "Define where to play, the margin case, and the trade-offs.",
        description:
          "Turn insight into sharp commercial choices—channel focus, pricing & P&L guardrails, media reallocation, and phased pilot economics.",
        proof: "Anchored 2027 CEO/Director brand plans on +99% Oligo school growth; structured a 3-agency media pitch won below first-plan budget.",
      },
      {
        step: "03",
        name: "Build",
        headline: "Ship tangible prototypes, creative assets, and systems.",
        description:
          "Move from slides into working artefacts—whether an NPD launch pack, an AI website prototype, a live Apps Script draw engine, or custom Claude skills.",
        proof: "Built XP Prize Draw Engine, Wedding Event OS (400 guests), Oligo AI web prototype, and 8 reusable Claude skills.",
      },
      {
        step: "04",
        name: "Execute",
        headline: "Run it on the shop floor, arena floor, or live broadcast.",
        description:
          "Lead cross-functional execution across Sales, Finance, R&D, Regulatory, IT, and agencies—staying close enough to the ground to catch friction early.",
        proof: "Operated Absolut Bazaar MITEC (8 brands), Merdeka 118 Sky Race (9,000+ climbers), Redline Dead Hang, and Hari Raya 2024 RTD nationwide.",
      },
      {
        step: "05",
        name: "Measure",
        headline: "Audit real return honestly—separating reach, sales, and cost.",
        description:
          "Track cost-per-view, agency savings, sell-in velocity, and operational reliability with transparent spreadsheets, audit logs, and Power BI dashboards.",
        proof: "Audited Absolut Bazaar at 2.2M+ reach & RM0.013/view; tracked RM11K verified 2026 AI visual savings; validated Tableau/Qlik BI outputs.",
      },
      {
        step: "06",
        name: "Optimise",
        headline: "Institutionalise what works so the team moves faster next month.",
        description:
          "Turn one-off wins into playbooks, renewal negotiation cases, offline fallbacks, and team workshops that compound capability over time.",
        proof: "Added offline fallback to XP draw app; ran 3-day AI workshop for 10 staff; built Sky Race 2027 renewal case to defend brand rights.",
      },
    ],
  },

  /* Section 07 — Tools & Capabilities (6 business-outcome categories) */
  capabilities: [
    {
      title: "Brand Strategy & Marketing",
      outcome: "Turn consumer insight and category positioning into executable annual calendars, launches, and cultural activations.",
      items: [
        "Annual brand planning",
        "NPD & packaging commercialisation",
        "Integrated ATL / BTL / KOL campaigns",
        "Trade & experiential activation",
        "Media agency pitching & briefs",
      ],
    },
    {
      title: "Digital Product Management",
      outcome: "Bridge commercial workflows and technical delivery—from requirements and UAT through live operational tools.",
      items: [
        "Business requirements & UAT",
        "Google Apps Script",
        "Web & dashboard prototyping",
        "User playbooks & rollout training",
        "Audit-logged operational apps",
      ],
    },
    {
      title: "AI & Agentic Workflows",
      outcome: "Compress repetitive team work and accelerate first drafts while keeping human brand judgement at the sign-off gate.",
      items: [
        "Claude (Skills, Projects, Claude Code)",
        "ChatGPT & Codex",
        "Gemini",
        "Multi-agent orchestration",
        "Human-in-the-loop governance",
      ],
    },
    {
      title: "Commercial & Financial Analysis",
      outcome: "Ground every pricing, A&P, and sponsorship decision in reconciled SKU numbers and auditable P&L cases.",
      items: [
        "Excel (SKU-to-channel reconciliation)",
        "Power BI (AI-assisted builds)",
        "NIQ Discovery & Qualifio",
        "NPD pricing & margin cases",
        "Tableau & Qlik Sense (requirements & validation)",
      ],
    },
    {
      title: "Creative Direction & Production",
      outcome: "Produce commercial-grade key visuals and testable short-form video hooks at a fraction of legacy agency timelines.",
      items: [
        "Higgsfield & Kling",
        "Google Flow / Veo & Nano Banana",
        "Meta & TikTok ad platforms",
        "Canva & PowerPoint",
        "Hook-based creative testing",
      ],
    },
    {
      title: "Business Transformation",
      outcome: "Upskill lean teams and automate everyday bottlenecks so new ways of working actually stick past month one.",
      items: [
        "AI adoption roadmaps & guidelines",
        "Team workshops & enablement",
        "Google Workspace & Drive automation",
        "Post-mortem investment resets",
        "Lazada & Shopee seller platforms",
      ],
    },
  ],

  /* Section 08 — Education & Professional Development */
  education: [
    {
      institution: "University of Manchester",
      degree: "BA (Economic and Social Studies) (Hons) Accounting and Finance",
      honours: "Upper Second-Class Honours (2:1)",
      status: "Awarded July 2021 · Sep 2018 – Jul 2021",
      badge: "Completed",
    },
    {
      institution: "Chartered Institute of Marketing (CIM)",
      degree: "Level 6 Diploma in Professional & Digital Marketing",
      honours: "Strategic marketing, digital optimisation & commercial planning",
      status: "In Progress · Expected April 2027",
      badge: "In Progress",
    },
  ],
};
