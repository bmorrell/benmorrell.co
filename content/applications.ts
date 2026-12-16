// Per-application landing pages. One entry = one page at /{slug}.
// `/target` appends an entry here when it generates an application; each page is noindex + unlinked.

export type Application = {
  slug: string; // {company}-{short-role}, e.g. "vercel-partnerships"
  company: string;
  role: string;
  headline: string; // hero line, tailored to this role
  sub: string; // 1-2 supporting lines
  why: { title: string; body: string }[]; // 3-4 tailored proof points
  differentiator: string; // the one rare thing for this company
  metrics: { value: string; label: string }[]; // focused proof strip
  coverLetter?: string; // path under /public, e.g. "/letters/vercel-partnerships.pdf"
  // --- Optional expansive sections. Omit them and the page renders the standard template. ---
  deployments?: { place: string; meta: string; detail: string }[]; // field-deployment map
  approach?: { title: string; body: string }[]; // forward-looking: how I'd attack the role
  longWayRound?: boolean; // show the canonical sailing-years section (remote / self-directed roles)
};

export const applications: Application[] = [
  {
    slug: "vercel-partnerships",
    company: "Vercel",
    role: "Partner Lead, EMEA",
    headline: "A partnerships leader who actually builds on Vercel.",
    sub: "18+ years of partner-led GTM across EMEA and APAC, and I ship with Next.js and the AI SDK myself. I would bring both to your EMEA partner ecosystem.",
    why: [
      {
        title: "Partner-sourced pipeline at scale",
        body: "At Brightcove I recruited 15+ ISV and agency partners and ran regional execution of the global partner program. The channel drove 35% of regional pipeline while I grew the region from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "Strategic partner deals closed",
        body: "Through Ziplake I structured and closed an exclusive global reseller agreement through the Roche Diagnostics channel, plus Tier-1 technology partnerships including Aptos ($500K).",
      },
      {
        title: "Co-sell with the field, across EMEA",
        body: "I turn agencies, ISVs and SIs into real co-sell pipeline with regional sales, and I have operated and transacted across 15+ countries.",
      },
    ],
    differentiator:
      "I build on Vercel. This site runs on it, I ship with Next.js and the AI SDK, and I build LLM agents and MCP servers of my own. That means I can hold my own with your product team and, more importantly, with the technical partners deploying on your platform.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "15+", label: "countries operated across" },
    ],
    coverLetter: "/letters/vercel-partnerships.pdf",
  },
  {
    slug: "crowdstrike-alliances",
    company: "CrowdStrike",
    role: "VP, Europe Alliances & Channels",
    headline: "A partner ecosystem leader who is fluent in the technology.",
    sub: "18+ years turning ISVs, SIs and resellers into partner-sourced revenue across EMEA and APAC, and I build AI-native GTM tooling myself. I would bring both to Europe's alliances organisation.",
    why: [
      {
        title: "Partner-sourced pipeline at scale",
        body: "At Brightcove I recruited 15+ strategic ISV and agency partners and ran regional execution of the global partner programs. The channel drove 35% of regional pipeline while I grew the region from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "Strategic alliances closed and operationalised",
        body: "Through Ziplake I structured an exclusive global reseller agreement through the Roche Diagnostics channel, plus Tier-1 technology partnerships including Aptos ($500K), and built the forecasting, contracting and CRM cadence behind them.",
      },
      {
        title: "Co-sell with the field, metrics-driven",
        body: "I turn ISVs, SIs and resellers into real co-sell pipeline with regional sales, on a QBR and pipeline-review cadence, and I have led distributed teams across 15+ countries.",
      },
    ],
    differentiator:
      "Most alliances leaders can brief the technology but can't build it. An MEng and an engineering start mean I hold my own in a partner's technical review, and I don't just talk about AI: I ship my own GTM tooling and a production MCP server. For an AI-native platform, that is an alliances leader who already works the way the company does.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "15+", label: "strategic ISV and agency partners recruited" },
    ],
    coverLetter: "/letters/crowdstrike-alliances.pdf",
  },
  {
    slug: "enode-partnerships",
    company: "Enode",
    role: "Partnerships Manager",
    headline: "A partnerships closer who can talk to the OEM's engineers, not just its buyer.",
    sub: "18+ years sourcing, negotiating and closing OEM and technology partnerships end-to-end, and I build API and AI tooling myself. I would bring both to Enode's OEM ecosystem.",
    why: [
      {
        title: "OEM partnerships closed end-to-end",
        body: "For an IoT hardware company I sourced, negotiated and closed an exclusive global reseller agreement through the Roche Diagnostics channel, a seven-figure, three-year deal I ran from cold outreach to signed contract, which drove NHS sales and a ten-year deal in the Netherlands.",
      },
      {
        title: "Partner channels grown into real pipeline",
        body: "At Brightcove I recruited 15+ strategic technology partners that grew to 35% of regional pipeline, and led the team that closed the company's largest global deal at ~$4M ARR while growing the region from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "The playbook built, not just worked",
        body: "At Livepeer I built the partnerships operating system from scratch, sourcing, contracting cadence, forecasting and CRM, and signed Tier-1 partners including a $500K deal with Aptos.",
      },
    ],
    differentiator:
      "Enode wants someone who can redesign the partnerships playbook with AI. I don't just use AI tools, I build them: my own AI agents, MCP servers and GTM automation, and I advise API-first founders. That means I can rebuild the process with AI and hold a credible conversation with an OEM's API team, not only its commercial one.",
    metrics: [
      { value: "7-figure", label: "OEM channel deal closed end-to-end" },
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
    ],
    coverLetter: "/letters/enode-partnerships.pdf",
  },
  {
    slug: "elevenlabs-partnerships",
    company: "ElevenLabs",
    role: "Revenue Partnerships, Southern Europe",
    headline: "A partner programme built from zero, by someone fluent in the API.",
    sub: "18+ years standing up reseller, integrator and consulting-partner programmes from 0 to 1 across EMEA and APAC, and I build on AI APIs myself. I am based in Valencia and would build your Southern Europe partner programme.",
    why: [
      {
        title: "Partner programmes built from scratch",
        body: "At Watching That I built the partnerships function from nothing and signed Brightcove, a partner the company had chased for three to four years, plus resellers and technology partners across Europe, the US and APAC. Standing up a programme 0 to 1 is the part of the job I like most.",
      },
      {
        title: "Systems integrators and resellers closed",
        body: "Opening APAC for Encoding.com from a written thesis, I signed the region's largest systems integrator and grew qualified pipeline 1200%. Through Ziplake I structured an exclusive global reseller agreement through the Roche Diagnostics channel.",
      },
      {
        title: "Partner-sourced pipeline at scale, with co-sell",
        body: "At Brightcove I recruited 15+ ISV and agency partners that drove 35% of regional pipeline, ran regional execution of the global partner programme, and grew the region from ~$4M to ~$11.5M ARR.",
      },
    ],
    differentiator:
      "You are enabling integrators and resellers to build on a voice-AI API. My background is an MEng and a presales-to-VP path, and today I build production AI tooling myself, LLM and API applications and a production MCP server among them. Comfortable with technical, API-first products is not a box I tick, it is how I work.",
    metrics: [
      { value: "0 → 1", label: "partnerships function built from scratch" },
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
    ],
    coverLetter: "/letters/elevenlabs-partnerships.pdf",
  },
  {
    slug: "metabase-partnerships",
    company: "Metabase",
    role: "Head of Partnerships",
    headline: "A partner function built from zero, by someone fluent in the AI and data stack.",
    sub: "18+ years building partner-led GTM across B2B SaaS, AI and data infrastructure, and I ship LLM agents and MCP servers myself. I would build Metabase's partner function from the ground up.",
    why: [
      {
        title: "A partnerships function built from scratch",
        body: "At Watching That I built the partnerships function from nothing and signed Brightcove, a partner the company had chased for three to four years, plus more across Europe, the US and APAC. Standing up the function 0 to 1 is the part of the job I like most.",
      },
      {
        title: "Partners turned into measurable pipeline",
        body: "At Brightcove I recruited 15+ ISV and agency partners and ran regional execution of the global partner program. The channel drove 35% of regional pipeline while I grew the region from ~$4M to ~$11.5M ARR. Pipeline, not logos on a slide.",
      },
      {
        title: "The systems and cadences behind the relationships",
        body: "At Livepeer I built the commercial operating system from scratch, forecasting, contracting cadence, CRM and partner reporting, and signed Tier-1 partners including a $500K deal with Aptos. That is what turns partnerships into a repeatable, measurable function.",
      },
    ],
    differentiator:
      "Metabase's most important partners are AI vendors and data warehouse providers, and I build the same class of technology myself: LLM agents, MCP servers and GTM automation. That means I can hold my own with the solutions engineers who influence deals in the field, not just the execs who sign them. You want someone credible at every altitude. I have been the solutions engineer and the VP, and I am still hands-on in the stack today.",
    metrics: [
      { value: "0 → 1", label: "partnerships function built from scratch" },
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
    ],
    coverLetter: "/letters/metabase-partnerships.pdf",
  },
  {
    slug: "sales-decision-tools-partnerships",
    company: "Early-stage decision-intelligence company",
    role: "Director, Strategy & Partnerships (Fractional)",
    headline: "I find the market for something new, then prove it with paid traction.",
    sub: "18+ years taking early, complex products to market from a thesis, building the first partnerships, and turning what works into a repeatable commercial playbook. Fractional and fully remote is how I already work.",
    why: [
      {
        title: "Early and complex, taken to paid traction",
        body: "Opening APAC for Encoding.com, I started from a written market-entry thesis, chose the markets, ran the roadshow and developed the pipeline myself. Qualified pipeline grew 1200%, I signed the region's largest systems integrator, and I closed multiple six-figure ARR contracts.",
      },
      {
        title: "The first partnerships, built from nothing",
        body: "At Watching That I stood up the partnerships function from scratch and signed a partner the company had chased for years. For an IoT company I mapped an ecosystem and landed an exclusive global reseller agreement through the Roche Diagnostics channel.",
      },
      {
        title: "What works, turned into a repeatable playbook",
        body: "At Livepeer I built the commercial operating system, the packaging, pricing, forecasting and contracting cadence that made an early motion repeatable, and I have advised 20+ founders on go-to-market and product-market fit.",
      },
    ],
    differentiator:
      "This role needs someone who can make a new category legible to serious buyers in plain sentences. My background is an engineering degree and a presales-to-VP path, and I build AI tooling myself, so I translate complex, technical products into something a buyer understands and pays for. And I already work exactly the way this seat is structured, fractional and fully remote.",
    metrics: [
      { value: "1200%", label: "qualified pipeline grown, from a market-entry thesis" },
      { value: "20+", label: "founders advised on GTM and product-market fit" },
      { value: "0 → 1", label: "partnership functions built from scratch" },
    ],
    coverLetter: "/letters/sales-decision-tools-partnerships.pdf",
  },
  {
    slug: "linnworks-partnerships",
    company: "Linnworks",
    role: "Global Partnerships Director",
    headline: "A global partner ecosystem, owned end to end.",
    sub: "18+ years building and leading partner ecosystems across EMEA, NORAM and APAC, from ISVs and resellers to marketplace and platform alliances. I would own Linnworks' global partner ecosystem and the distributed team behind it.",
    why: [
      {
        title: "Partner-sourced pipeline at scale",
        body: "At Brightcove I recruited 15+ ISV and agency partners and ran regional execution of the global partner program. The channel drove 35% of regional pipeline while I grew the region from ~$4M to ~$11.5M ARR. Pipeline contribution, reported to the executive team, not logos on a slide.",
      },
      {
        title: "High-value partnerships closed and operationalised",
        body: "Through Ziplake I structured and closed an exclusive global reseller agreement through the Roche Diagnostics channel, a seven-figure, three-year deal that drove NHS sales and a ten-year contract in the Netherlands. Turning a target platform into signed, revenue-producing partnership is a motion I have run repeatedly.",
      },
      {
        title: "Distributed, multi-regional teams led",
        body: "At Brightcove I built and led a 20+ person team across sales, partnerships, solutions and customer success, spanning 15+ countries, with under 10% annual turnover and 80% of promotions grown internally. Leading a partnerships function across EMEA and NORAM is ground I have covered.",
      },
    ],
    differentiator:
      "Linnworks lives or dies by its marketplace and platform integrations, and I can sit with the partner's API and integration team, not just its commercial one. An MEng and a presales-to-VP path mean the technical conversation is native to me, and I still build AI and API tooling myself today. That is a partnerships leader who is credible at every altitude of a technical ecosystem.",
    metrics: [
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
      { value: "7-figure", label: "global reseller channel deal closed" },
    ],
    coverLetter: "/letters/linnworks-partnerships.pdf",
  },
  {
    slug: "wck-role",
    company: "World Central Kitchen",
    role: "Director, Response Technology Operations",
    headline: "I make technology work in the places it usually doesn't.",
    sub: "For 18 years I have designed, built, deployed and supported technology in the field, on deadlines that do not move. Satellite newsgathering kits in Cameroon and Gallipoli, the Beijing Olympics, a national digital transition in Papua New Guinea. I would like to bring that to WCK's Response Technology and Data teams.",
    why: [
      {
        title: "Kit that anyone can deploy",
        body: "At Nine Network I designed and built 20 ruggedised satellite newsgathering kits. Each one paired a laptop with a BGAN satellite terminal and an encoder that got a full broadcast camera down to 256 kbps. I wrote the procedures that went with them, so a camera crew could land somewhere and be live in two or three minutes. I asset tagged every component, kept the inventory accurate, and made sure the kits were tested and ready before anyone needed them. Keeping response kit ready to move is the same job.",
      },
      {
        title: "Being the escalation point",
        body: "As VP at Brightcove I was the escalation point for the region, covering hundreds of customers across 15+ countries on a platform where availability was the product. When a data centre fire in Boston took out one of our critical APIs, I ran the regional response to our emergency protocol. That meant a global bridge call every 30 minutes, and fielding customers in between to reassure them we would maintain availability and service.",
      },
      {
        title: "Building a team and then trusting it",
        body: "I built and led a team of 20+ across Singapore, Mumbai and New Delhi, managing managers as well as individual contributors, with under 10% annual turnover and 80% of promotions grown internally. In Papua New Guinea I trained a station through its analogue to digital switch, then went back to the accommodation so they could run their first digital bulletin without me standing over them. They lost audio for 15 minutes. They also fixed it themselves, and they were better for it.",
      },
    ],
    deployments: [
      {
        place: "Cameroon",
        meta: "Satellite newsgathering",
        detail: "There was no mobile signal at the site, but the BGAN got through. We were the only Australian network able to cover the story, because of the kit. The newsroom trusted it enough to run it live on the 6pm news, and then started promoting the technology on air.",
      },
      {
        place: "Australia",
        meta: "Outside broadcasts, twice a week",
        detail: "Twice a week I was out at sports matches running the truck. Every one of them needed testing and support beforehand, and the equipment had to stay up once we were live. That is where I learnt operational resilience, in conditions that tested it properly.",
      },
      {
        place: "Papua New Guinea",
        meta: "Analogue to digital transition",
        detail: "I spent a few weeks in Port Moresby delivering training, handover and support as a national broadcaster moved to digital. Security was a real concern and we had escorts to and from the station. The people there were welcoming and I learnt a lot about working with a team I had only just met.",
      },
      {
        place: "Myanmar",
        meta: "South-East Asia Games, 2013",
        detail: "Weeks on site in the country's new capital delivering the Games broadcast. The infrastructure was difficult for a lot of reasons at once, and most of the job was working around it.",
      },
      {
        place: "Malaysia",
        meta: "National IPTV build",
        detail: "A large project and weeks on site building an IPTV system for a national telco. Systems integration delivered in country, to a handover date that did not move.",
      },
      {
        place: "Beijing",
        meta: "Olympic Games, 2008",
        detail: "I designed and delivered a national broadcaster's entire digital presence for the Games on my own. Eight weeks on the ground with a crew of 24, and the first time they had filed live and on demand over fibre.",
      },
      {
        place: "Gallipoli, Bali and wildfire zones",
        meta: "Field deployments",
        detail: "The same kits went wherever the story was, including remote locations, fire grounds and commemorations on the other side of the world. That was the point of building them to be picked up and carried.",
      },
    ],
    approach: [
      {
        title: "Standardise so anyone can deploy",
        body: "The reason 20 kits worked is that none of them needed me. Same build every time, labelled parts, and a written procedure someone could follow under pressure without an engineering background. If WCK is centralising in order to scale activations, that is the same exercise. Make the thing repeatable first, then make it teachable.",
      },
      {
        title: "Get readiness right before it matters",
        body: "Accurate inventory, equipment tested before anyone needs it, on call that people actually understand, and a clear escalation path. None of it is interesting and all of it decides whether a team is working on day one or day four.",
      },
      {
        title: "Close the loop after every activation",
        body: "Field teams already know what went wrong. The job is capturing it while it is still fresh and turning it into the next playbook. At Livepeer I built the operating system underneath a global team, including forecasting, cadence, all of the documentation and the training, where there had been none before.",
      },
    ],
    differentiator:
      "In October 2024 the DANA floods hit Valencia, where I live. Valencia lost many lives and what I saw moved me. Thousands of people got up and went without waiting for permission or for government, and I volunteered and went out to the affected zones myself. What I took from it was that organisation alone is not enough, you need a system. I had already directed my family and friends to donate to WCK, because the model put money into local farmers and restaurants and not just meals. Closing the gap between people willing to show up and the systems that make showing up count is the work I want to do.",
    metrics: [
      { value: "20", label: "satellite newsgathering kits I built, maintained and sent worldwide" },
      { value: "2-3 min", label: "from landing on site to filing live" },
      { value: "100%", label: "the minimum delivery level, live and in the field" },
    ],
    longWayRound: true,
  },
  {
    slug: "spire-climate",
    company: "Spire Global",
    role: "Sales Manager, Weather & Climate (EMEA & APAC)",
    headline: "I have bet my family's safety on a weather forecast.",
    sub: "18+ years selling data platforms and APIs across EMEA and APAC, and four and a half years reading the forecast every morning before deciding whether we moved. I would bring both to Spire's weather and climate territory.",
    why: [
      {
        title: "A territory owned, and beaten",
        body: "At Brightcove I owned Asia across 15+ countries and grew it from ~$4M to ~$11.5M ARR as VP, exceeding quota every year at 120%+ attainment. I led the team that closed the company's largest global deal at ~$4M ARR, and grew average account value from $40K to $250K+.",
      },
      {
        title: "Built one of these from nothing before",
        body: "For Encoding.com, an API-first video SaaS, I wrote the APAC market-entry thesis, ran an executive roadshow across Singapore, India, Malaysia and Thailand, grew qualified pipeline 1200%, signed the largest systems integrator in APAC and closed multiple six-figure ARR contracts. All while expanding European accounts including Sky, BBC and ITV. Running EMEA and APAC from one desk is not theoretical for me.",
      },
      {
        title: "Partner ecosystem as leverage, not decoration",
        body: "I recruited 15+ ISV and agency partners at Brightcove and the channel grew to 35% of regional pipeline. Through Ziplake I negotiated an exclusive global reseller agreement through the Roche Diagnostics channel, which drove NHS sales and a 10-year deal with a Netherlands hospital group.",
      },
    ],
    differentiator:
      "In 2019 we sold up and sailed ~6,000 nautical miles across nine countries with two children under four. Forecast data was not a product to me then. It was the thing I read every morning before deciding whether we moved, and getting it wrong had a cost my family would pay. I know exactly what that data is worth when the decision is operational and the downside is real, which is the case Spire's customers are making every day. I do not come from meteorology or earth observation, and I would rather say so than oversell it. What I bring is a seller who has taken complex technical data products to regulated and public-sector buyers through formal tenders, and who gets technical fast with an MEng behind it.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
      { value: "120%+", label: "quota attainment, every year as VP" },
      { value: "1200%", label: "qualified pipeline growth opening APAC from scratch" },
    ],
    coverLetter: "/letters/spire-climate.pdf",
    longWayRound: true,
  },
  {
    slug: "supercritical-partnerships",
    company: "Supercritical",
    role: "Head of Partnerships (supply side)",
    headline: "A marketplace is only as good as the supply side.",
    sub: "18+ years recruiting, qualifying and contracting partners for B2B technology companies, and signing the long-dated agreements that make a market liquid. I would bring that to your carbon removal supply.",
    why: [
      {
        title: "Long-dated agreements, signed",
        body: "Offtake is forward commitment with a serious counterparty, and that is the deal I have done repeatedly. I landed an exclusive global reseller agreement through the Roche Diagnostics channel, an $80B counterparty, on a three-year minimum and from no existing channel. It drove multiple NHS sales and a ten-year contract with OLVG in the Netherlands. At Brightcove I led the team that closed the company's largest deal globally, $12M over three years.",
      },
      {
        title: "Supply side built from nothing",
        body: "At Brightcove I recruited 15+ ISV and agency partners into a channel that ended up sourcing 35% of regional pipeline, while I grew the region from ~$4M to ~$11.5M ARR. At Watching That I built the partnerships function from scratch and signed a partner the company had chased for four years. Recruiting at volume, then keeping the good ones productive, is the motion I know best.",
      },
      {
        title: "A qualification bar worth defending",
        body: "Listing 12% of what you vet is the discipline that makes the marketplace mean something. I have spent my career on the commercial side of that tension, where the pressure is always to loosen the bar to make the number. I would rather protect it, and I would rather say that out loud before I join than discover we disagree afterwards.",
      },
    ],
    differentiator:
      "I am new to carbon removal and I would rather tell you that than oversell it. What I am not new to is building a supply side from nothing and holding multi-year commercial agreements together with counterparties who take a long time to say yes. On why climate, and why now: I live in Valencia, and I was here for the DANA floods in October 2024. Watching your own city go under concentrates the mind on what you spend the next decade doing. I have eighteen years of partner-led revenue behind me and I would like to point it at something that matters.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
      { value: "35%", label: "of regional pipeline sourced through partners" },
      { value: "$12M", label: "largest global deal, committed over three years" },
    ],
    coverLetter: "/letters/supercritical-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "revenuecat-partnerships",
    company: "RevenueCat",
    role: "Senior Partnerships Manager, Technology Ecosystem",
    headline: "A partnerships leader who reads the SDK.",
    sub: "18+ years building technology partner ecosystems for API-first developer companies, and I ship production software myself. Your posting says this is not about collecting the largest possible portfolio of partners. I have spent my career arguing exactly that.",
    why: [
      {
        title: "Depth over breadth, and the receipts",
        body: "Through Ziplake I went after one partnership: Roche Diagnostics, an $80B counterparty, no existing channel, cold outreach. I built the internal case, ran the engagement and negotiated an exclusive global reseller agreement on a three-year minimum. Signing it was the easy half. What made it matter was multiple NHS sales and a ten-year contract with OLVG in the Netherlands. One relationship, chosen deliberately, beat any portfolio I could have assembled in the same time.",
      },
      {
        title: "An ecosystem that produced a number",
        body: "At Brightcove I recruited 15+ ISV and agency partners into a curated ecosystem, not the biggest one I could build, and the channel grew to source 35% of regional pipeline. Over the same period I grew the region from ~$4M to ~$11.5M ARR as VP, exceeding quota every year at 120%+ attainment.",
      },
      {
        title: "Ecosystems nobody can measure do not stay funded",
        body: "At Livepeer I signed Tier-1 technology partnerships including Aptos at $500K, then built the commercial operating system underneath them: forecasting, contracting cadence, CRM and partner training. That is your six-month and twelve-month success criterion, and it is the part most partnerships people skip.",
      },
    ],
    differentiator:
      "Your technical bar is the one most applicants will fail, and it is the reason I am writing. I do not need an integration translated for me. I have an MEng in Electronic Engineering, I went Senior Solutions Engineer to Technical Director to Vice President at Brightcove in three years, and I build now: LLM agents, an MCP server, a Next.js platform on Vercel with Stripe billing and a configurable pricing engine behind it. I have wired up a subscription stack as the developer, which is a useful seat from which to judge which integrations are worth your engineering time and which are not. What I will not oversell: I have not worked in the mobile app ecosystem. Eighteen years in API-first developer SaaS is adjacent, not identical, and I would rather tell you that now than have you find it in week three.",
    metrics: [
      { value: "35%", label: "of regional pipeline sourced through partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
      { value: "10 years", label: "the contract one deliberate partnership produced" },
    ],
    coverLetter: "/letters/revenuecat-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "remote-partner-sales",
    company: "Remote",
    role: "Director, Strategic Partner Sales",
    headline: "I have carried the partner-sold number, from both sides of the motion.",
    sub: "18+ years owning bookings and ARR through partners across EMEA and APAC, including a motion where every dollar depended on another company's sellers choosing to sell our product. That is embedded partner sales, in mirror image.",
    why: [
      {
        title: "Partner-sold revenue from the partner's side",
        body: "Advising BinaryTech, I landed and ran an exclusive global reseller agreement through the Roche Diagnostics channel. Our revenue existed only if Roche's sellers sold: so I built the enablement, cadence, incentives and executive engagement that made them independent at it. Result: multiple NHS wins and a 10-year contract with OLVG in the Netherlands.",
      },
      {
        title: "Partner-sourced pipeline at scale, while owning the number",
        body: "At Brightcove I recruited 15+ strategic ISV and agency partners and ran regional execution of the global partner programs. The channel drove 35% of regional pipeline while I grew Asia from ~$4M to ~$11.5M ARR, beating quota every year.",
      },
      {
        title: "A real team, run properly",
        body: "I built and led a 20+ person org across Singapore, Mumbai and New Delhi: managed managers, under 10% turnover, 80% of promotions home-grown. Setting operating rhythm for account managers and embedded sales leads is familiar ground.",
      },
    ],
    differentiator:
      "Remote requires AI and automation capability in every role. For me that is not a checkbox: I build my own LLM agents, MCP servers and GTM automation, and I have worked fully remote and async since 2019. I will not oversell the gap either: I have not sold HR tech. I have made a $80B partner's channel sell a product that was not theirs, which I believe is the harder half of this job.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia, 120%+ quota every year" },
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "10 years", label: "the contract the Roche channel motion produced" },
    ],
    coverLetter: "/letters/remote-partner-sales.pdf",
    longWayRound: true,
  },
  {
    slug: "climate-europe-lead",
    company: "Confidential climate technology company",
    role: "European Commercial Lead",
    headline: "I build markets. Europe, for a climate company, is the one I want next.",
    sub: "18+ years launching and growing regions for technical B2B platforms. Two full market builds on the record, both from a standing start, both to revenue. This role asks for exactly that motion.",
    why: [
      {
        title: "A region built, from ~$4M to ~$11.5M ARR",
        body: "At Brightcove I owned Asia as VP: sales, partnerships, solutions engineering and customer success across 15+ countries. I grew the region from ~$4M to ~$11.5M ARR, opened four new country markets worth $2M+ in new ARR, exceeded quota every year at 120%+ attainment, and led the team that closed the company's largest global deal at ~$4M ARR.",
      },
      {
        title: "A market opened from a written thesis",
        body: "Encoding.com had no Asia-Pacific presence. I wrote the market-entry thesis, ran the executive roadshow, grew qualified pipeline 1200%, signed the region's largest systems integrator as a partner, and personally closed multiple 6-figure ARR contracts. Strategy through to revenue, hands-on, as one continuous job.",
      },
      {
        title: "Regulation-led, technical value propositions",
        body: "My most recent channel win was an exclusive global reseller agreement through Roche Diagnostics: a standards-driven, regulation-led sale that produced multiple NHS wins and a 10-year hospital contract in the Netherlands. Complex operational data, reporting obligations and technical buyers are home ground, not a stretch.",
      },
    ],
    approach: [
      {
        title: "Convert the momentum first",
        body: "You have early European traction and live opportunities. The first quarter is spent closing what exists and mining those customers for the repeatable story: who buys, why now, what the deal really hinges on.",
      },
      {
        title: "Partnerships as the multiplier",
        body: "One person cannot cover a continent. I have made partner channels source 35% of regional pipeline, and I would map the influential organisations in renewable energy and decarbonisation early, so the market builds while I sleep.",
      },
      {
        title: "Earn the hiring plan",
        body: "The future team should be designed from evidence: which segments closed, which motion worked. I have built a 20+ person regional org before. I know what the first three hires look like once the data says it is time.",
      },
    ],
    differentiator:
      "I will name the gap before you do: I have not sold in the climate market. What I bring is the thing the posting leads with, a proven ability to create a market rather than inherit one, plus an engineer's fluency (MEng, solutions engineer to VP) with exactly the kind of technical, regulation-led product this is. The move into climate is deliberate. I want the next decade of my work to compound somewhere that matters, and I am bringing a market-building record earned in high-growth tech with me.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia as VP" },
      { value: "1200%", label: "qualified pipeline growth opening APAC for Encoding.com" },
      { value: "35%", label: "of regional pipeline sourced through partners" },
    ],
    coverLetter: "/letters/climate-europe-lead.pdf",
    longWayRound: true,
  },
  {
    slug: "vc-partnerships",
    company: "Confidential (via Go Fractional)",
    role: "Fractional Head of Startup & VC Partnerships",
    headline: "A partnerships leader who is native in your world: video, startups and the people who fund them.",
    sub: "18+ years building partner ecosystems for video and B2B tech companies, seven of them fractionally. I turn relationships across founders, investors and agencies into qualified pipeline and paid engagements.",
    why: [
      {
        title: "Partnerships functions built from zero",
        body: "At Watching That I stood up the partnerships function from nothing and signed Brightcove, a partner they had pursued for 3 to 4 years, plus 3 to 4 more across Europe, the US and APAC. At Brightcove I recruited 15+ ISV and agency partners whose channel drove 35% of regional pipeline.",
      },
      {
        title: "Partner and retainer models that stick",
        body: "Through my consultancy I structured an exclusive global reseller agreement through the Roche Diagnostics channel: 7 figures, 3-year minimum. I design partner models that complement a firm's own services rather than compete with them.",
      },
      {
        title: "A live startup and VC network, built on content",
        body: "I have advised 20+ B2B SaaS and AI founders on GTM, and I host the GTM Expertise podcast: 26+ episodes interviewing sales and partnerships leaders. Building relationships through useful content is already how I operate.",
      },
    ],
    differentiator:
      "Video is my native territory, not an adjacency. I started in broadcast production and post-production at Nine Network, delivered the Beijing 2008 Olympics digital presence solo, and spent a decade selling video SaaS at Brightcove and Encoding.com. I can talk founder-story content with a VC platform team in the morning and production workflow with your post team in the afternoon. And the mechanics come built-in: I run my own CRM, outbound sequencing and lead-scoring stack, built with AI, myself.",
    metrics: [
      { value: "15+", label: "ISV and agency partners recruited at Brightcove" },
      { value: "35%", label: "of regional pipeline sourced through partners" },
      { value: "20+", label: "startup founders advised on GTM" },
    ],
    coverLetter: "/letters/vc-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "south-pole-bd",
    company: "South Pole",
    role: "Director, Business Development, Global (CORSIA & Long-Term Offtake)",
    headline: "A commercial leader who closes flagship deals, now pointed at climate.",
    sub: "18+ years originating and closing complex, high-value deals for global technology companies, including a $12M flagship transaction. I want to bring that muscle to the CORSIA market while the window to define it is open.",
    why: [
      {
        title: "The deal shape CORSIA demands",
        body: "At Brightcove my team closed the company's largest deal globally: $12M over three years, a long-cycle, multi-stakeholder, consultative negotiation. Flagship-transaction origination with buyers new to contracting at scale is exactly the work of building compliance demand.",
      },
      {
        title: "Global revenue ownership in a matrixed org",
        body: "As VP Asia I grew the region from ~$4M to ~$11.5M ARR inside a NASDAQ-listed global organisation, exceeding quota every year at 120%+ while holding margin discipline, and led a 20+ person commercial team across three countries with under 10% turnover.",
      },
      {
        title: "Regulated markets entered cold, long-term contracts signed",
        body: "I took an IoT firm into European medical diagnostics from a standing start: an exclusive global reseller agreement through the Roche Diagnostics channel (7 figures, 3-year minimum), NHS wins, and a 10-year contract in the Netherlands. New domain, long-term contracting, delivered.",
      },
    ],
    differentiator:
      "I have not spent a decade in carbon markets, and I will not pretend otherwise. What I bring is the rarer half: proven flagship-deal firepower, global commercial leadership, and an engineering degree that lets me get credibly fluent in registry, MRV and Article 6 mechanics fast. Climate is where I have deliberately chosen to point that experience next, and a lean, hands-on organisation is where I work best.",
    metrics: [
      { value: "$12M", label: "largest global deal closed (3-year)" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, Brightcove" },
      { value: "120%+", label: "quota attainment, every year" },
    ],
    coverLetter: "/letters/south-pole-bd.pdf",
  },
  {
    slug: "instructure-partnerships",
    company: "Instructure",
    role: "VP, Partner Ecosystem",
    headline: "A partner ecosystem leader who has built the reseller channel, not just run it.",
    sub: "18+ years turning resellers, ISVs and services partners into partner-sourced revenue across EMEA and APAC — including a global reseller agreement through the Roche Diagnostics channel. I would bring that build-and-scale muscle to Instructure's partner ecosystem.",
    why: [
      {
        title: "Multinational reseller programs, end to end",
        body: "Through Ziplake I negotiated an exclusive global agreement to resell through the Roche Diagnostics channel — 7 figures, 3-year minimum — then made it produce: multiple NHS wins and a 10-year deal with OLVG in the Netherlands. Sourcing, C-suite negotiation, onboarding, enablement and measurement, all mine.",
      },
      {
        title: "Partner-sourced pipeline at scale",
        body: "At Brightcove I recruited 15+ strategic ISV and agency partners and ran regional execution of the global partner programs. The channel drove 35% of regional pipeline while I grew Asia from ~$4M to ~$11.5M ARR and led a 20+ person team across three countries.",
      },
      {
        title: "Education, sold into — not just admired",
        body: "I led UK market entry for Campus Plus, an Australian edtech: opened the office, ran a 20-part webinar series as the acquisition channel, and signed a UK university. I know how institutions buy.",
      },
    ],
    differentiator:
      "Most partner ecosystem leaders can run a program; fewer have negotiated the >$1M partnerships themselves and built the operating cadence behind them. I have done both — and I am technical enough to sit credibly with your Integration and ISV partners: an engineer by training who still builds with APIs and AI tooling today.",
    metrics: [
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
      { value: "7-figure", label: "global Roche Diagnostics reseller deal" },
    ],
    coverLetter: "/letters/instructure-partnerships.pdf",
  },
  {
    slug: "evergreen-sales",
    company: "Evergreen Services Group",
    role: "Head of Sales (UK)",
    headline: "A sales leader who has run this exact mandate, and built the engine himself.",
    sub: "18+ years leading B2B SaaS and recurring-revenue sales organisations. At Brightcove I took a region from reactive account management and marketing-dependent pipeline to a data-driven, 20+ person sales org at ~$11.5M ARR.",
    why: [
      {
        title: "The mandate, already delivered once",
        body: "As VP Asia at Brightcove I led new business, account management and pre-sales as one organisation: 20+ people, managers managed, under 10% turnover, 80% of AE promotions home-grown. The region grew from ~$4M to ~$11.5M ARR and I beat quota every year at 120%+.",
      },
      {
        title: "Account management, reactive to proactive",
        body: "I professionalized the account base through segmentation and strategic account planning, pairing top performers with the highest-potential accounts. Average account value grew from $40K to $250K+ ACV, and my team closed the company's largest global deal at $12M over three years.",
      },
      {
        title: "Rev-ops built from the inside",
        body: "At Livepeer I stood up the commercial operating system myself: forecasting, deal and contracting cadence, and the CRM as the single frame of reference. A HubSpot implementation is not a project I would sponsor from a distance; it is work I know first-hand.",
      },
    ],
    differentiator:
      "Your nice-to-have list asks for experience integrating AI tools into sales processes. I build them: outbound automation, lead scoring, AI agents and MCP servers, shipped and in use. Combined with hands-on partner economics, including a 7-figure exclusive reseller agreement through the Roche Diagnostics channel, that is a rare pairing for a Head of Sales.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, Brightcove" },
      { value: "$40K → $250K+", label: "average ACV through proactive AM" },
      { value: "120%+", label: "quota attainment, every year" },
    ],
    coverLetter: "/letters/evergreen-sales.pdf",
    longWayRound: true,
  },
  {
    slug: "kallipr-partnerships",
    company: "Kallipr",
    role: "Partner Manager / Head of Partnerships, Europe",
    headline: "A partnerships leader who has built an IoT channel in Europe from zero.",
    sub: "18+ years of partner-led growth across EMEA and APAC, including a 7-figure IoT reseller agreement through the Roche Diagnostics channel. I started as an engineer in Australia, in rugged field hardware, and I would bring both halves to Kallipr's European build.",
    why: [
      {
        title: "An IoT channel built from zero in Europe",
        body: "As commercial lead for BinaryTech, an IoT hardware company with no European presence, I closed an exclusive global agreement to resell through the Roche Diagnostics channel: 7 figures, 3-year minimum. It produced multiple NHS tender wins and a 10-year deal with OLVG in the Netherlands.",
      },
      {
        title: "Distributors and resellers at scale",
        body: "At Brightcove I recruited 15+ ISV, agency and reseller partners and ran regional execution of the global partner program: recruitment, onboarding, enablement and joint go-to-market. The channel drove 35% of regional pipeline while I grew the region from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "Australia is home ground",
        body: "I am an Australian citizen and my engineering career started in Sydney, at Nine Network and at systems integrator Gencom. I have also been the European end of an Australian company before: I led UK market entry for Campus Plus, where I opened the office and signed their first UK university.",
      },
    ],
    differentiator:
      "An engineer by training (MEng) who has lived the rugged-hardware world your partners sell into: at Nine Network I designed, built and supported ~20 rapid-deployment flyaway kits that were live within minutes of landing, in disaster zones on every continent. I also spent years as a Bid Manager on complex tenders. Your distributors and your Brisbane leadership team would not need to translate for me.",
    metrics: [
      { value: "7-figure", label: "Roche Diagnostics channel agreement, 3-year minimum" },
      { value: "35%", label: "of regional pipeline via partners at Brightcove" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, Brightcove" },
    ],
    coverLetter: "/letters/kallipr-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "roche-gtm-lead",
    company: "Roche Diagnostics",
    role: "GTM Lead (Digital Infrastructure), Roche Information Solutions",
    headline: "I have already built a go-to-market motion through Roche Diagnostics. From the outside.",
    sub: "18+ years of go-to-market and partner-led growth across B2B SaaS and technology platforms. The part that matters here: an exclusive global agreement to resell a cloud-connected medical platform through the Roche Diagnostics channel, built with more than 30 Roche people.",
    why: [
      {
        title: "The Roche channel, already navigated",
        body: "As commercial lead for the medical IoT company BinaryTech, I sourced and closed an exclusive global agreement to resell its BinaryMed platform through the Roche Diagnostics channel: 7 figures, 3-year minimum, signed with Roche Diagnostics HQ. It produced multiple NHS sales and a 10-year deal with OLVG in the Netherlands.",
      },
      {
        title: "Built with 30+ Roche employees",
        body: "That agreement took direct work with more than 30 people across Roche commercial, product and affiliate teams, from first outreach at trade shows through contracting, channel enablement and joint account work. I know how a technical product becomes commercially real inside this matrix, and what an affiliate needs before it will carry something.",
      },
      {
        title: "Affiliate enablement at scale",
        body: "At Brightcove I accelerated adoption of a digital platform across priority geographies by enabling a distributed seller network. I recruited 15+ ISV and agency partners and ran regional execution of the global partner programs. The channel drove 35% of regional pipeline while I grew the region from ~$4M to ~$11.5M ARR.",
      },
    ],
    differentiator:
      "Most candidates for this seat will have to learn Roche. I have already sold through it. I have also sat on the technical side of the table for 18 years: MEng Electronic Engineering, a Senior Solutions Engineer to VP progression, and a current hands-on practice building AI agents and MCP servers. Inside a Product Core Team I can hold the roadmap conversation as well as the revenue one.",
    metrics: [
      { value: "7-figure", label: "exclusive Roche Diagnostics reseller agreement, 3-year minimum" },
      { value: "30+", label: "Roche employees worked with to build it" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, Brightcove" },
    ],
    coverLetter: "/letters/roche-gtm-lead.pdf",
  },
  {
    slug: "block-square-partnerships",
    company: "Block",
    role: "Head of Square Partnerships, EMEA",
    headline: "Your EMEA partnership remit runs through Spain. I already live in it.",
    sub: "18+ years of partner-led growth in B2B SaaS, across the United Kingdom, Europe and Asia. A partner channel that grew to source 35% of regional pipeline, and an exclusive global reseller agreement negotiated with an $80B counterparty.",
    why: [
      {
        title: "Partners measured as pipeline, not as logos",
        body: "At Brightcove I recruited 15+ ISV, agency and reseller partners into a deliberately curated ecosystem and ran regional execution of the global partner programs. The channel grew to source 35% of regional pipeline, a partner-sourced number the business reported on, while I took the region from ~$4M to ~$11.5M ARR as VP.",
      },
      {
        title: "Sourced cold, negotiated at headquarters",
        body: "Representing a medical IoT company with no European channel, I went after Roche Diagnostics from a standing start, built the internal case and negotiated an exclusive global reseller agreement through their channel: 7 figures on a 3-year minimum. The revenue came after signature, with multiple NHS sales and a 10-year contract with OLVG in the Netherlands.",
      },
      {
        title: "A team that executed in local markets",
        body: "I built and led a 20+ person team over Singapore, Mumbai and New Delhi that collaborated with US headquarters and executed locally. I managed managers, held turnover under 10% in a competitive market, and grew 80% of account executive promotions internally.",
      },
    ],
    differentiator:
      "Most candidates for this seat will cover Spain from London. I live in Valencia, hold UK citizenship, and have spent 18 years doing business across borders in 15+ countries. I am also an engineer by training who still ships production software, including AI agents and GTM automation, so the product partnership conversation needs no translator.",
    metrics: [
      { value: "35%", label: "of regional pipeline sourced by partners at Brightcove" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, Brightcove" },
      { value: "7-figure", label: "exclusive Roche Diagnostics reseller agreement, 3-year minimum" },
    ],
    coverLetter: "/letters/block-square-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "unifyr-partnerships",
    company: "Unifyr",
    role: "Head of Partnerships & Alliances",
    headline: "I have already been the buyer for a product like yours.",
    sub: "18+ years building indirect channels in B2B SaaS, and a partner channel that grew to source 35% of regional pipeline. Unifyr sells the software that runs other companies' ecosystems. I have run the motion it automates.",
    why: [
      {
        title: "Partner-sourced revenue, measured",
        body: "Your posting makes partner-sourced and partner-influenced ARR the primary success metric, which is the right way to run the function. At Brightcove I recruited 15+ ISV and agency partners and built the program behind them. The channel grew to source 35% of regional pipeline, a number the business forecast against, while I took the region from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "Built from nothing, more than once",
        body: "Your posting is honest that structure, process and ecosystem all get built from the ground up. At Watching That I stood up the partnerships function from scratch and signed Brightcove, a partner they had chased for three or four years. At Encoding.com I opened APAC from a written thesis and signed the region's largest systems integrator.",
      },
      {
        title: "Consultancies and SIs, from both sides",
        body: "Representing a medical IoT company with no European channel, I went after Roche Diagnostics cold and negotiated an exclusive global reseller agreement through their channel: 7 figures on a three-year minimum, built across more than 30 people. I also spent two years inside a systems integrator, so I know what a partner needs before it will carry a vendor.",
      },
    ],
    differentiator:
      "Unifyr raised to build an AI-driven partner experience platform, and the role asks for partner offerings around AI-enabled commerce. I build that software myself: LLM agents, an MCP server, and GTM automation running in production, on top of an MEng in Electronic Engineering and a Senior Solutions Engineer to VP progression. So I can sit with a partner's technical leadership and talk about what the platform does, then go and sell it. A partnerships leader who is also the buyer persona for your product is not a common combination.",
    metrics: [
      { value: "35%", label: "of regional pipeline sourced by partners at Brightcove" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, Brightcove" },
      { value: "7-figure", label: "exclusive Roche Diagnostics reseller agreement, 3-year minimum" },
    ],
    coverLetter: "/letters/unifyr-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "wikimedia-partnerships",
    company: "Wikimedia Foundation",
    role: "Lead Product Partnerships Manager",
    headline: "Partnerships without a price lever, argued inside the product review.",
    sub: "18+ years forming multi-stakeholder partnerships across technology and media, and I build LLM applications and MCP servers myself. Both halves matter for attribution and content reuse.",
    why: [
      {
        title: "Partnerships won with no money on the table",
        body: "At Watching That I built the partnerships function from nothing and signed Brightcove, a partner the company had chased for three or four years. The value exchange was integration and distribution rather than fees. A zero-dollar LOI works the same way.",
      },
      {
        title: "Ecosystem built at scale",
        body: "At Brightcove I recruited 15+ strategic ISV and agency partners and ran regional execution of the global partner programs. That channel drove 35% of regional pipeline while I grew the region from ~$4M to ~$11.5M ARR as VP.",
      },
      {
        title: "Patience with a very large counterparty",
        body: "Through Ziplake I negotiated an exclusive global reseller agreement through the Roche Diagnostics channel, an $80B counterparty. Most of that work was internal alignment on their side, not commercial leverage.",
      },
    ],
    differentiator:
      "Whether attribution survives into a reuser's product is settled upstream, by a product team, long before anyone sees the answer. I came up through engineering, went Senior Solutions Engineer to Technical Director to VP, and I now build LLM applications and author a production MCP server. So I meet the reuse question from the builder's side as well as the platform's, and I can hold the data-format and reliability conversation rather than translate it for someone else.",
    metrics: [
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "15+", label: "ISV and agency partners recruited" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
    ],
    coverLetter: "/letters/wikimedia-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "tremendous-partnerships",
    company: "Tremendous",
    role: "Director of Partnerships",
    headline: "A partner program built from a blank page and measured in pipeline.",
    sub: "18+ years in B2B SaaS partnerships. At Brightcove the partners I recruited came to source 35% of regional pipeline. I build the missing tooling myself, and I already work the way Tremendous does: in writing, with few meetings.",
    why: [
      {
        title: "A referral motion the business forecast against",
        body: "Your posting wants a partner-led growth motion built from the ground up, starting with a referral program. At Brightcove I recruited 15+ ISV and agency partners and ran the program that taught them when, how and why to bring us into a deal. Partner-sourced pipeline reached 35% of the region, a number we forecast against every quarter, while I grew the region from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "Started from zero more than once",
        body: "At Watching That I stood up the partnerships function from scratch and signed Brightcove, a partner they had chased for three or four years. At Encoding.com I opened APAC from a written thesis, grew qualified pipeline 1200% and signed the region's largest systems integrator. A blank page is the normal starting condition in my work.",
      },
      {
        title: "Partner economics that hold",
        body: "For a medical IoT company with no European channel I negotiated an exclusive global reseller agreement through the Roche Diagnostics channel: seven figures on a three-year minimum, inside an $80B organisation. I held the exclusivity and minimum-commitment terms that kept the partner referring, and the channel produced multiple NHS sales and a ten-year OLVG contract.",
      },
    ],
    differentiator:
      "The posting asks for someone who notices where structure, tooling or process is missing and creates it. I do that literally. When my consultancy needed GTM tooling that did not exist I wrote it: LLM agents, a production MCP server, outbound automation and lead scoring. I also sit on CET, the same time zone as the founding European sales team you are hiring, so a partnerships lead here could open referral partners for that team while running the US motion on the afternoon overlap.",
    metrics: [
      { value: "35%", label: "of regional pipeline sourced by partners at Brightcove" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, Brightcove" },
      { value: "15+", label: "ISV and agency partners recruited into one program" },
    ],
    coverLetter: "/letters/tremendous-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "supabase-partnerships",
    company: "Supabase",
    role: "Partnerships Lead (EMEA)",
    headline: "A region builder for a partner team based somewhere else.",
    sub: "Three times a company headquartered elsewhere has sent me to build its partner function in a new region. I build on the stack your integration partners use, and a timezone gap is my normal working condition.",
    why: [
      {
        title: "Regional partner functions built three times",
        body: "Brightcove, a Boston company, put me in a four-person Asia office. I recruited 15+ ISV and agency partners and the channel grew to source 35% of regional pipeline while I took the region from ~$4M to ~$11.5M ARR. For Encoding.com I opened APAC from a written thesis and signed the region's largest systems integrator. For an Australian IoT company with no European channel I negotiated an exclusive global reseller agreement through Roche Diagnostics.",
      },
      {
        title: "Every partner motion, no single playbook",
        body: "Integration partners and agencies at Brightcove. A systems integrator for Encoding.com. A reseller channel through an $80B counterparty for BinaryTech, which produced NHS and OLVG contracts. Twenty-odd startup founders through Ziplake. Each of those needed different commercial terms and a different kind of enablement, and I set them myself.",
      },
      {
        title: "Global programs, localised for the region",
        body: "At Brightcove I ran regional execution of the global partner programs and translated enablement, co-selling and commercial terms to local partners and market conditions. Multi-year agreements with regional technology leaders followed, each with a joint GTM plan and co-marketing behind it, negotiated half a day ahead of head office.",
      },
    ],
    differentiator:
      "I build on the stack Supabase's integration partners live on. This site runs on Vercel, I have a Cloudflare Worker in production, and I ship LLM applications and a production MCP server. So the conversation with a partner's engineering lead about what an integration should do is one I can hold myself, and I can tell a real integration from a logo swap.",
    metrics: [
      { value: "35%", label: "of regional pipeline via partners at Brightcove Asia" },
      { value: "3", label: "regional partner functions built for companies based elsewhere" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
    ],
    coverLetter: "/letters/supabase-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "canonical-alliances",
    company: "Canonical",
    role: "Software Alliances Director, EMEA",
    headline: "An alliances leader who gets partners to build on the platform, and still builds himself.",
    sub: "18+ years of ISV and software alliances across EMEA and APAC, an engineer by training, and I ship production software today. I would bring both halves to Canonical's software alliances in EMEA.",
    why: [
      {
        title: "Getting a bigger platform to build my product into theirs",
        body: "At Watching That I signed Brightcove as an integration partner after the company had chased them for three to four years. The work was persuading their product and engineering teams to put our data into their roadmap, then building the joint go-to-market behind it. That is the shape of a software alliance, and it is the deal I have done most often.",
      },
      {
        title: "A partner ecosystem that carried the region",
        body: "At Brightcove I recruited 15+ ISV and agency partners into a regional ecosystem that did not exist when I arrived. The channel grew to source 35% of regional pipeline while I took Asia from ~$4M to ~$11.5M ARR as VP, and I ran regional execution of the global partner programs: enablement, co-selling, joint plans and commercial terms adapted to each market.",
      },
      {
        title: "The alliance that stalled in legal, and got signed",
        body: "For an Australian IoT company with no European channel I went after Roche Diagnostics cold and negotiated an exclusive global reseller agreement: seven figures, three-year minimum, an $80B counterparty. It stalled in Roche's compliance machinery and got signed because I kept the sponsors inside Roche visible while holding the founder firm on the economics. The channel produced NHS sales and a ten-year OLVG contract.",
      },
    ],
    differentiator:
      "Your must-haves ask for software development and system architecture alongside business development. I trained as an engineer (MEng), designed the all-IP broadcast system for Nine Network's Beijing 2008 Olympics solo, and I still ship: this site runs on Vercel, I have a Cloudflare Worker in production, and I build LLM applications and a production MCP server on top of an open-source CRM. When a partner's engineering lead asks what an integration should actually do, I can hold that conversation myself.",
    metrics: [
      { value: "15+", label: "ISV and agency partners recruited at Brightcove Asia" },
      { value: "35%", label: "of regional pipeline sourced by the partner channel" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia" },
    ],
    coverLetter: "/letters/canonical-alliances.pdf",
    longWayRound: true,
  },
  {
    slug: "envelio-partnerships",
    company: "envelio",
    role: "International Strategic Partner Manager",
    headline: "A partnerships leader who builds the function from zero, then makes it scale.",
    sub: "18+ years of partner-led growth in B2B software across 15+ countries, twice as the first partnerships hire. Based in Valencia, fully remote, and ready to put that behind the energy transition.",
    why: [
      {
        title: "The function built from nothing",
        body: "At Watching That I set up partnerships from scratch and signed Brightcove, their largest partner, after the company had chased them for 3-4 years. At Livepeer I built the commercial operating system behind the deals: forecasting, contracting cadence, CRM and team training.",
      },
      {
        title: "Implementation and delivery partners that source pipeline",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and ran the regional execution of the global partner programme. The channel grew to 35% of regional pipeline while the region went from ~$4M to ~$11.5M ARR. For Encoding.com I signed the largest systems integrator in APAC as a delivery partner.",
      },
      {
        title: "Commercial models that hold up with a large counterparty",
        body: "For a small IoT company I negotiated an exclusive global reseller agreement through Roche Diagnostics, seven figures on a three-year minimum, and got it through Roche's legal and compliance process. That channel produced NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
    ],
    differentiator:
      "I trained as an engineer (MEng Electronic Engineering) and I still build my own tooling, AI agents and GTM automation included. The repeatable processes and playbooks your posting asks for are things I make rather than request. Energy is new ground for me, and I would rather say that plainly than pretend otherwise.",
    metrics: [
      { value: "35%", label: "of regional pipeline via partners at Brightcove Asia" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
      { value: "15+", label: "countries operated across, EMEA and APAC" },
    ],
    coverLetter: "/letters/envelio-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "remotepass-partnerships",
    company: "RemotePass",
    role: "Channel Partnerships Manager",
    headline: "A channel builder who has done the hands-on version twice.",
    sub: "18 years of partner-led pipeline in B2B SaaS: built from zero at Watching That and Livepeer, scaled to 35% of regional pipeline at Brightcove Asia. I have also been your product's end user since 2019, contracting across borders from Spain.",
    why: [
      {
        title: "Built, not maintained",
        body: "At Watching That I set up partnerships from nothing: the target lists, the outreach, the meetings, the agreements. I signed Brightcove, their largest partner, after the company had chased them for 3-4 years, then three more across Europe, the US and APAC.",
      },
      {
        title: "The commercial model, end to end",
        body: "For a small IoT company I negotiated an exclusive global reseller agreement through Roche Diagnostics, seven figures on a three-year minimum: the reseller terms, the exclusivity, the minimum commitment and the activation plan. Roche's people were advisers to their customers, not buyers, the same conversation you will have with accountants, law firms and VCs.",
      },
      {
        title: "Measured and defended",
        body: "At Brightcove I recruited 15+ ISV and agency partners and ran the global partner programme regionally, tiers and rules of engagement with direct sales included. The channel grew to 35% of regional pipeline, tracked as partner-sourced pipeline in the CRM, while the region went from ~$4M to ~$11.5M ARR. At Livepeer I built the forecasting and contracting cadence that made partner contribution defensible.",
      },
    ],
    differentiator:
      "I was a VP with a 20-person team and I am choosing a hands-on build seat on purpose, because building the channel is the part I am best at. I trained as an engineer and build my own GTM tooling, AI agents and CRM integrations included, so the traceability work with your go-to-market engineer is something I make rather than ask for. And I have been your customer's worker for seven years, so I know what the product has to get right.",
    metrics: [
      { value: "35%", label: "of regional pipeline via partners at Brightcove Asia" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
      { value: "2×", label: "partner functions built from zero" },
    ],
    coverLetter: "/letters/remotepass-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "holafly-partnerships",
    company: "Holafly",
    role: "Strategic Partnerships Manager (EMEA)",
    headline: "A partnerships operator who builds the network before he needs it.",
    sub: "18 years running the full partnership lifecycle in B2B tech across EMEA and APAC: sourcing, negotiation, contract, launch and growth. Twice I have walked into a vertical with no address book and left with the anchor partner.",
    why: [
      {
        title: "The full lifecycle, end to end",
        body: "For a small IoT company with no EU channel I ran the outreach to Roche Diagnostics, negotiated an exclusive global reseller agreement (seven figures on a three-year minimum) with an $80B counterparty, and got it through their legal and compliance process. That channel then produced the NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "Partners as a real share of pipeline",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and ran the global partner programme regionally, joint business plans with each. The channel grew to 35% of regional pipeline whilst the region went from ~$4M to ~$11.5M ARR, on a monthly forecast to the global CRO.",
      },
      {
        title: "Pipeline in a market with no network",
        body: "The EU medical channel above started with no contacts at all. I opened Vietnam, Taiwan, Thailand and the Philippines for Brightcove the same way, and for Encoding.com a four-country executive roadshow grew qualified pipeline 1200% and signed the largest systems integrator in APAC.",
      },
    ],
    differentiator:
      "I do not have a European travel network and I would rather say so than pretend. What I have is the habit of building one: a target list, an outreach cadence and the events calendar, then partner meetings until the anchor deal lands. I also trained as an engineer and build my own GTM tooling (AI agents, CRM integrations, lead scoring), so partnership performance analysis is something I make rather than wait for. Fully remote from Valencia, seven years contracting across borders.",
    metrics: [
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
      { value: "35%", label: "of regional pipeline via partners at Brightcove Asia" },
      { value: "4", label: "new APAC markets opened, $2M+ new ARR" },
    ],
    coverLetter: "/letters/holafly-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "hydrosat-international-bd",
    company: "Hydrosat",
    role: "Director of International Business Development & Sales",
    headline: "I build reseller channels and open countries. Twice over, from nothing.",
    sub: "18 years of international business development across EMEA and APAC: reseller agreements, partner programmes and written market-entry strategies, executed in-market. I want the next decade on water and crop intelligence.",
    why: [
      {
        title: "A reseller agreement with an $80B counterparty",
        body: "For a small IoT vendor with no EU channel I ran the outreach to Roche Diagnostics and negotiated an exclusive global reseller agreement, seven figures on a three-year minimum. It stalled in their legal and compliance process and got signed because I kept the commercial sponsors visible. That channel then produced the NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "A partner programme run as a programme",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and ran the global partner programme regionally: onboarding, enablement, pricing guidance, tiers and performance reviews, and replacing the partners that did not perform. The channel grew to 35% of regional pipeline whilst the region went from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "Countries opened from a written strategy",
        body: "For Encoding.com I wrote the APAC market-entry thesis, ran a four-country executive roadshow as Covid landed and grew qualified pipeline 1200%. At Brightcove I opened Vietnam, Taiwan, Thailand and the Philippines through local partners ($2M+ new ARR) and formally opened the India office.",
      },
    ],
    differentiator:
      "I have not sold Earth observation data and I have not run a government capture function, and I would rather say so than pretend. What I have is bid management from Grass Valley, 18 years of qualifying deals on a forecast, and an engineering habit: I build AI research agents that crawl public sources and score what they find, so the tender and funding-programme monitoring in the posting is something I would build rather than buy. I also live in Valencia, in one of the most water-stressed farming regions in Europe, and saw the 2024 DANA floods first-hand. Fully remote, seven years contracting across borders.",
    metrics: [
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
      { value: "35%", label: "of regional pipeline via partners at Brightcove Asia" },
      { value: "4", label: "new APAC markets opened through local partners, $2M+ new ARR" },
    ],
    coverLetter: "/letters/hydrosat-international-bd.pdf",
    longWayRound: true,
  },
  {
    slug: "givedirectly-revops",
    company: "GiveDirectly",
    role: "Director, Revenue Operations (Fundraising)",
    headline: "I build the operating backbone under commercial teams. I would rather build it under yours.",
    sub: "Eighteen years putting pipeline systems, forecasting and operating cadence under sales and partnerships teams, and I ship the tooling myself. Fully remote from Valencia.",
    why: [
      {
        title: "A commercial operating system built from nothing",
        body: "At Livepeer I led global sales and built the operating system underneath it: revenue forecasting, the contracting cadence, documentation, team training and the CRM as the single frame of reference. Tier-1 partnerships including Aptos ($500K) were signed on that cadence.",
      },
      {
        title: "A 15-country region run on cadence",
        body: "At Brightcove I ran Asia as VP, so the pipeline reviews, the QBRs, the forecast to US headquarters and the workforce planning sat with me, with Salesforce as the system of record. I built the team to 20+ across Singapore, Mumbai and New Delhi, managed managers and opened the India office, which was mostly a legal/finance/people project. The region went from ~$4M to ~$11.5M ARR whilst I ran it.",
      },
      {
        title: "Influence where I had no authority",
        body: "A seven-figure exclusive reseller agreement I negotiated through Roche Diagnostics stalled in their legal and compliance machinery. It got signed because I kept the sponsors inside Roche visible and answered every compliance question fast and complete. That is the Finance/Compliance/Grants liaison job, seen from the other side.",
      },
    ],
    differentiator:
      "I have not run a fundraising function and nonprofit fund accounting is new to me, and I would rather say so than pretend. What I bring that most RevOps candidates do not: I build the systems myself. CRM integrations, lead scoring, dashboards, a pricing engine, AI agents on the Claude API. The fundraising tech and data workstream is one I can do as well as run. And the mission is personal. When the DANA floods hit Valencia in October 2024 I went out on the volunteer drives, and by the time we reached the worst-hit towns it was too late for many people there. Money in people's hands first, and fast, is the argument I saw made the hard way.",
    metrics: [
      { value: "20+", label: "person team built across Singapore, Mumbai and New Delhi" },
      { value: "1200%", label: "qualified pipeline growth from a written APAC market-entry thesis" },
      { value: "7-figure", label: "reseller agreement unblocked through Roche legal and compliance" },
    ],
    coverLetter: "/letters/givedirectly-revops.pdf",
    longWayRound: true,
  },
  {
    slug: "alpaca-corporate-ops",
    company: "Alpaca",
    role: "Corporate Operations Lead",
    headline: "Zero context to a working operating system. I have done it from the outside for seven years.",
    sub: "Eighteen years in technology companies, most of it landing in a company or a region with no context, finding what limits scale and building the fix. I ship the automation myself. Fully remote from Valencia.",
    why: [
      {
        title: "A commercial operating system built from nothing, then handed over",
        body: "At Livepeer there was traction and no repeatable commercial motion. I mapped the workflow and built the operating system underneath it: revenue forecasting, the contracting cadence, documentation/training and the CRM as the single frame of reference. Tier-1 partnerships including Aptos ($500K) closed on that cadence, and I ran it until the team could run it without me.",
      },
      {
        title: "Unfamiliar domains, cross-functional delivery",
        body: "At Brightcove I ran a 15-country region as VP and formally opened the India office, which was mostly a legal/finance/people project run with headquarters functions that did not report to me. The region's pipeline reviews, forecast to US headquarters and workforce planning sat with me. It went from ~$4M to ~$11.5M ARR whilst I ran it.",
      },
      {
        title: "Influence where I had no authority",
        body: "A seven-figure exclusive reseller agreement I negotiated through Roche Diagnostics stalled in their legal and compliance machinery. It got signed because I kept the sponsors inside Roche visible and answered every compliance question fast and complete. That channel then produced the NHS sales and a ten-year contract with OLVG.",
      },
    ],
    differentiator:
      "The posting asks for fluency in AI and automation as a lever for operating leverage. I do not talk about it, I build it: AI agents and a production MCP server on the Claude API, a configurable pricing engine, CRM integrations, an observability dashboard. When the right lever is automation I can ship it rather than queue for Engineering. The gaps, said plainly: I have not worked in brokerage, HR or Finance close, and this is an IC seat when I last held a VP title. That is deliberate. Six years wide, and now I want depth: one company, and outcomes I own long enough to compound.",
    metrics: [
      { value: "20+", label: "technology companies entered with zero context" },
      { value: "15", label: "countries run as one region, India office opened from zero" },
      { value: "7-figure", label: "reseller agreement unblocked through Roche legal and compliance" },
    ],
    coverLetter: "/letters/alpaca-corporate-ops.pdf",
    longWayRound: true,
  },
  {
    slug: "betterstack-operations",
    company: "Better Stack",
    role: "Operations Executive",
    headline: "An operator who has run the business, opened the entity, hired the team and builds the tooling himself.",
    sub: "Seven years running my own company and five running Brightcove's Asia region as VP, on Boston hours. I started in infrastructure, on call for live output, and I use Claude Code daily. Fully remote from Valencia, Prague a short flight.",
    why: [
      {
        title: "Operated a business, hired and let people go",
        body: "I ran Ziplake, a UK company, for seven years: 20+ client engagements, every contract and invoice mine. Before that I owned hiring and performance management for a 20-person team across Singapore, Mumbai and New Delhi at Brightcove, with under 10% turnover and 80% of promotions home-grown. And I formally opened the India office, which was mostly a legal/finance/people project run with headquarters functions that did not report to me.",
      },
      {
        title: "Contracts, entities and a regulated counterparty",
        body: "A seven-figure exclusive reseller agreement I negotiated through Roche Diagnostics stalled in their legal and compliance process. It got signed because I kept the sponsors inside Roche visible and answered every compliance question fast and complete. At Livepeer I built the contracting cadence and forecasting from nothing and led M&A due diligence, a domain I had not worked in before.",
      },
      {
        title: "Infrastructure is where I started",
        body: "Broadcast IT engineer at Nine Network: on call for 24/7 live output, incident process and root cause analysis against transmission deadlines that could not move. At a systems integrator I specified, procured and stood up the kit on site. Data centre operations is a return rather than a leap, and I run my own uptime/latency dashboard across a portfolio of production apps.",
      },
    ],
    differentiator:
      "The posting wants AI as part of how you work. I build it: agents and a production MCP server on the Claude API, a pricing engine, CRM integrations, and a Cloudflare Worker that watches every production app in my portfolio for health, deploy state, p50/p95 latency and uptime. So I am probably closer to a Better Stack customer than most people applying. The gaps, said plainly: I have worked events and spoken at them rather than organised a customer conference, and I have not run a formal compliance programme. I would rather say both than pretend.",
    metrics: [
      { value: "7 years", label: "running my own company, every contract and invoice mine" },
      { value: "20+", label: "people hired and managed across three offices, one entity opened from zero" },
      { value: "7-figure", label: "reseller agreement signed through Roche legal and compliance" },
    ],
    coverLetter: "/letters/betterstack-operations.pdf",
    longWayRound: true,
  },
  {
    slug: "cyara-partnerships",
    company: "Cyara",
    role: "EMEA Partner Manager",
    headline: "A partner manager who has signed the contract, run the programme and builds the AI himself.",
    sub: "18+ years recruiting and running ISV, reseller, SI and agency partners across EMEA and APAC, and I build AI agents and MCP servers on the Claude API. Fully remote from Valencia, on EMEA hours.",
    why: [
      {
        title: "Identify, negotiate, get it through compliance, then the revenue",
        body: "For a small IoT company with no EU channel I identified Roche Diagnostics, negotiated an exclusive global reseller agreement (seven figures, three-year minimum) and took it through Roche's legal and compliance process by keeping the commercial sponsors visible. That channel produced the NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "A partner programme run at scale",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and ran the global partner programme regionally: onboarding, enablement, joint business plans and performance reviews. The channel reached 35% of regional pipeline whilst the region grew from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "Cross-functional, from a seat that owned all of it",
        body: "As VP Asia I owned sales, partnerships, solutions engineering and customer success across 15+ countries, ran cross-timezone operations with Product, Marketing, Legal and Finance at US HQ, and opened the India office. I have negotiated with an $80B counterparty's legal team and with a founder who wanted to hold every point. Both signed.",
      },
    ],
    differentiator:
      "Cyara tests AI agents with AI agents. I build them: agents, a production MCP server and my own GTM automation on the Claude API. So the AI-provider partners in the job description are platforms I already build on, and that conversation happens as a builder rather than as a partner manager with a deck. The gaps, said plainly: I have not onboarded partners inside a CCaaS vendor (Vee24, a CX platform I sold across EMEA/APAC, is the nearest), and the SIs I have signed were regional rather than Accenture-scale. I would rather say both than pretend.",
    metrics: [
      { value: "7-figure", label: "Roche reseller agreement, taken through legal and compliance" },
      { value: "35%", label: "of regional pipeline via partners at Brightcove" },
      { value: "15+", label: "strategic ISV and agency partners recruited" },
    ],
    coverLetter: "/letters/cyara-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "coder-partnerships",
    company: "Coder",
    role: "Senior Strategic Partner Development Manager (UK)",
    headline: "A partner lead who has signed resellers and SIs, and spent two years inside one.",
    sub: "Eighteen years of partner-led growth across EMEA and APAC: an exclusive global reseller agreement through Roche Diagnostics, APAC's largest SI signed for Encoding.com, 15+ partners at Brightcove. I use Claude Code daily and build my own agents, so I am probably closer to a Coder user than most applicants. Fully remote from Valencia, UK citizen.",
    why: [
      {
        title: "Resellers: an exclusive global agreement, pushed through legal",
        body: "For a small IoT company with no EU channel I ran the outreach to Roche Diagnostics, Siemens and Beckman Coulter and negotiated an exclusive global reseller agreement through the Roche channel, seven figures on a three-year minimum. It stalled in their legal and compliance process and got signed because I kept the commercial sponsors visible. That channel then produced the NHS sales and a ten-year contract with OLVG.",
      },
      {
        title: "System integrators, from both sides of the table",
        body: "At Encoding.com I opened APAC from a written thesis, grew qualified pipeline 1200% and signed the region's largest SI as a partner. Early in my career I spent two years inside an SI (Gencom, Sydney) specifying and delivering other vendors' kit, so I know how an integrator makes money on a vendor and what makes them lean in.",
      },
      {
        title: "A partner programme run at scale",
        body: "At Brightcove I recruited 15+ ISV, agency and reseller partners across Asia and ran the global partner programme regionally: joint business plans, executive QBRs, technical enablement, co-marketing with partner sales. The channel reached 35% of regional pipeline whilst the region grew from ~$4M to ~$11.5M ARR with me as VP, and I led the team on the company's largest global deal.",
      },
    ],
    differentiator:
      "Coder's product is the governed environment for tools like Claude Code, and I use Claude Code every day. I build my own agents and a production MCP server on the Claude API, so when a partner's platform team asks how governed workspaces hold up with agentic workflows I can answer from use rather than the deck. The gap, said plainly: I have not worked at a DevOps tooling vendor. My platforms have been developer-facing API businesses (video infrastructure, encoding, streaming data). I would rather say that than pretend. Fully remote from Valencia, UK citizen with a UK number, fine with the travel.",
    metrics: [
      { value: "35%", label: "of regional pipeline via partners at Brightcove Asia" },
      { value: "7-figure", label: "exclusive global reseller agreement through Roche Diagnostics" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia as VP" },
    ],
    coverLetter: "/letters/coder-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "omilia-partnerships",
    company: "Omilia",
    role: "Partner Manager, UK",
    headline: "A partner manager who has built the channel before, and builds the AI too.",
    sub: "15+ partners recruited at Brightcove and a channel at 35% of regional pipeline. An exclusive Roche Diagnostics reseller agreement negotiated from zero. UK citizen, fully remote from Valencia on UK hours, and I ship LLM agents and MCP servers myself.",
    why: [
      {
        title: "The partner programme, run regionally",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and ran the global partner programme in the region: onboarding and enablement, joint business plans, partner business reviews against KPIs, co-sell with the direct team on registered deals. Partner-sourced pipeline sat in Salesforce and went to the CRO monthly. The channel reached 35% of regional pipeline whilst the region grew from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "One agreement, end to end",
        body: "For a small IoT company with no channel I ran the recruitment and negotiated an exclusive global reseller agreement through Roche Diagnostics, seven figures on a three-year minimum. It got through Roche's legal and compliance process because I kept the commercial sponsors visible and answered every question fast. That channel then produced the NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "UK grounding, gaps named",
        body: "Ziplake is a UK company. NHS, BBC, Sky, ITV and Heineken UK are customers I have sold to or expanded, and Vee24 (a customer-communications platform) is the nearest CX proof, including an enterprise POC with Honda's Middle East operation. The gaps: I have not run a partner programme inside a CCaaS vendor, and my UK network is healthcare/media rather than banking and insurance. I would rather say both than pretend.",
      },
    ],
    differentiator:
      "The spec asks the partner manager to work with Solutions Consulting on technical enablement. I am an engineer by training and I build LLM agents and a production MCP server myself, so that piece is work I do with them rather than hand off, and an SI's architects get a partner manager who has built on this class of platform. Why now: a founder-led company that has just raised $67M at $60M+ ARR, with a CRO who owns channel strategy and partner seats opening in the UK and DACH at the same time, is at the point where a partner programme either becomes a channel or stays a logo page. Bell Integration/Sabio/TTEC Digital on the partner page say the UK ecosystem already has the right shape. I think the job is making it produce pipeline.",
    metrics: [
      { value: "35%", label: "of regional pipeline from the partner channel I built at Brightcove" },
      { value: "15+", label: "ISV and agency partners recruited, onboarded and reviewed" },
      { value: "7-figure", label: "Roche Diagnostics reseller agreement, then NHS sales and a 10-year OLVG contract" },
    ],
    coverLetter: "/letters/omilia-partnerships.pdf",
  },
  {
    slug: "supabase-solutions",
    company: "Supabase",
    role: "Pre-Sales Solutions Architect (SA) Leader",
    headline: "An SA leader who did the SA job first, then owned the number.",
    sub: "Senior Solutions Engineer to Technical Director to VP at Brightcove in three years. A 20+ person team, ~$4M to ~$11.5M ARR at 120%+ of quota every year, and I still ship production software on the stack your SfP/OAuth partners run on.",
    why: [
      {
        title: "The arc, in the order your posting describes it",
        body: "I came up through pre-sales: Grass Valley across 12+ Asian countries, then Senior Solutions Engineer at Brightcove. Within three years I was Technical Director, technically responsible for every deal and customer in the region, and then Vice President. The individual SA job, then the oversight job, then the number. I have the formal title for the middle step, which most SE-turned-leaders skip.",
      },
      {
        title: "Player-coach, with the numbers to show for it",
        body: "As VP I built and led a 20+ person team across sales, solutions engineering, channel and customer success in Singapore, Mumbai and New Delhi, and managed managers. The region grew from ~$4M to ~$11.5M ARR at 120%+ of quota every year. Turnover stayed under 10% and 80% of AE promotions were home-grown. I stepped in on the largest evaluations, including the company's biggest global deal (~$4M ARR), and spent the rest of the week in 1:1s, deal reviews and PoC scoping. I owned customer success in the same region, so handoff quality was my own problem.",
      },
      {
        title: "Coverage and playbooks, gaps named",
        body: "Four of your five channels are ground I have worked: direct sales across APAC, systems integrators/solution providers (APAC's largest SI for Encoding.com, two years inside an SI at Gencom, a Roche Diagnostics reseller channel), 15+ ISV and integration partners, and 20+ startup founders through Ziplake. At Livepeer I built the commercial operating system from scratch - forecasting, contracting cadence, CRM, team training - so quality did not depend on tenure. The gaps: I have not run Postgres at scale and I have not carried a hyperscaler alliance. I would rather say both here than in a PoC.",
      },
    ],
    differentiator:
      "Your SfP/OAuth channel (Lovable, Bolt, Anthropic) is a stack I ship on rather than one I read about. I build LLM applications on the Claude API, run a production remote MCP server, and this site runs on Vercel next to a Cloudflare Worker I wrote. So when an SA needs an escalation on how an AI-builder partner's users actually hit the database, I have been that user. Why now: the SA Leader and TAM Leader postings went up the same week, which reads as a Success organisation being built out properly rather than a backfill. I think that is the moment a function either gets playbooks or gets tenure-dependent, and I have done the playbook version before.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia as VP, 120%+ of quota every year" },
      { value: "SE → VP", label: "in three years, via Technical Director for every deal in the region" },
      { value: "<10% / 80%", label: "team turnover / AE promotions developed internally" },
    ],
    coverLetter: "/letters/supabase-solutions.pdf",
    longWayRound: true,
  },
  {
    slug: "truenas-channels",
    company: "TrueNAS",
    role: "Sr. Director / VP, Global Channel Sales",
    headline: "A channel leader who started as an infrastructure engineer.",
    sub: "A partner channel at 35% of regional pipeline at Brightcove, an exclusive global reseller agreement through Roche Diagnostics, and two years inside a systems integrator before any of it. Fully remote from Valencia, on CET with good overlap into US hours.",
    why: [
      {
        title: "Partner-attached revenue, forecast every quarter",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and ran the global partner programme in the region: joint business plans, partner business reviews, enablement, co-sell with the direct team. The channel reached 35% of regional pipeline and the business forecast against it, whilst I took the region from ~$4M to ~$11.5M ARR at 120%+ of quota every year.",
      },
      {
        title: "Resellers and integrators, signed and producing",
        body: "For a small medical IoT company with no European channel I negotiated an exclusive global reseller agreement through Roche Diagnostics, seven figures on a three-year minimum, and got it through the legal and compliance process of an $80B organisation. That channel produced NHS sales and a ten-year contract with OLVG. At Encoding.com I signed APAC's largest systems integrator as a partner and grew qualified pipeline 1200%.",
      },
      {
        title: "A team across countries, gaps named",
        body: "As VP I led 20+ people across Singapore, Mumbai and New Delhi, channel included, and managed managers, with turnover under 10%. The gaps, said plainly: I have not sold storage, I have not run a Federal/SLED motion, and I ran a global partner programme regionally rather than designing the tiers myself. I would rather say that here than in an interview.",
      },
    ],
    differentiator:
      "I am an engineer by training. Before the commercial roles I built broadcast infrastructure for Nine Network, including its first all-IP Olympics in Beijing, and spent two years at a systems integrator specifying and delivering other vendors' kit. Media workloads are among the heaviest storage users there are, so the conversation a VAR or integrator has with its own engineers is one I have been on both sides of. I also build my own GTM tooling (AI agents, CRM automation), which I think matters when a global partner team has to scale programmes and enablement without waiting on engineering. Why now: a new CEO and a new CRO, both announced on partner-led growth, and a global channels seat opening under them. That is the moment a channel either gets a programme or stays a list of resellers.",
    metrics: [
      { value: "35%", label: "of regional pipeline from the partner channel at Brightcove Asia" },
      { value: "7-figure", label: "exclusive global reseller agreement through Roche Diagnostics" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia as VP, 120%+ of quota every year" },
    ],
    coverLetter: "/letters/truenas-channels.pdf",
    longWayRound: true,
  },
  {
    slug: "jove-international-sales",
    company: "JoVE",
    role: "Senior Director of International Sales",
    headline: "I ran a video SaaS region across 15+ countries, with managers under me.",
    sub: "As VP Asia at Brightcove I took the region from ~$4M to ~$11.5M ARR at 120%+ of quota every year, with sales, solutions, sales ops, channel and customer success in one team. Fully remote from Valencia, on CET between APAC mornings and US afternoons.",
    why: [
      {
        title: "A multi-country number, owned every quarter",
        body: "The team spanned Singapore, Mumbai and New Delhi and sold across 15+ countries. When pipeline alone would not make the number I went after the large deals above run-rate, and the team closed Brightcove's largest global deal, $12M over three years. Cove Club in 2017, 2018 and 2019.",
      },
      {
        title: "Coaching that kept people",
        body: "80% of AE promotions came from inside the team and annual turnover stayed under 10% in a hard hiring market. Customer success sat in the same team, and average account value went from $40K to $250K+ through renewals and expansion.",
      },
      {
        title: "Process, CRM and the gap named",
        body: "At Livepeer I built the commercial operating system with the CRM at the centre: forecasting, contracting cadence, documentation, team training. I have sold into universities (UK market entry for an edtech) and life sciences (Roche Diagnostics, NHS, OLVG). To be clear, I managed managers for about two years, not eight. I would rather say that here than in an interview.",
      },
    ],
    differentiator:
      "I am an engineer by training. Before the commercial roles I built broadcast infrastructure for Nine Network, including its first all-IP Olympics in Beijing, and I spent most of my career selling video platforms. JoVE sells video to institutions, so the product conversation is one I already know. I also build my own pipeline and GTM tooling (AI agents, lead scoring, CRM integrations), which means the KPI layer a two-region sales org needs is something I would probably instrument in the first month rather than wait for.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia as VP, 120%+ of quota every year" },
      { value: "$40K → $250K+", label: "average account value, through renewals and expansion" },
      { value: "80%", label: "of AE promotions home-grown, with turnover under 10%" },
    ],
    coverLetter: "/letters/jove-international-sales.pdf",
    longWayRound: true,
  },
  {
    slug: "axle-partnerships",
    company: "Axle Energy",
    role: "Partnerships",
    headline: "I get partners live, then I grow the account.",
    sub: "18+ years in client-facing B2B SaaS and technology, from solutions engineer to VP. I would bring that to the suppliers and OEMs rolling out flexibility on Axle.",
    why: [
      {
        title: "Onboarding a big partner's channel",
        body: "I negotiated an exclusive global agreement for a medical IoT company to resell through the Roche Diagnostics channel, then worked with 30+ Roche people on enablement and account work so their teams could sell it. That produced multiple NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "Account growth after go-live",
        body: "At Brightcove I ran Asia with sales, partnerships, solutions and customer success in one team. Average account value went from $40K to $250K+ ACV through expansion, and the region grew from ~$4M to ~$11.5M ARR whilst I was VP.",
      },
      {
        title: "Field feedback into product",
        body: "On the Roche rollout a lot of the value was getting what we heard in the field back to the product team quickly. At Livepeer I built the processes behind the partnerships (forecasting, contracting cadence, CRM, team training) so they scaled past me.",
      },
    ],
    differentiator:
      "I'm an engineer by training. I started in broadcast infrastructure, building flyaway kits that had to go live within minutes of landing, and moved through solutions engineering to Technical Director before running a region. These days I build my own tooling (AI agents, an MCP server, lead scoring and dashboards), so I can work directly with your engineers and turn partner data into product decisions.",
    metrics: [
      { value: "$40K → $250K+", label: "average account value, through expansion" },
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia as VP" },
      { value: "30+", label: "Roche people worked with to get the channel selling" },
    ],
    coverLetter: "/letters/axle-partnerships.pdf",
  },
  {
    slug: "axle-international-expansion",
    company: "Axle Energy",
    role: "International Expansion",
    headline: "I open the next market, then do the deals that prove it.",
    sub: "18+ years in B2B software across 15+ countries, mostly as the first commercial person in a new region. Engineer by training, based in Valencia, and keen to put that behind energy flexibility.",
    why: [
      {
        title: "New markets from a written thesis",
        body: "For Encoding.com I opened APAC from a standing start: a market-entry thesis, an executive roadshow across Singapore, India, Malaysia and Thailand, then the region's largest systems integrator signed as a partner. Qualified pipeline grew 1200%.",
      },
      {
        title: "Large, regulated counterparties",
        body: "For an Australian IoT company with no EU channel I negotiated an exclusive global reseller agreement through Roche Diagnostics, seven figures on a three-year minimum, and took it through Roche's legal and compliance process. That channel produced NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "Country launches that turned into revenue",
        body: "As VP Asia at Brightcove we opened Vietnam, Taiwan, Thailand and the Philippines with local partners for $2M+ new ARR, and I formally opened the India office. The region grew from ~$4M to ~$11.5M ARR over that time.",
      },
    ],
    differentiator:
      "I trained as an engineer (MEng Electronic Engineering) and I still build my own tooling, AI agents and API integrations included, so I can talk through a developer-first platform like yours with an OEM's engineers myself. Energy markets are new ground for me, and I would rather say that plainly. Regulation is learnable at speed. Getting a big organisation to take the next call is the part I have done many times.",
    metrics: [
      { value: "1200%", label: "qualified pipeline growth opening APAC for Encoding.com" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
      { value: "~$4M → ~$11.5M", label: "ARR at Brightcove Asia as VP" },
    ],
    coverLetter: "/letters/axle-international-expansion.pdf",
    longWayRound: true,
  },
  {
    slug: "tether-ai-expansion",
    company: "Tether",
    role: "Head of AI Expansion",
    headline: "I close big technology partnerships, and I build with AI myself.",
    sub: "18+ years selling enterprise technology across EMEA and APAC, an engineer by training, and keen to take QVAC to organisations where privacy and control decide the purchase.",
    why: [
      {
        title: "Large partnerships, personally closed",
        body: "I originated an exclusive global reseller agreement through the Roche Diagnostics channel, seven figures on a three-year minimum, and took it through Roche's legal and compliance process. The channel produced NHS sales and a ten-year contract with OLVG. At Brightcove I led the team that closed the company's largest global deal, $12M over 3 years.",
      },
      {
        title: "A region and a team built from a small base",
        body: "As VP Asia at Brightcove I built a 20+ person team across Singapore, Mumbai and New Delhi (sales, solutions engineering, channel, customer success) and grew the region from ~$4M to ~$11.5M ARR. Turnover stayed under 10% and 80% of AE promotions came from inside.",
      },
      {
        title: "Infrastructure partners, not just customers",
        body: "At Livepeer, a decentralized video infrastructure network, I led global GTM and signed Tier-1 partnerships including Aptos ($500K), then built the forecasting/contracting/CRM cadence behind them. At Brightcove 15+ ISV and agency partners drove 35% of regional pipeline.",
      },
    ],
    differentiator:
      "I build AI myself. I ship LLM agents, a production MCP server and GTM automation on the Claude API, and I started as an electronic engineer in broadcast infrastructure. So I can work through a use case with your AI engineers in the morning and take it to a CIO as a business case in the afternoon.",
    metrics: [
      { value: "$12M", label: "largest global deal at Brightcove, over 3 years" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
      { value: "~$4M → ~$11.5M", label: "ARR at Brightcove Asia as VP" },
    ],
    coverLetter: "/letters/tether-ai-expansion.pdf",
    longWayRound: true,
  },
  {
    slug: "arenko-partnerships",
    company: "Arenko",
    role: "Partnerships & International Growth",
    headline: "Nimbus is proven in the UK. I take products like that into the next market.",
    sub: "18+ years in B2B software across 15+ countries, usually as the first commercial person in a new region. Engineer by training, based in Valencia, two hours from Blackfriars, and keen to put that behind grid-scale storage.",
    why: [
      {
        title: "The next market after home-market success",
        body: "As VP Asia at Brightcove we opened Vietnam, Taiwan, Thailand and the Philippines with local partners for $2M+ new ARR, and I formally opened the India office. The region grew from ~$4M to ~$11.5M ARR whilst I led it. Germany, Ireland and the US are the same kind of problem.",
      },
      {
        title: "Large, careful counterparties",
        body: "For a small Australian IoT company I negotiated an exclusive global reseller agreement through Roche Diagnostics, seven figures on a three-year minimum, and took it through Roche's legal and compliance process. I'd guess RWE, Vattenfall and the infrastructure funds buy in a similar way.",
      },
      {
        title: "A written thesis, then the partners",
        body: "For Encoding.com I opened APAC from a market-entry thesis and an executive roadshow across Singapore, India, Malaysia and Thailand, then signed the region's largest systems integrator. Qualified pipeline grew 1200%.",
      },
    ],
    differentiator:
      "I started as an engineer in live broadcast, where I was the sole designer of Nine Network's digital delivery for the Beijing 2008 Olympics and 100% uptime was the minimum. Today I build my own AI agents and integrations. So I can take an AI-enabled control and trading platform into a customer's engineering review myself. Energy markets are new ground for me, and I would rather say that plainly.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR at Brightcove Asia as VP" },
      { value: "4 + India", label: "new Asian markets opened with partners, plus the India office" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
    ],
    coverLetter: "/letters/arenko-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "severalnines-partnerships",
    company: "Severalnines",
    role: "Partner Development Manager",
    headline: "Partner programmes taken from a first meeting to partner-sourced ARR.",
    sub: "18+ years in infrastructure and SaaS, an engineer by training, and keen to build the ClusterControl and CCX partner programme with hosting providers, cloud providers, resellers and integrators.",
    why: [
      {
        title: "A partner channel sales could forecast against",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia. The channel grew to drive 35% of regional pipeline, and sales forecast against that number every quarter. Over the same years I led the region from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "First deals through a partner, from zero",
        body: "A small medical IoT company had no European channel. I went after Roche Diagnostics and got to an exclusive global reseller agreement, seven figures over a three-year minimum, through Roche's legal and compliance process. Revenue followed through the partner: NHS sales and a ten-year contract with OLVG.",
      },
      {
        title: "Partner functions built from scratch",
        body: "At Watching That I built the partnerships function and signed four partners across Europe, the US and APAC, including Brightcove, which they had chased for 3-4 years. At Livepeer I put in the forecasting, contracting cadence and CRM behind the partnerships, including Aptos ($500K).",
      },
    ],
    differentiator:
      "I started as an engineer. MEng, then 24/7 live broadcast operations at Nine Network, then presales through to Technical Director at Brightcove. I am not a DBA, but I have run infrastructure in production and been the one on call, so I can sit with a hosting provider's engineers and talk about failover and backups in their terms. I also build my own GTM tooling (AI agents, HubSpot/CRM automation), which helps when one person owns the whole partner pipeline.",
    metrics: [
      { value: "35%", label: "of regional pipeline from partners at Brightcove Asia" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
      { value: "~$4M → ~$11.5M", label: "ARR at Brightcove Asia as VP" },
    ],
    coverLetter: "/letters/severalnines-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "nebius-solutions",
    company: "Nebius",
    role: "Director, Solutions Architecture EMEA",
    headline: "An SA leader who has built a multi-country technical org once already.",
    sub: "Senior Solutions Engineer to Technical Director to VP at Brightcove in three years. A 20+ person team over three offices and 15+ countries, ~$4M to ~$11.5M ARR, and I still build AI applications myself. Fully remote from Valencia.",
    why: [
      {
        title: "A regional technical org, built from a 4-person office",
        body: "I joined Brightcove Asia as a Senior Solutions Engineer when the office was four people. Within three years I was Technical Director, technically responsible for every deal and customer in the region, and then VP. I built and led a 20+ person organisation across solutions engineering, sales, channel and customer success in Singapore, Mumbai and New Delhi, with managers reporting to me. Turnover stayed under 10% and 80% of AE promotions were home-grown.",
      },
      {
        title: "Player-coach on the deals that matter",
        body: "The region grew from ~$4M to ~$11.5M ARR at 120%+ of quota every year. I stepped in on the largest opportunities, including the company's biggest global deal (~$4M ARR, $12M over three years), and spent the rest of the week in 1:1s, deal reviews, hiring and PoC scoping. Customers sat in 15+ countries at very different levels of maturity, from established broadcasters to first-time buyers in markets we had just opened.",
      },
      {
        title: "European enterprise work since 2019",
        body: "For a small Australian IoT company I took an exclusive global reseller agreement through Roche Diagnostics' legal and compliance process, seven figures on a three-year minimum. It produced NHS sales and a 10-year contract with OLVG in the Netherlands. For Encoding.com I expanded accounts at Sky, BBC and ITV and opened APAC from a written thesis.",
      },
    ],
    differentiator:
      "I build AI applications myself: LLM apps on the Claude API, a production remote MCP server, Next.js on Vercel and a Cloudflare Worker that monitors latency and uptime across a portfolio of apps. So I know the inference customer's side of the table. To be clear - I have not run GPU clusters, Kubernetes platforms or a hyperscaler team. Early on I would lean on your senior SAs for the deep infrastructure whilst I sort out coverage/hiring and the operating rhythm with Sales.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia as VP, 120%+ of quota every year" },
      { value: "SE → VP", label: "in three years, via Technical Director for every deal in the region" },
      { value: "20+ / 3 offices", label: "people led over Singapore, Mumbai and New Delhi, managers included" },
    ],
    coverLetter: "/letters/nebius-solutions.pdf",
    longWayRound: true,
  },
  {
    slug: "cactos-sales",
    company: "Cactos",
    role: "VP International Sales (incl. Interim CSO)",
    headline: "A sales leader who has run a multi-country team and still closed the biggest deal.",
    sub: "VP Asia at Brightcove: a 20+ person team over three offices and 15+ countries, ~$4M to ~$11.5M ARR at 120%+ of quota. New markets opened in Asia, APAC and Europe since. Fully remote from Valencia, in Helsinki whenever the work needs it.",
    why: [
      {
        title: "Manage the team, close the deals",
        body: "As VP Asia I led a 20+ person team across sales, solutions engineering, channel and customer success over Singapore, Mumbai and New Delhi. The region grew from ~$4M to ~$11.5M ARR at 120%+ of quota every year. I stayed in the largest deals, including the company's biggest global deal (~$4M ARR, $12M over three years).",
      },
      {
        title: "New markets, more than once",
        body: "At Brightcove we opened Vietnam, Taiwan, Thailand and the Philippines ($2M+ new ARR) and I opened the India office. Since then I have opened APAC for Encoding.com from a written thesis (pipeline up 1200%, the region's largest systems integrator signed) and Europe for an Australian IoT hardware company through Roche Diagnostics.",
      },
      {
        title: "Long cycles and capital purchases",
        body: "Before Brightcove I sold broadcast playout systems across 12+ Asian countries at Grass Valley, and specified and procured equipment for a systems integrator. The Roche channel for BinaryTech produced NHS sales and a 10-year contract with OLVG in the Netherlands.",
      },
    ],
    differentiator:
      "I'm an engineer by training (MEng) and I still build software myself - AI agents, API integrations, CRM automation. To be clear - Nordic electricity markets are new ground for me. I think the engineering habit is what gets me to grips with spot/intraday/balancing and how Spine trades them quickly, with your trading team as the sounding board, whilst I keep deal flow and the forecast steady through the interim period.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown at Brightcove Asia as VP, 120%+ of quota every year" },
      { value: "4 + India", label: "new markets opened at Brightcove ($2M+ new ARR), plus the India office" },
      { value: "10-year", label: "OLVG contract through the Roche Diagnostics channel I built for BinaryTech" },
    ],
    coverLetter: "/letters/cactos-sales.pdf",
    longWayRound: true,
  },
  {
    slug: "weflow-partnerships",
    company: "Weflow",
    role: "Head of Partnerships",
    headline: "A partner channel built for the CRO who has to forecast against it.",
    sub: "18+ years building partner channels in B2B SaaS, a VP who ran the regional number, and someone who builds his own CRM and GTM automation. Fully remote from Valencia, two hours from London.",
    why: [
      {
        title: "Agency and integrator partners that carried pipeline",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia. The channel grew to drive 35% of regional pipeline, and sales forecast against that number every quarter. Over the same years I led the region from ~$4M to ~$11.5M ARR as VP.",
      },
      {
        title: "Partnership deals structured between unequal parties",
        body: "A small medical IoT company had no European channel. I got to an exclusive global reseller agreement through Roche Diagnostics, seven figures over a three-year minimum, and held firm on exclusivity and the minimum through Roche's legal and compliance process. Revenue came through the partner: NHS sales and a ten-year contract with OLVG.",
      },
      {
        title: "Partner functions built from the ground up",
        body: "At Watching That I built the partnerships function from scratch and signed four partners across Europe, the US and APAC, including Brightcove. For Encoding.com I signed APAC's largest systems integrator. Before Brightcove I spent two years inside an integrator, so I have sat on that side of the table.",
      },
    ],
    differentiator:
      "I have been the VP whose forecast depended on what reps put into the CRM, which is the problem Weflow sells into. I also build my own GTM tooling (AI agents, CRM integration, lead scoring), so I can talk to RevOps agencies and implementation partners in their terms. To be clear - I have not worked in private equity. Advising 20+ B2B SaaS founders and running M&A due diligence at Livepeer is the nearest I have, and I think it gets me most of the way to a credible conversation with an operating partner.",
    metrics: [
      { value: "35%", label: "of regional pipeline from 15+ ISV and agency partners at Brightcove Asia" },
      { value: "~$4M → ~$11.5M", label: "ARR at Brightcove Asia as VP, 120%+ of quota every year" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics" },
    ],
    coverLetter: "/letters/weflow-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "desertant-partnerships",
    company: "Desert Ant Labs",
    role: "Partnerships Manager, Europe",
    headline: "Partner deals taken from the first call to a launched integration.",
    sub: "18+ years of partnerships at developer platforms and video infrastructure, an engineer who went from solutions engineer to VP, and someone who pays per-call API bills on his own AI products. Fully remote from Valencia, on CET.",
    why: [
      {
        title: "The only person in the function, more than once",
        body: "At Watching That there was no partnerships function, so I was it. I found the targets, ran the calls, wrote the proposals and signed Brightcove, a platform the company had chased for 3-4 years, then three more across Europe, the US and APAC. For Mux I built a qualified APAC partner pipeline of 15 in six months.",
      },
      {
        title: "Technical enough for the CTO in the room",
        body: "I trained as an engineer (MEng Electronic Engineering) and went from Senior Solutions Engineer to Technical Director to VP at Brightcove. The partner channel I ran there reached 35% of regional pipeline whilst the region grew from ~$4M to ~$11.5M ARR. Most of those years were spent explaining video infrastructure to broadcaster and platform engineering teams.",
      },
      {
        title: "Pricing and terms, held under pressure",
        body: "For a small IoT company I got to an exclusive global reseller agreement through Roche Diagnostics, seven figures on a three-year minimum. It stalled in Roche's legal process. I kept Roche's sponsors visible and held the founder firm on exclusivity and the minimum, and the channel went on to produce NHS sales and a ten-year OLVG contract in the Netherlands.",
      },
    ],
    differentiator:
      "Your first models are video and audio models (Clear, Clips, Who, Align, Voz), and video is where I spent 18 years: Brightcove, Grass Valley, Encoding.com, Mux, Livepeer, Watching That. I also build my own AI products on the Claude API and pay the per-call bill, so no per-call cost and data staying on the device is a pitch I would buy before I sold it. To be clear - I have not shipped an on-device model. I think the video platforms I know are probably the fastest first partner segment for you.",
    metrics: [
      { value: "15", label: "qualified APAC partners in six months for Mux, a developer video API" },
      { value: "35%", label: "of regional pipeline from 15+ ISV and agency partners at Brightcove Asia" },
      { value: "~$4M → ~$11.5M", label: "ARR at Brightcove Asia as VP, 120%+ of quota every year" },
    ],
    coverLetter: "/letters/desertant-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "kanpla-hardware-partnerships",
    company: "Kanpla",
    role: "Head of Hardware and Partnerships",
    headline: "Hardware that is live on the date you promised, and the partners who get it there.",
    sub: "An engineer who has specified, procured and stood up field hardware against deadlines that could not move, then negotiated the partner agreements that took a device company into Europe. Fully remote from Valencia, inside the EU.",
    why: [
      {
        title: "Field hardware that works on arrival",
        body: "At Nine Network I designed, built and supported ~20 flyaway broadcast kits that went live within 2-3 minutes of landing, in disaster and conflict zones on every continent. I was also the sole design and delivery lead for the Beijing 2008 Olympics. At a systems integrator I specified and procured equipment and delivered it on customer sites in Australia, Papua New Guinea and Malaysia.",
      },
      {
        title: "Partner agreements with the commercials held",
        body: "An Australian IoT device company had no European channel. I signed Roche Diagnostics as the distribution partner and expanded it into an exclusive global reseller agreement, seven figures over a three-year minimum. I held firm on exclusivity and the minimum through Roche's legal and compliance process, and the channel produced NHS sales and a ten-year contract with OLVG.",
      },
      {
        title: "A function built across countries",
        body: "As VP Asia at Brightcove I built a 20+ person team over Singapore, Mumbai and New Delhi, managed managers and formally opened the India office. The region grew from ~$4M to ~$11.5M ARR, with 15+ partners driving 35% of pipeline.",
      },
    ],
    differentiator:
      "I'm an engineer (MEng) who has spent the last decade on the commercial side, so I can read a device spec and negotiate the margin on it in the same meeting. I also build my own tooling (AI agents, CRM automation, dashboards), which matters when the demand forecast has to come out of the sales pipeline. To be clear - I have not run a POS or kiosk fleet, or owned customs and Incoterms for a European distribution operation. I think the field-hardware habit gets me to grips with both quickly, with Delivery and Finance as the sounding board.",
    metrics: [
      { value: "~20 kits", label: "flyaway broadcast kits designed and built, live within 2-3 minutes of landing" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics, three-year minimum" },
      { value: "20+ / 3 offices", label: "people led over Singapore, Mumbai and New Delhi, managers included" },
    ],
    coverLetter: "/letters/kanpla-hardware-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "circle-partnerships",
    company: "Circle",
    role: "Director, Partner Manager, Enterprise, EMEA",
    headline: "The work after the signature, carried through to live, growing usage.",
    sub: "18+ years of enterprise partnerships and strategic accounts across EMEA and APAC, from Roche Diagnostics to Brightcove's largest global deal. I build my own AI tooling too. Fully remote from Valencia, on UK time ±1h.",
    why: [
      {
        title: "Through Legal and Compliance, and out the other side",
        body: "For a small IoT company I signed Roche Diagnostics, an $80B regulated business, and expanded it into an exclusive global reseller agreement, seven figures on a three-year minimum. It stalled in Roche's legal and compliance review. I kept their commercial sponsors engaged and answered every question fast and complete, and the channel went live with NHS sales and a 10-year contract with OLVG.",
      },
      {
        title: "Growth inside the account",
        body: "As VP Asia at Brightcove I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota every year. Average account value went from $40K to $250K+ ACV as customers added teams, products and markets. I also led the team that closed the company's largest global deal, $12M over three years.",
      },
      {
        title: "A model built where none existed",
        body: "At Livepeer there was no commercial process, so I put one in: forecasting, contracting cadence, deal documentation and the CRM as the one source of truth. At Watching That I built the partnerships function from nothing and signed Brightcove, a partner they had chased for 3-4 years.",
      },
    ],
    differentiator:
      "Your posting asks for AI fluency in almost every line: reporting, playbooks, enablement, forecasting. I build that tooling myself, with LLM applications on the Claude API, a production MCP server for shared business context and the automation behind my own pipeline reporting. I have also worked with blockchain infrastructure at Livepeer, where I signed Aptos ($500K). To be clear - treasury, cross-border payments and MiCA are not my background, and I would lean on your Legal and Compliance teams early.",
    metrics: [
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics, live with NHS and OLVG" },
      { value: "$40K → $250K+", label: "average account value at Brightcove Asia" },
      { value: "~$4M → ~$11.5M", label: "ARR at Brightcove Asia as VP, 120%+ of quota every year" },
    ],
    coverLetter: "/letters/circle-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "percona-partnerships",
    company: "Percona",
    role: "Director, Global Partnerships & Channels",
    headline: "Fewer partners, each one actually producing pipeline.",
    sub: "18+ years building partner programmes from nothing and running them on pipeline rather than partner count, with VARs and regional SIs as the contracting vehicle in markets direct sales could not reach. I build the attribution tooling myself. Fully remote from Valencia.",
    why: [
      {
        title: "A VAR as the contracting vehicle",
        body: "An Australian IoT company had no European channel. I signed Roche Diagnostics, an $80B regulated business, as the distribution partner, then expanded it into an exclusive global reseller agreement, seven figures on a three-year minimum. Local paper, local relationships, in markets a small company could not transact in on its own. It stalled inside Roche's Legal and Compliance review, so I kept their commercial sponsors visible and got every question answered fast and complete, whilst holding our side firm on exclusivity and the minimum. The channel produced NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "Partners measured on pipeline",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and the channel drove 35% of regional pipeline. That was the number the function was run, reviewed and resourced on. I also ran regional execution of the global partner programs, including the rules of engagement that got direct sales selling with partners rather than around them.",
      },
      {
        title: "The operating foundation, built from nothing",
        body: "At Livepeer there was no commercial process at all, so I put one in: forecasting, contracting cadence, deal documentation and the CRM as the one source of truth. At Watching That I built the partnerships function from scratch and signed Brightcove, a partner they had chased for 3-4 years. Opening APAC for a US video SaaS company, I signed the region's largest systems integrator for delivery and support, and moved qualified pipeline 1200%.",
      },
    ],
    differentiator:
      "Partner-sourced and partner-influenced attribution, deal registration and the reporting on top of it are a systems problem, and I build systems. I ship LLM applications on the Claude API, a production MCP server for shared business context, and my own CRM automation and pipeline dashboards. To be clear - I have not run hyperscaler Marketplace listings, private offers or committed-spend motions, and I have not built VARs in LATAM. Asia/EMEA yes, LATAM no. I think the channel build is the harder half to learn, and I would want AWS partner-side help on the rest.",
    metrics: [
      { value: "35%", label: "of regional pipeline through partners at Brightcove, from 15+ ISV and agency partners" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics, live with NHS and OLVG" },
      { value: "1200%", label: "qualified pipeline growth opening APAC, with the region's largest systems integrator signed" },
    ],
    coverLetter: "/letters/percona-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "hightouch-tam",
    company: "Hightouch",
    role: "Technical Account Manager, EMEA",
    headline: "The technical owner of the account, who also grows it.",
    sub: "I went Senior Solutions Engineer to Technical Director to VP at Brightcove, technically responsible for every customer in a 15+ country region. The accounts went from $40K to $250K+ average value. I build data and AI tooling myself. Fully remote from Valencia, on UK time ±1h.",
    why: [
      {
        title: "Retention and expansion, with a number on it",
        body: "As VP Asia at Brightcove I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota every year. Average account value went from $40K to $250K+ ACV, because existing customers added teams, products and markets. I also led the team that closed the company's largest global deal, $12M over three years.",
      },
      {
        title: "Technically accountable for every customer in the region",
        body: "Before VP I was Technical Director at Brightcove, technically responsible for all sales and customers across 15+ countries. Solution design, onboarding, best-practice guidance and the escalation path when a live platform broke, for hundreds of customers from mid-market up to the largest in Asia. Regional use cases and integration gaps went back to engineering in Boston on a weekly cadence.",
      },
      {
        title: "Escalations against a deadline that cannot move",
        body: "At Nine Network I ran on-call incident process management for 24/7 live broadcast output, including the Qantas news service, where root cause analysis happened against a transmission deadline. I also designed and delivered the broadcaster's entire digital presence for the Beijing 2008 Olympics on my own, with 8 weeks on the ground in Beijing.",
      },
    ],
    differentiator:
      "Your users are data teams, and I build. LLM applications on the Claude API, a production MCP server that gives AI tools a shared business-context layer, API integrations, CRM data sync and my own reporting dashboards, with an MEng in Electronic Engineering underneath it. To be clear - I am not a warehouse specialist. No dbt models or Snowflake in production, so I would be learning your stack properly in month one rather than arriving with it. What I bring is the ability to understand a customer's problem at the systems level and then carry the commercial outcome on top of it.",
    metrics: [
      { value: "$40K → $250K+", label: "average account value at Brightcove Asia, on expansion inside existing customers" },
      { value: "~$4M → ~$11.5M", label: "regional ARR as VP, at 120%+ of quota every year" },
      { value: "24/7", label: "on-call incident and escalation management for live broadcast output" },
    ],
    coverLetter: "/letters/hightouch-tam.pdf",
    longWayRound: true,
  },
  {
    slug: "atom-ecosystem",
    company: "Atom.com",
    role: "Head of Ecosystem",
    headline: "The first ecosystem hire, who has already been the whole function.",
    sub: "18+ years building partner programmes from nothing and running them on pipeline rather than partner count. At Brightcove the channel I built produced 35% of regional pipeline. I also ship production AI software, so I meet AI startups and developer-tool founders as a peer. Fully remote from Valencia.",
    why: [
      {
        title: "Built from zero, then signed the partner they had chased for years",
        body: "At Watching That I was Head of Partnerships and I was the function. Nothing existed when I arrived, so I built the thing, ran outbound BD to net-new targets and signed Brightcove, a partner the company had pursued for 3-4 years, plus three more across Europe, the US and APAC. That is a partnerships programme from concept to signed revenue, done solo.",
      },
      {
        title: "Partners measured on pipeline, not partner count",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and the channel produced 35% of regional pipeline. That was the number the function was run, reviewed and resourced on. I also ran regional execution of the global partner programs: enablement, joint go-to-market, co-marketing and the rules of engagement that got direct sales selling with partners rather than around them.",
      },
      {
        title: "The operating system underneath, and the hard negotiation on top",
        body: "At Livepeer there was no commercial process at all, so I put one in: forecasting, contracting cadence, deal documentation and the CRM as the single source of truth. On the deal side, for a small IoT company I signed Roche Diagnostics, an $80B regulated business, and negotiated it up into an exclusive global reseller agreement, seven figures on a three-year minimum. It produced NHS sales and a ten-year contract with OLVG.",
      },
    ],
    differentiator:
      "Your partner universe is AI startups, developer tools, accelerators and venture funds, and I build in that world rather than only sell into it. I ship LLM applications on the Claude API, a production remote MCP server that gives AI tools a shared business-context layer, and my own go-to-market automation and pipeline dashboards. Alongside that I have advised 20+ SaaS and AI founders and I host a GTM podcast, 26+ episodes with sales and partnerships leaders. To be clear - my relationships are strongest in video/SaaS and across APAC/EMEA, not a US AI-VC book. Some of those I would be building from a standing start, and the podcast and the founder advisory work are the warm route in.",
    metrics: [
      { value: "35%", label: "of regional pipeline through partners at Brightcove, from 15+ ISV and agency partners" },
      { value: "3 functions", label: "built from zero: Watching That partnerships, Livepeer commercial ops, Encoding.com APAC" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics, live with NHS and OLVG" },
    ],
    coverLetter: "/letters/atom-ecosystem.pdf",
    longWayRound: true,
  },
  {
    slug: "scout-global-channel",
    company: "Scout Global",
    role: "Global Channel Leader",
    headline: "A channel leader who has owned the number, not the programme.",
    sub: "18+ years of partner-generated revenue across Europe and Asia. I have built the partner function from nothing twice, led a 20+ person team across Singapore, Mumbai and New Delhi, and turned a dormant relationship into a seven-figure global reseller agreement. Identity security is the part I would be learning. Fully remote from Valencia.",
    why: [
      {
        title: "Measured on partner revenue, not partner count",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and that channel produced 35% of regional pipeline. The 35% was how the function was run, reviewed and resourced, whilst I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota. I also ran regional execution of the global partner programmes: joint business plans, enablement, and the rules of engagement that got direct sales selling with partners instead of around them.",
      },
      {
        title: "Turned an existing partnership into scalable revenue",
        body: "An Australian IoT company had a relationship with Roche Diagnostics and very little coming out of it. I expanded it into an exclusive global reseller agreement, seven figures on a three-year minimum. It then stalled inside Roche's Legal and Compliance review, which is where most of these die, so I kept their commercial sponsors visible to carry business pressure and held our side firm on exclusivity and the minimum. That channel produced multiple NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "SIs, VARs and resellers are the motion I came up through",
        body: "At Grass Valley I sold across 12+ Asian countries almost entirely through integrators and resellers. Opening Asia-Pacific for a US software vendor I signed the region's largest systems integrator and moved qualified pipeline 1200%. Before any of it I did solutions engineering inside a systems integrator, which is the partner's side of this desk. On the team half: 20+ people across Singapore, Mumbai and New Delhi, managing managers, under 10% turnover and 80% of AE promotions home-grown.",
      },
    ],
    differentiator:
      "A vendor rebuilding its go-to-market around partners needs the layer under the channel to work, and that is a systems problem. I build it. Deal registration, partner attribution, forecasting and contracting cadence, the CRM as one source of truth, and alongside that I ship production software: LLM applications on the Claude API, a remote MCP server, go-to-market automation and reporting dashboards, including the authentication and 2FA plumbing in my own builds. To be clear - I have not sold Identity/IAM or cyber security, and I would be learning the domain. I think the channel build is the harder half to hire for, and a business mid-transformation probably needs that more than another CV with IAM on it.",
    metrics: [
      { value: "35%", label: "of regional pipeline through partners at Brightcove, from 15+ ISV and agency partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, at 120%+ of quota every year" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics, live with NHS and OLVG" },
    ],
    coverLetter: "/letters/scout-global-channel.pdf",
    longWayRound: true,
  },
  {
    slug: "tealium-partnerships",
    company: "Tealium",
    role: "Partner Development Director, EMEA",
    headline: "You asked for a builder. That is the half I am good at.",
    sub: "18+ years of technology partnerships across EMEA and Asia, and I ship the AI tooling myself rather than requesting it. I have built the partner function from nothing twice and turned a dormant relationship into a seven-figure global reseller agreement. Cloud marketplace listings are the part I would be learning. Fully remote from Valencia, on CET.",
    why: [
      {
        title: "Built partner motions where no playbook existed",
        body: "An Australian IoT company had a relationship with Roche Diagnostics and very little coming out of it, plus no European channel at all. I expanded it into an exclusive global reseller agreement, seven figures on a three-year minimum. It then stalled inside Roche's Legal and Compliance review, which is where most of these die, so I kept their commercial sponsors visible to carry business pressure and held our side firm on exclusivity and the minimum commitment. That channel produced multiple NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "New routes to market, from a thesis to signed partners",
        body: "I opened Asia-Pacific for Encoding.com off a market-entry thesis I wrote myself. No presence, no partners, no playbook. I designed and ran an executive roadshow across Singapore, India, Malaysia and Thailand, moved qualified pipeline 1200%, and signed the region's largest systems integrator. At Brightcove I recruited 15+ ISV and technology partners and that channel produced 35% of regional pipeline, whilst I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota.",
      },
      {
        title: "Credible with partner engineering, not just partner sales",
        body: "I came up Senior Solutions Engineer to Technical Director to VP off an engineering degree, so the technical conversation is one I can hold without a solutions engineer sat next to me. That matters when the partnership is carried by an integration rather than a logo. At Livepeer I signed Tier-1 technology partnerships including Aptos at $500K and built the commercial operating system underneath: forecasting, contracting cadence and the CRM as one source of truth.",
      },
    ],
    differentiator:
      "Your spec asks for someone using AI-enabled workflows to prioritise partner investment and make faster decisions. I do not just use that tooling, I build it: LLM applications on the Claude API, a production remote MCP server, go-to-market automation, lead scoring and enrichment, and partner reporting dashboards, all shipped by me instead of queued with engineering. I think that combination is rarer than the partnerships CV on its own. To be clear on the gap - I have not built hyperscaler marketplace listings or run a formal AWS/GCP co-sell programme, and I would be learning that mechanic. The ecosystem thinking, the technical credibility and the from-nothing build I already have.",
    metrics: [
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics, live with NHS and OLVG" },
      { value: "35%", label: "of regional pipeline through partners at Brightcove, from 15+ ISV and technology partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, at 120%+ of quota every year" },
    ],
    coverLetter: "/letters/tealium-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "matillion-partnerships",
    company: "Matillion",
    role: "Senior Director, Partnerships (EMEA)",
    headline: "Partner-sourced revenue, not partner count.",
    sub: "18+ years of technology and integrator partnerships across EMEA and Asia. I have built the partner function from nothing twice, led a 20+ person team across Singapore, Mumbai and New Delhi, and turned a dormant Roche Diagnostics relationship into a seven-figure exclusive global reseller agreement. Data and analytics is the part I would be learning. Fully remote from Valencia, on CET.",
    why: [
      {
        title: "Measured on what partners actually produced",
        body: "At Brightcove I recruited 15+ ISV and technology partners across Asia and that channel produced 35% of regional pipeline. The 35% was how the function was run, reviewed and resourced, not a statistic reported after the fact. Over the same years I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota. I also ran regional execution of the global partner programmes: joint business plans, enablement, and the rules of engagement that got direct sales selling with partners instead of around them.",
      },
      {
        title: "Integrators are the motion I came up through",
        body: "At Grass Valley I sold across 12+ Asian countries almost entirely via integrators and resellers. Opening Asia-Pacific for Encoding.com off a market-entry thesis I wrote myself, I signed the region's largest systems integrator and moved qualified pipeline 1200%. Before any of it I did solutions engineering inside a systems integrator, which is the partner's side of this desk. Boutique and global SIs are not a new vocabulary for me.",
      },
      {
        title: "Negotiated at executive level, then unblocked it",
        body: "An Australian IoT company had a dormant relationship with Roche Diagnostics. I expanded it into an exclusive global reseller agreement, seven figures on a three-year minimum. It then stalled inside Roche's Legal and Compliance review, which is where most of these die, so I kept their commercial sponsors visible to carry business pressure whilst holding our side firm on exclusivity and the minimum commitment. That channel produced multiple NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
    ],
    differentiator:
      "Maia is agentic AI, and it gets delivered through system integrators whose engineers will want a real conversation about it. I do not brief that software, I build it: LLM applications on the Claude API, a production remote MCP server, go-to-market automation, lead scoring and partner reporting dashboards. I build the layer under a channel too, which is where most partner programmes quietly fail: deal registration, partner attribution, forecasting cadence, the CRM as one source of truth. To be clear on the gap - I have not run a hyperscaler marketplace listing or a formal AWS/Azure co-sell programme, and data and analytics is adjacent to my background rather than my domain. I think the from-nothing partner build and the technical credibility are the harder halves to hire for, and a new CEO and CRO rebuilding go-to-market probably need those more than another CV with ETL on it.",
    metrics: [
      { value: "35%", label: "of regional pipeline through partners at Brightcove, from 15+ ISV and technology partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, at 120%+ of quota every year" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics, live with NHS and OLVG" },
    ],
    coverLetter: "/letters/matillion-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "itential-channel",
    company: "Itential",
    role: "EMEA Senior Channel Account Manager",
    headline: "Build the UK channel. Also build the agents.",
    sub: "18+ years of partner-led go to market across the UK, Europe and Asia, selling infrastructure almost entirely through integrators and resellers. I have stood the partner function up from nothing twice. I also ship AI agents and MCP servers myself, so partner enablement on an agentic platform is something I can write rather than commission. Fully remote from Valencia on CET, UK citizen, in the UK on a regular cadence.",
    why: [
      {
        title: "Built from a standing start, twice",
        body: "Your posting asks for someone who can build channel programmes and process rather than operate inside an established one. At Watching That I built the partnerships function from nothing and signed Brightcove, a partner they had chased for three or four years. For an Australian IoT company with no European channel at all I turned a dormant Roche Diagnostics relationship into an exclusive global reseller agreement, seven figures on a three-year minimum, which produced multiple NHS sales and a ten-year contract with OLVG in the Netherlands. At Livepeer I built the operating layer underneath a channel, which is where most partner programmes quietly fail: deal registration, contracting cadence, forecasting and the CRM as one source of truth.",
      },
      {
        title: "Measured on partner-sourced pipeline, not partner count",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and that channel drove 35% of regional pipeline. The 35% was how the function was run, reviewed and resourced, not a number reported afterwards. Over the same years I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota, and ran regional execution of the global partner programmes: joint business plans, enablement, quarterly reviews, and the rules of engagement that got direct sales selling with partners instead of around them.",
      },
      {
        title: "Integrators and resellers, from both sides of the desk",
        body: "At Grass Valley I sold broadcast and playout infrastructure across 12+ Asian countries almost entirely through integrators and resellers. Opening Asia-Pacific for Encoding.com off a market-entry thesis I wrote myself, I signed the region's largest systems integrator and moved qualified pipeline 1200%. Before any of that I did solutions engineering inside a systems integrator, so I know how a partner scopes, prices and delivers someone else's technology, and what they want from a vendor before putting their own engineers on it.",
      },
    ],
    differentiator:
      "Itential sells governed, agentic action on production infrastructure, and your partners have to make enterprise buyers comfortable with deterministic execution and agentic reasoning in one engine. I do not brief that software, I build it: LLM applications on the Claude API, AI agents, and a production remote MCP server giving AI tools a shared business-context layer, with authentication and conflict detection underneath. The infrastructure half is not new either, between broadcast IT, playout systems, an IPTV build for Telkom Malaysia and on-call incident management for 24/7 live output, where a change either works or goes to air broken. To be clear on the gaps - I have not worked in network automation or NetOps, and I have not built a GSI or federal-SI practice, so the Nomios and Logicalis end of your partner grid I would get to faster than Leidos and CACI. I think the from-nothing channel build and the technical credibility to enable partners on agentic software are the harder halves to hire for.",
    metrics: [
      { value: "35%", label: "of regional pipeline through partners at Brightcove, from 15+ ISV and agency partners" },
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, at 120%+ of quota every year" },
      { value: "7-figure", label: "exclusive global reseller agreement via Roche Diagnostics, live with NHS and OLVG" },
    ],
    coverLetter: "/letters/itential-channel.pdf",
    longWayRound: true,
  },
  {
    slug: "toptal-vp-international",
    company: "Toptal",
    role: "Vice President, International",
    headline: "Run the number across four regions. Still be in the room on the biggest deal.",
    sub: "18+ years of enterprise sales leadership across Europe, the Middle East and Asia Pacific, in SaaS and in services. I grew Brightcove Asia from ~$4M to ~$11.5M ARR across 15+ countries at 120%+ of quota every year, and led the team that closed the company\u0027s largest deal globally. Fully remote from Valencia on CET, and used to running a region against a US head office.",
    why: [
      {
        title: "A player-coach, which is what the posting actually asks for",
        body: "Your JD says this person will not be here just to tell other people what to do. At Brightcove I ran Asia across 15+ countries and grew the region from ~$4M to ~$11.5M ARR, which made it the company\u0027s market leader in video SaaS. I also carried a number myself the whole time and hit 120%+ of quota every year, usually by hunting large deals above run-rate when the pipeline alone was not going to reach the target. Cove Club top performer in 2017, 2018 and 2019. I led the team that closed Brightcove\u0027s largest deal globally, $12M over three years, through consultative multi-stakeholder selling.",
      },
      {
        title: "Markets open when someone takes the obstacles down",
        body: "The hardest paragraph in your posting is the one about growth depending on solving the practical problems of doing business somewhere. That has been most of my work. I opened Vietnam, Taiwan, Thailand and the Philippines for $2M+ of new ARR, and formally opened the India office after a long legal and operating project. For an Australian vendor with no European channel I turned one Roche Diagnostics relationship into an exclusive global reseller agreement, seven figures on a three-year minimum, because what they actually needed was local paper and local relationships in markets they could not transact in directly. It produced multiple NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "Regional leaders who coach, not a reporting line",
        body: "I built and led a 20+ person org across Singapore, Mumbai and New Delhi, covering sales, solutions engineering, sales operations, channel and customer success. I managed managers, held annual turnover under 10% in a competitive market, and 80% of AE promotions were people we developed in-house. Hiring, performance management and the underperformance conversations were mine. I also ran the operating rhythm against a US head office: forecast, pipeline review, account planning, and the awkward call when a number moved.",
      },
    ],
    differentiator:
      "Toptal sells talent, delivered services and AI-based solutions together, and your JD wants enough fluency in all three to know when a client needs one and who to bring in. I have sold SaaS at scale and then spent seven years selling services rather than licences, and the AI half is not a briefing I received. I build it: LLM applications on the Claude API, AI agents, a production remote MCP server, go-to-market automation, lead scoring and enrichment. So when a seller tells me a client needs an AI-based solution, I can judge whether that is real. To be clear on the gaps - my two deep regions are Asia Pacific and Europe, so the Middle East is partial for me (an enterprise proof of concept with Honda\u0027s regional operation) and Africa would be new ground. I have an MEng rather than an MBA. I think the rare combination here is a VP who can run four regional forecasts and still be the one a client wants in the room, and that is harder to hire for than the regional coverage.",
    metrics: [
      { value: "~$4M \u2192 ~$11.5M", label: "ARR grown as VP Asia across 15+ countries, at 120%+ of quota every year" },
      { value: "$12M", label: "largest deal in the company globally, over three years, closed by the team I ran" },
      { value: "4 new markets", label: "opened in Asia for $2M+ new ARR, plus the India office established" },
    ],
    coverLetter: "/letters/toptal-vp-international.pdf",
    longWayRound: true,
  },
  {
    slug: "gridbeyond-portfolio",
    company: "GridBeyond",
    role: "Head of Portfolio - UK & Ireland",
    headline: "Grow the live portfolio from inside. Open the data-centre market from scratch.",
    sub: "18+ years running regional portfolios and building the partnerships that grow them. At Brightcove I took Asia from ~$4M to ~$11.5M ARR, mostly out of existing accounts, with average account value moving from $40K to $250K+ ACV. I am an electronic engineer who still ships production AI software, so the infrastructure conversation and the commercial one are the same conversation. Fully remote from Valencia, in the UK and Ireland on a regular cadence.",
    why: [
      {
        title: "Share of wallet is most of this job",
        body: "Your first two responsibility blocks are retention, renewals and structured cross-sell and upsell into a live portfolio. That is the motion I ran at Brightcove. I owned the Asia region across 15+ countries and grew it from ~$4M to ~$11.5M ARR, and the majority came from inside existing accounts rather than new logos. Average account value went from $40K to $250K+ ACV as customers took on more sites and more business units, which made Asia the company\u0027s market leader in video SaaS. I hit 120%+ of quota every year doing it, and led the team that closed the largest deal in the company globally at $12M over three years. The method was unglamorous: know every account\u0027s estate, review it on a fixed cadence, and put the strongest people on the highest-potential accounts.",
      },
      {
        title: "Partnerships are the other half of the seat",
        body: "You want technology providers, OEMs, utilities, infrastructure developers and channel partners, and you want the business case and the governance as well as the handshake. At Brightcove I recruited 15+ strategic ISV and agency partners and that channel ended up driving 35% of regional pipeline. For a small Australian IoT company with no European channel I signed Roche Diagnostics, an $80B regulated business, and turned it into an exclusive global reseller agreement, seven figures over a three-year minimum. The interesting part was the governance. It stalled inside Roche\u0027s legal and compliance review, so I kept their commercial sponsors visible to keep business pressure on the process, and held our founder firm on exclusivity and the minimum whilst conceding what was simply policy at that scale. It produced multiple NHS sales and a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "Opening a new sector is a pattern, not a first attempt",
        body: "The data-centre and AI-infrastructure remit is the part of this role with no playbook yet, which is the part I have done most often. I opened Vietnam, Taiwan, Thailand and the Philippines for $2M+ of new ARR, and formally opened the Brightcove India office after a long legal and operating project. For Encoding.com I wrote the Asia-Pacific market-entry thesis myself, then executed it: qualified pipeline up 1200%, the region\u0027s largest systems integrator signed as a partner, multiple six-figure ARR contracts closed. Each of those started the same way, with a written view of who buys, why, through whom, and what has to be true before the first deal.",
      },
    ],
    differentiator:
      "GridBeyond\u0027s product is AI-driven optimisation and your next market is AI infrastructure, which means the person opening it has to hold a technical conversation and a commercial one in the same meeting. I am an electronic engineer by training and I have spent 18 years in infrastructure go-to-market, from broadcast IT and playout systems to an IPTV build for Telkom Malaysia and on-call incident management for 24/7 live output, where a change either works or goes to air broken. The AI half is not a briefing I received either. I build it: LLM applications on the Claude API, AI agents, and a production remote MCP server giving AI tools a shared business-context layer, with authentication and conflict detection underneath. So I can sit with a data-centre buyer on grid connection, power availability and cost/resilience without a solutions engineer in the room, and then write the proposition and the partner business case afterwards. To be clear on the gaps - I have not worked inside energy markets or trading, and flexibility, BESS dispatch and energy management are domains I would be learning rather than teaching. I have sold to enterprises and broadcasters, not to utilities or hyperscale operators. I think the portfolio-expansion arithmetic and the technical credibility to open an energy-intensive sector are the harder halves to hire for, and the energy-market knowledge is the half that a strong team and a few months will close.",
    metrics: [
      { value: "$40K \u2192 $250K+", label: "average account value grown at Brightcove Asia through structured cross-sell and upsell" },
      { value: "~$4M \u2192 ~$11.5M", label: "ARR grown as VP Asia across 15+ countries, at 120%+ of quota every year" },
      { value: "35%", label: "of regional pipeline through partners, from 15+ ISV and agency partners recruited" },
    ],
    coverLetter: "/letters/gridbeyond-portfolio.pdf",
    longWayRound: true,
  },
  {
    slug: "goodwall-partnerships",
    company: "Goodwall",
    role: "Strategic Partnerships Director",
    headline: "The small company at the big organisation's table. For eighteen years.",
    sub: "Your posting asks for several 6-7 figure partnerships, most of the pipeline self-built, bespoke rather than off a playbook. I turned one Roche Diagnostics relationship into an exclusive global reseller agreement for a vendor Roche had never heard of, and built the partnerships function from zero at two other companies. I also build with the models behind your AI fluency programmes. Fully remote from Valencia on CET, applying for Global remote.",
    why: [
      {
        title: "Giant counterparty, small company, no playbook",
        body: "For an Australian IoT vendor with no European presence I turned one Roche Diagnostics relationship into an exclusive global reseller agreement, seven figures on a three-year minimum. I sourced it by outreach to Roche, Siemens and Beckman Coulter, then built the commercial case from nothing. When it stalled inside Legal and Compliance at an $80B business I worked both organisations at once: kept Roche's commercial sponsors visible so the process carried business pressure rather than sitting in a queue, and pushed our own founder to concede on policy whilst holding firm on exclusivity and the minimum commitment. That channel produced multiple NHS sales and a ten-year contract with OLVG in Amsterdam.",
      },
      {
        title: "I originate the pipeline rather than work a queue",
        body: "I opened Asia Pacific for Encoding.com off a market-entry thesis I wrote myself, with no presence and no referrals to lean on. Qualified pipeline moved 1200%, the region's largest systems integrator signed, and multiple 6-figure ARR contracts closed. At Watching That I built the partnerships function from nothing and signed Brightcove, a partner they had chased for three or four years. At Brightcove itself I recruited 15+ ISV and agency partners and that channel drove 35% of regional pipeline, whilst I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota every year.",
      },
      {
        title: "Programmes get scoped against the partner's goals, not ours",
        body: "Your six-stage model starts by defining success against the partner's own priorities and KPIs, which is the step most vendors skip. I came up through solutions engineering to Technical Director before VP, so I can sit with the implementer working out what a programme actually delivers and then sit with the sponsor on what it is worth. The Roche agreement worked because the commercial shape was designed around what Roche's diagnostics business units needed, and the same instinct is why I led the team that closed Brightcove's largest deal globally, $12M over three years.",
      },
    ],
    differentiator:
      "Goodwall's flagship partnerships are AI fluency programmes with Microsoft, HP, GitHub and Cognizant. I do not brief that technology, I build with it: applications on the Claude / Anthropic API, AI agents, a production remote MCP server giving AI tools a shared business-context layer, plus go-to-market automation and lead scoring. So in a partner's room I can talk about what a course should teach a sixteen-year-old and not only about the commercials, which is a rare pairing on a partnerships CV. To be clear on the gap - I have sold to IT, product and clinical budgets, never to a CSR or foundation budget, so the buying centre is new to me even though the deal shape is not. The youth development half is genuine but unpaid: I founded lacrosse clubs on two continents, ran one as President for three years and grew it to 80 members, and 80% of AE promotions on my Brightcove team were people we developed in-house.",
    metrics: [
      { value: "7-figure", label: "exclusive global reseller agreement with Roche Diagnostics, 3-year minimum, live with NHS and OLVG" },
      { value: "1200%", label: "qualified pipeline growth opening Asia Pacific from a thesis I wrote myself" },
      { value: "~$4M \u2192 ~$11.5M", label: "ARR grown as VP Asia across 15+ countries, at 120%+ of quota every year" },
    ],
    coverLetter: "/letters/goodwall-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "flexcompute-channel",
    company: "Flexcompute",
    role: "Director of Channel and Distribution Sales, Europe",
    headline: "A European distributor channel, built from nothing. Twice.",
    sub: "18+ years selling technically deep infrastructure to engineering buyers through distributors, resellers and integrators across Europe and Asia. A distributor already owns the domain. The work is making their engineers confident enough to put their own name on the product.",
    why: [
      {
        title: "A European channel built from zero",
        body: "An Australian IoT vendor had a dormant Roche Diagnostics ($80B) relationship and nothing else in Europe. I turned it into an exclusive global reseller agreement, seven figures on a three-year minimum. It stalled inside Roche's Legal and Compliance review, so I kept their commercial sponsors visible and held our side firm on exclusivity. That channel produced NHS sales plus a ten-year contract with OLVG in the Netherlands.",
      },
      {
        title: "Partner-sourced pipeline, and the number it was judged on",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia and ran regional execution of the global partner programmes. The channel drove 35% of regional pipeline, which is how the function was resourced. I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota.",
      },
      {
        title: "I have sat on the partner's side of the desk",
        body: "At Grass Valley I sold playout infrastructure across 12+ Asian countries almost entirely through distributors and integrators. Before that I did solutions engineering inside a systems integrator, so I know what a partner needs from a vendor before committing their own people to it.",
      },
    ],
    differentiator:
      "I am an engineer by training. MEng Electronic Engineering, then a decade in broadcast infrastructure, and I still build the current technology myself: LLM applications on the Claude API, AI agents and a production MCP server. A 50-500x speed-up changes how often an engineer can afford to ask a question, and a channel built on that needs someone who can hold the technical argument without a sales engineer in the room. FlexAgent is not an abstraction to me.",
    metrics: [
      { value: "7-figure", label: "exclusive global Roche reseller agreement" },
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "~$4M \u2192 ~$11.5M", label: "ARR grown at Brightcove Asia" },
    ],
    approach: [
      {
        title: "Qualify the existing channel before adding to it",
        body: "Most European distributor networks carry partners who signed once and never sold. I would start by ranking who actually transacts, who has the engineering bench to support a solver, and who is simply holding territory. That decides whether this is a recruitment problem or an enablement one.",
      },
      {
        title: "Enablement that a partner's engineer can defend",
        body: "A distributor sells what their own engineers believe. I would build the competitive argument against the incumbent solvers into something their pre-sales team can run themselves, with the demo doing most of the work. That is the part I came up doing.",
      },
      {
        title: "KPIs the partner agrees to before signing",
        body: "Define the performance metrics, the deal registration rules and the minimum commitment at contract stage rather than at the first review. I held exclusivity and a three-year minimum through Roche's legal process, so I know which terms are worth the argument.",
      },
    ],
    longWayRound: true,
    coverLetter: "/letters/flexcompute-channel.pdf",
  },
  {
    slug: "elevenlabs-model-partnerships",
    company: "ElevenLabs",
    role: "Model Partnerships - ElevenCreative",
    headline: "Your model partners are video companies. I have spent eighteen years in video.",
    sub: "Eighteen years building technology partner ecosystems, most of it on the infrastructure side of video: Brightcove, Encoding.com, Livepeer, Mux, Visionular. I also build with the current models myself. ElevenCreative's model partnerships are the rare seat where both halves are the actual job.",
    why: [
      {
        title: "A partnership function built from nothing",
        body: "Watching That was a London streaming-data company with no partnerships function. I wrote the target list, the pitch and the commercial shape, then signed Brightcove, a partner they had chased for three or four years. Three more followed across Europe, the US and APAC. That is the same shape as this seat, pointed the other way: they were the small company going after the platform.",
      },
      {
        title: "The commercial half, held through a giant's legal review",
        body: "I turned a dormant Roche Diagnostics ($80B) relationship into an exclusive global reseller agreement, seven figures on a three-year minimum. It stalled inside their Legal and Compliance review, which is where these quietly die. I conceded everything that was only policy at that scale and held firm on exclusivity and the minimum commitment. That channel produced NHS sales and a ten-year contract with OLVG in Amsterdam.",
      },
      {
        title: "Partner-sourced pipeline, and the number it was judged on",
        body: "At Brightcove I recruited 15+ ISV and technology partners across Asia and ran regional execution of the global partner programmes. The channel drove 35% of regional pipeline, which is how the function was resourced. I grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota every year.",
      },
    ],
    differentiator:
      "I can read the generative video landscape without a briefing. Brightcove, Encoding.com and Telestream, Livepeer, Mux, Visionular: encoding, transcoding, streaming and the economics of selling video by the minute. So a model provider's engineering lead and their commercial lead are both conversations I can hold on my own. On the pricing question, Encoding.com sold per minute and Livepeer sold usage-based compute, so consumption/credit economics are old ground. I also build with these models instead of only buying them: LLM applications on the Claude API, AI agents, a production MCP server. One more practical thing - you ask for flexibility toward partners in Asia, and I spent eight years based in Singapore doing deals across 15+ countries there, so those hours are a habit by now.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR grown as VP Asia, at 120%+ of quota every year" },
      { value: "35%", label: "of regional pipeline sourced by the 15+ partners I recruited" },
      { value: "7-figure", label: "exclusive global Roche Diagnostics reseller agreement, 3-year minimum" },
    ],
    approach: [
      {
        title: "Rank the model landscape before signing any of it",
        body: "Video model quality moves monthly and the providers creators actually ask for are not always the ones with the loudest launch. I would start with a ranked view of who matters for your users, which providers have the serving capacity to take your volume, and which are a one-release wonder. That decides where the commercial effort goes rather than who emailed first.",
      },
      {
        title: "Price the partnership against the credit economics",
        body: "A model partnership that looks good on announcement day can be unprofitable per generation. I would work the commercial terms with Finance from the cost per call upward, so the credit pricing your users see and the rate card you pay the provider are set in the same conversation. I have done the margin side of usage-based products at Encoding.com and Livepeer.",
      },
      {
        title: "The joint launch is the deal, not the paperwork",
        body: "Providers sign with the platform that makes them look good to their own market. I would build the co-marketing offer into the agreement at the start: launch slot, campaign, named placement in the product. At Brightcove the partner programmes that worked were the ones where the partner got something they could not buy elsewhere.",
      },
    ],
    longWayRound: true,
    coverLetter: "/letters/elevenlabs-model-partnerships.pdf",
  },
  {
    slug: "canonical-alliances-channels",
    company: "Canonical",
    role: "Alliances & Channels Leader",
    headline: "An alliances leader who owns the forecast the channel produces.",
    sub: "18+ years building partner channels from nothing and carrying the revenue through them, across EMEA and APAC. An engineer by training who still ships software, so partner engineering conversations do not need a translator.",
    why: [
      {
        title: "A channel that carried the region",
        body: "At Brightcove I recruited 15+ ISV and agency partners into a regional ecosystem that did not exist when I arrived. That channel grew to source 35% of regional pipeline whilst I led Asia from ~$4M to ~$11.5M ARR, at 120%+ of quota every year. I ran regional execution of the global partner programmes too: enablement, co-selling, joint go-to-market plans and commercial terms adapted to each market.",
      },
      {
        title: "The operating system behind the partnerships",
        body: "Your posting asks for operating cadence, pipeline governance and data-driven accountability. At Livepeer the partnerships existed and the machinery behind them did not, so I stood up the forecasting, the deal and contracting cadence, the partner training and the CRM discipline. Pipeline governance is what makes a partner forecast something the business can commit to.",
      },
      {
        title: "A route to market built from nothing",
        body: "For BinaryTech, a medical IoT company of only 15 people, I sourced Roche Diagnostics cold and built the business case from nothing. It became an exclusive global reseller agreement with an $80B business. It stalled inside Legal and Compliance, and it ended up being signed because I kept Roche's commercial sponsors visible whilst holding firm on exclusivity and the minimum commitment. That channel produced multiple NHS sales and a ten-year contract with OLVG, a large Amsterdam hospital group.",
      },
    ],
    differentiator:
      "Open source is why this one interests me. I led global Go to Market for Livepeer, an open video infrastructure network, and that is where I learned how an open project earns money: the software is free, whilst the assurance and integration work is what companies pay for. That is recognisably the Ubuntu Pro conversation. On the engineer-to-CxO line, I trained as an engineer (MEng), designed the all-IP broadcast system for Nine Network's Beijing 2008 Olympics on my own, and I still build. This site runs on Vercel, with a Cloudflare Worker and a production MCP server behind it.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR led at Brightcove Asia" },
      { value: "35%", label: "of regional pipeline via partners" },
      { value: "120%+", label: "of quota, every year" },
    ],
    coverLetter: "/letters/canonical-alliances-channels.pdf",
    longWayRound: true,
  },
  {
    slug: "oyster-ai-gtm",
    company: "Oyster",
    role: "Senior AI Solutions Engineer, GTM",
    headline: "I ran the five functions this role rebuilds. Now I build the systems.",
    sub: "18+ years across sales, partnerships, solutions engineering, customer success and revenue operations in B2B SaaS. Since 2024, production AI: a remote MCP server, agents against real enterprise data, orchestration written rather than configured.",
    why: [
      {
        title: "I have been the person the workflow was slow for",
        body: "Your posting asks for a strong understanding of B2B GTM operations across Sales, Marketing, Customer Success, Partnerships and Revenue Operations. I owned four of those for a region. At Brightcove I ran Asia across sales, partnerships, solutions engineering and customer success in 15+ countries, grew it from ~$4M to ~$11.5M ARR at 120%+ of quota, and led a 20+ person team over Singapore, Mumbai and Delhi. When a GTM leader tells me what is costing them a day a week, I usually recognise it.",
      },
      {
        title: "Operating models, not isolated tasks",
        body: "The distinction your posting draws is the one that matters, and Livepeer is where I did it. They had early traction and no repeatable commercial motion. I led global go to market and left an operating system behind: forecasting, a deal and contracting cadence, documentation, team training, with the CRM as the single frame of reference. That work signed Tier-1 partnerships including Aptos at $500K. The redesign was the deliverable. The automation came after.",
      },
      {
        title: "The build half is current, and it is in production",
        body: "I authored a remote MCP server exposing a GitHub-backed shared context layer to both Claude chat and Claude Code: eight tools, Bearer auth, SHA-checked atomic writes with conflict detection. I built AI agents that fan out across Companies House, the FCA and news sources through Playwright to produce vendor due-diligence reports. And an AI go-to-market platform on the Claude API with Stripe billing, 2FA and an open-source CRM integration. MCP is in your bonus list. I have written one, not only used one.",
      },
    ],
    differentiator:
      "Most people answering this advert are engineers who have picked up commercial context. I came the other way, which is rarer and I think more useful for a seat whose job is to change how five revenue functions work. I can sit in a CRO's staff meeting, in an engineering review, and in the editor. On the honest limit: my hands-on AI work runs to about two years. The automation, systems-integration and revenue-operations half behind it runs eighteen, and I would rather you probed that than took my word for it. I also write the orchestration in code instead of configuring it in a no-code tool, which I would argue is the more useful end of comparable orchestration technologies.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR led at Brightcove Asia" },
      { value: "1200%", label: "pipeline growth, APAC from a written thesis" },
      { value: "8 tools", label: "in a production remote MCP server" },
    ],
    coverLetter: "/letters/oyster-ai-gtm.pdf",
    longWayRound: true,
  },
  {
    slug: "napster-partnerships",
    company: "Napster",
    role: "Partner Account Manager, Europe",
    headline: "Signing a partner is the start. I have spent most of my career on what comes after.",
    sub: "18+ years onboarding, enabling and growing ISV, reseller, SI and agency partners across EMEA and APAC, and I build AI agents and MCP servers on the Claude API. Fully remote from Valencia, on CET.",
    why: [
      {
        title: "Signed, then grown for years",
        body: "For BinaryTech, a 15-person medical IoT company with no European presence, I sourced Roche Diagnostics cold and negotiated an exclusive global reseller agreement with an $80B business. Most of the work came after the signature. That channel went on to produce multiple NHS sales and a ten-year contract with OLVG, a very large hospital group in Amsterdam.",
      },
      {
        title: "Onboarding and enablement at programme scale",
        body: "At Brightcove I recruited 15+ ISV and agency partners across Asia Pacific and ran regional execution of the global partner programme: onboarding, enablement, joint business plans and partner reviews. The channel reached 35% of regional pipeline whilst I led the region from ~$4M to ~$11.5M ARR.",
      },
      {
        title: "Structure and follow-through",
        body: "At Livepeer I built the commercial operating system (forecasting, contracting cadence, CRM, team training) so every commitment had an owner and pipeline reviews started from the same numbers. Before that I was a solutions engineer, so supporting a partner-led pursuit alongside Sales and SE is familiar ground.",
      },
    ],
    differentiator:
      "Napster sells AI agents through partners. I build AI agents myself (agents, a production MCP server and my own GTM automation on the Claude API), so I can enable a partner on an agent product as someone who has built one. The gap, said plainly: I have not run a Microsoft co-sell motion. The Microsoft ecosystem is new to me, however activating and growing partners across EMEA/APAC is not.",
    metrics: [
      { value: "10-year", label: "OLVG contract grown out of the Roche channel" },
      { value: "35%", label: "of regional pipeline via partners at Brightcove" },
      { value: "~$4M → ~$11.5M", label: "ARR, Brightcove Asia, as VP" },
    ],
    coverLetter: "/letters/napster-partnerships.pdf",
    longWayRound: true,
  },
  {
    slug: "fastned-partnerships",
    company: "Fastned",
    role: "Head of Partnerships",
    headline: "80% of Fastned's revenue comes through partners. Building and growing that kind of channel is what I do.",
    sub: "18+ years of partner channels built from nothing and then grown, plus the cadences, process and CRM underneath. Based in Valencia, a direct flight from Schiphol, and happy to be in Amsterdam on a regular cadence.",
    why: [
      {
        title: "Long, tailored deals with much bigger partners",
        body: "For BinaryTech, a 15-person medical IoT company, I sourced Roche Diagnostics cold and closed an exclusive global reseller agreement with an $80B business, seven figures on a three-year minimum. It stalled inside their Legal and Compliance review, and I kept the commercial sponsors visible whilst holding firm on exclusivity and the minimum commitment. That channel went on to produce NHS sales and a ten-year contract with OLVG in Amsterdam.",
      },
      {
        title: "A hands-on leader who stays in the deals",
        body: "At Brightcove I led Asia from ~$4M to ~$11.5M ARR at 120%+ of quota, with a 20+ person team across Singapore, Mumbai and New Delhi. Partners drove 35% of regional pipeline, and I led the team that closed the company's $12M largest global deal.",
      },
      {
        title: "The way of working, built and run",
        body: "At Livepeer I put the commercial operating system in place: forecasting, contracting cadence, documentation, the CRM as the single source of truth and team training. Weekly cadences and progress metrics alongside revenue are where I start with any team.",
      },
    ],
    differentiator:
      "I am an engineer by training (MEng) who moved into partnerships, and I still build my own go-to-market tooling with AI agents. So the operational half of this role, partner data, invoicing visibility and how Fastned shows up in navigation systems, is a conversation I can have with Product as well as with the partner. The gap, said plainly: e-mobility is new to me, however long-cycle partnerships with organisations far bigger than my own are not.",
    metrics: [
      { value: "$80B", label: "Roche, signed for a 15-person company" },
      { value: "35%", label: "of regional pipeline via partners at Brightcove" },
      { value: "~$4M → ~$11.5M", label: "ARR, Brightcove Asia, as VP" },
    ],
    coverLetter: "/letters/fastned-partnerships.pdf",
  },
  {
    slug: "fli-ai-industry",
    company: "Future of Life Institute",
    role: "AI Industry Associate/Lead",
    headline: "I build AI tools for real businesses. The ones that earn their place are the controllable kind.",
    sub: "18+ years inside technology companies and start-ups, an engineer by training, and I build AI agents and a production MCP server on the Claude API myself. Fully remote from Valencia, on CET, and happy to be in Brussels when it matters.",
    why: [
      {
        title: "Human-directed AI, built and shipped",
        body: "My production MCP server gives a model eight scoped tools, checks every write against the last known version and logs every session, so the person using it can see everything it has done. Alongside it I run a research agent that works from public sources and an AI go-to-market platform on the Claude API. Most of the AI value I saw across 20+ founders at Ziplake looked like this: one job, done reliably, for someone who stays in charge.",
      },
      {
        title: "Reliability as a hard requirement",
        body: "I started in live broadcast. Sole design and delivery of Nine Network's digital presence for the Beijing 2008 Olympics, the broadcaster's first all-IP Games, plus on-call cover for 24/7 live output where 100% is the minimum. Later I sold into Roche Diagnostics and the NHS, regulated buyers who need reliability proven before anything goes live.",
      },
      {
        title: "Coalitions between very unequal organisations",
        body: "For BinaryTech, a 15-person startup, I closed an exclusive global reseller agreement with Roche, an $80B business, after it stalled inside their Legal and Compliance review. I kept Roche's commercial sponsors visible, and moved our own founder to concede on policy whilst holding firm on exclusivity and the minimum commitment. That channel went on to produce NHS sales and a ten-year contract with OLVG in Amsterdam.",
      },
    ],
    differentiator:
      "Most voices arguing for controllable AI come from policy or research. I come from industry, and I build these tools myself, so I can say what a human-directed AI tool looks like when a business actually ships and pays for it. The gap, said plainly: I have not worked in policy. The audience is new to me, however landing a technical argument with senior people who are not engineers, across 15+ countries, is not.",
    metrics: [
      { value: "8", label: "scoped tools in my production MCP server, every write checked and logged" },
      { value: "$80B", label: "Roche, signed for a 15-person startup" },
      { value: "~$4M → ~$11.5M", label: "ARR, Brightcove Asia, as VP" },
    ],
    coverLetter: "/letters/fli-ai-industry.pdf",
    longWayRound: true,
  },
  {
    slug: "amber-gtm",
    company: "Amber",
    role: "Director, Go-To-Market (B2B SaaS)",
    headline: "I have opened a market from nothing three times, and run the first deals myself.",
    sub: "18+ years selling enterprise software, most of it owning a number. Asia-Pacific for Encoding.com, the UK for an edtech, Europe for a 15-person medical IoT company. Fully remote from Valencia, on UK time +1h, and happy to travel for the deals and the events calendar.",
    why: [
      {
        title: "Into universities and institutional buyers",
        body: "For Campus Plus, an Australian edtech, I led UK market entry. I worked the sector conferences, ran a 20-part webinar series as the acquisition channel and signed a UK university. Through the Roche channel I sold into the NHS and won a ten-year contract with OLVG, a large hospital group in Amsterdam.",
      },
      {
        title: "Long cycles with committee buyers",
        body: "For BinaryTech, a 15-person startup, I sourced Roche Diagnostics cold and closed an exclusive global reseller agreement, seven figures on a three-year minimum. It stalled in Legal and Compliance at an $80B business. I kept Roche's commercial sponsors visible and held firm on exclusivity and the minimum commitment, and it ended up being signed.",
      },
      {
        title: "The team you are about to hire",
        body: "At Brightcove I built and led 20+ people across sales, solutions engineering and customer success, plus channel and sales ops, and grew Asia from ~$4M to ~$11.5M ARR at 120%+ of quota. 15+ ISV/agency partners drove 35% of regional pipeline, which is the integration-partner half of your brief.",
      },
    ],
    differentiator:
      "I formally opened Brightcove's India office and led teams in Mumbai and New Delhi, so working between a Pune HQ and UK/EU buyers is familiar. I am also an engineer by training and build my own go-to-market tooling with AI agents, pricing and CRM sync included. The gap, said plainly: accommodation and estates teams are a new buyer to me, however institutional procurement and building the playbook from the first deal are not.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR, Brightcove Asia, as VP" },
      { value: "$80B", label: "Roche, signed for a 15-person startup" },
      { value: "20+", label: "people across sales, SE and CS, Singapore/Mumbai/New Delhi" },
    ],
    coverLetter: "/letters/amber-gtm.pdf",
    longWayRound: true,
  },
  {
    slug: "vertical-saas-cco",
    company: "a vertical SaaS company (via Fractional Jobs)",
    role: "Fractional Chief Commercial Officer",
    headline: "I join small commercial teams and help them close more of what they already have.",
    sub: "Seven years as a fractional commercial lead inside small B2B software companies, after five years at Brightcove in Asia. Based in Valencia, a UK citizen, and happy to travel for trade shows and customer visits in Europe.",
    why: [
      {
        title: "Sales process, built from scratch",
        body: "At Livepeer, a video infrastructure company with early traction and no repeatable sales motion, I led sales and GTM. I built the commercial operating system myself, covering forecasting, deal/contracting cadence, documentation and team training, with the CRM as the frame of reference.",
      },
      {
        title: "Coaching a small team as it grows",
        body: "Brightcove's Asia office was 4 people and under $300K ARR when I joined. As VP I led a team of 20+ and we grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota. 80% of our AE promotions were home-grown and turnover stayed under 10% a year.",
      },
      {
        title: "Buyers who are slow to change",
        body: "For BinaryTech, an IoT company of only 15 people, I opened Europe across hospital labs and brewers. That led to a reseller agreement with Roche Diagnostics, NHS sales, a ten-year contract with OLVG in Amsterdam, and Asahi and Heineken UK on the beverage side.",
      },
    ],
    differentiator:
      "I am an engineer by training and I build things myself. A recent example is a quoting tool for a UK glass supplier whose owner was working out every estimate by hand. It saved the owner about 10 hours a week, quotes going out tripled and revenue doubled within two months. On deal size, the volume deals at Brightcove ran at $10-25K a year, which is your range. The gap, said plainly: I have not sold vertical SaaS with a payments component. Payments revenue is new to me, however running the pipeline, coaching the person carrying it and leading the late-stage calls are not.",
    metrics: [
      { value: "4 → 20+", label: "people, Brightcove Asia, joined at under $300K ARR" },
      { value: "80%", label: "of AE promotions home-grown, under 10% turnover" },
      { value: "~$4M → ~$11.5M", label: "ARR, Brightcove Asia, as VP" },
    ],
    coverLetter: "/letters/vertical-saas-cco.pdf",
    longWayRound: true,
  },
  {
    slug: "floatist-commercial",
    company: "Floatist",
    role: "Head of Commercial",
    headline: "I have led sales in small software companies for seven years, and lived on a sailboat for four and a half of them.",
    sub: "Before that I was VP Asia at Brightcove, with an ARR target and a team of 20+. Engineer by training. Based in Valencia and happy to travel for trade shows and customer visits.",
    why: [
      {
        title: "An ARR target, and still closing",
        body: "Brightcove's Asia office was 4 people and under $300K ARR when I joined. As VP I led a team of 20+ and we grew the region from ~$4M to ~$11.5M ARR at 120%+ of quota. I hunted the larger deals myself, and the volume deals ran at $10-25K a year.",
      },
      {
        title: "A sales process the team can repeat",
        body: "At Livepeer, a video infrastructure company with no repeatable sales motion, I led sales and GTM and built the process from scratch. That covered forecasting, deal/contracting cadence and team training, with the CRM as the frame of reference. At Brightcove 80% of our AE promotions were home-grown and turnover stayed under 10% a year.",
      },
      {
        title: "Trade shows and outbound, without a big team",
        body: "For BinaryTech, an IoT company of only 15 people, I opened Europe by working the trade shows and making the outbound approaches myself. That led to a reseller agreement with Roche Diagnostics, NHS sales and a ten-year contract with OLVG, a very large hospital group in Amsterdam.",
      },
    ],
    differentiator:
      "From 2019 we lived on a 40-foot sailboat for four and a half years and sailed about 6,000 nautical miles through nine countries, Croatia, Greece and Turkey included. I ran the business from the boat the whole way. I think that is where a lot of your customers work. The gap, said plainly: I have not sold to charter operators, and most of my buyers have been larger than an owner-run fleet. Yachting is new to me as a seller, however the boats, the marinas and the deal sizes are not.",
    metrics: [
      { value: "~$4M → ~$11.5M", label: "ARR, Brightcove Asia, as VP" },
      { value: "$40K → $250K+", label: "average account value, grown with customer success" },
      { value: "6,000 nm", label: "sailed across 9 countries, working throughout" },
    ],
    coverLetter: "/letters/floatist-commercial.pdf",
    longWayRound: true,
  },
  {
    slug: "wck-product-builder",
    company: "World Central Kitchen",
    role: "Product Builder, Response Technology",
    headline: "I build tools for people working in the field, and I have worked there myself.",
    sub: "I'm an engineer at heart, and I build software with coding agents every day. I have worked on the customer side, the systems integrator side and the vendor side, across 15+ countries. Throughout, the job has been translating what the user needs into technology and being their biggest advocate internally.",
    why: [
      {
        title: "A working field tool in three hours",
        body: "For WCK's practical exercise I built a phone tool for a Distribution Lead in a hurricane response. Changes were arriving by WhatsApp and SMS in English and Spanish, and a missed closure message had cost 120 meals. The tool turns each message into a change the Lead approves, so there is one current plan, and HQ sees planned against delivered. It works in English and Spanish and is built with offline capabilities. Three hours, 33 commits, 57 tests and a decision log.",
      },
      {
        title: "An AI agent working alongside the team",
        body: "Recently I completed an engagement where I built a trip-building platform as a proof of concept. A traveller builds a journey on the site, and the trip is published to a feed that an AI agent picks up over a REST API or MCP. The agent checks availability and prices and reports back to the team item by item. It has a back office, so the team can see and answer anything the agent could not.",
      },
      {
        title: "How I work with coding agents",
        body: "I write the brief before any code and log each decision with its reason. I write the expected results before the build, then use a second model and a fresh session to review what the agent wrote. In the practical I logged seven agent mistakes and how each one was caught. I also build the small systems around the work, like a remote MCP server that lets an AI assistant read and write a shared wiki.",
      },
    ],
    deployments: [
      {
        place: "Cameroon",
        meta: "Satellite newsgathering",
        detail: "There was no mobile signal at the site, but the BGAN got through. We were the only Australian network able to cover the story, because of the kit. The newsroom trusted it enough to run it live on the 6pm news, and then started promoting the technology on air.",
      },
      {
        place: "Australia",
        meta: "Outside broadcasts, twice a week",
        detail: "Twice a week I was out at sports matches running the truck. Every one of them needed testing and support beforehand, and the equipment had to stay up once we were live. That is where I learnt operational resilience, in conditions that tested it properly.",
      },
      {
        place: "Papua New Guinea",
        meta: "Analogue to digital transition",
        detail: "I spent a few weeks in Port Moresby delivering training, handover and support as a national broadcaster moved to digital. Security was a real concern and we had escorts to and from the station. The people there were welcoming and I learnt a lot about working with a team I had only just met.",
      },
      {
        place: "Myanmar",
        meta: "South-East Asia Games, 2013",
        detail: "Weeks on site in the country's new capital delivering the Games broadcast. The infrastructure was difficult for a lot of reasons at once, and most of the job was working around it.",
      },
      {
        place: "Malaysia",
        meta: "National IPTV build",
        detail: "A large project and weeks on site building an IPTV system for a national telco. Systems integration delivered in country, to a handover date that did not move.",
      },
      {
        place: "Beijing",
        meta: "Olympic Games, 2008",
        detail: "I designed and delivered a national broadcaster's entire digital presence for the Games on my own. Eight weeks on the ground with a crew of 24, and the first time they had filed live and on demand over fibre.",
      },
      {
        place: "Gallipoli, Bali and wildfire zones",
        meta: "Field deployments",
        detail: "The same kits went wherever the story was, including remote locations, fire grounds and commemorations on the other side of the world. That was the point of building them to be picked up and carried.",
      },
    ],
    approach: [
      {
        title: "Start with the person using it",
        body: "Field tools are used by tired people on small screens with poor connections. I would spend the first weeks with the responders who do the job today, and build against a real incident, the way the practical was built against the missed closure on Day 3.",
      },
      {
        title: "Small bets inside the shared platform",
        body: "Prototype in days on masked data, pilot with real users and a live fallback, then production. I would build inside the team's harness and templates, and keep a decision log so the Technical Lead and the other builders can see why each thing is the way it is.",
      },
      {
        title: "Leave it so someone else can pick it up",
        body: "The 20 satellite kits I built at Nine Network worked because none of them needed me. Same build every time, labelled parts and a written procedure. I hold software to the same test, with tests, a README and plain words on screen.",
      },
    ],
    differentiator:
      "In October 2024 the DANA floods hit Valencia, where I live. Valencia lost many lives and what I saw moved me. Thousands of people got up and went without waiting for permission or for government, and I volunteered and went out to the affected zones myself. What I took from it was that organisation alone is not enough, you need a system. I had already directed my family and friends to donate to WCK, because the model put money into local farmers and restaurants and not just meals. Building the tools that make showing up count is the work I want to do.",
    metrics: [
      { value: "3 hours", label: "from brief to a working field tool, in WCK's practical exercise" },
      { value: "2x", label: "a UK glass supplier's revenue within two months of the quote tool I built" },
      { value: "2-3 min", label: "from landing on site to filing live, with the kits I built" },
    ],
    coverLetter: "/letters/wck-product-builder.pdf",
  },
];

export function getApplication(slug: string): Application | undefined {
  return applications.find((a) => a.slug === slug);
}
