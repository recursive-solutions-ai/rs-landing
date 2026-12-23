# Recursive Solutions 2027 site: changes and build brief

For Kyle. From Jake, December 23, 2026.
Preview reviewed: https://rs-landing-git-2027-design-recursive-solutions.vercel.app/

Hand this straight to Claude Code. The design is a great base, so keep the look. This file covers the wording, the structure and the pages still to build. The goal is the whole site ready for review, not only the first four paths.

Use the wording here as written. Where something is marked **YOUR CALL**, do what works best. Where something is marked **NEEDED**, build around it and we'll fill it in.

---

## 1. Your three questions

1. **Denis's copy or V5.4?** Neither. Use the wording in this file. Take out "Are you ready for the age of AI?" and the AI line on each industry page.
2. **Stock photos?** Keep them. The only real photos we need right now are the team's.
3. **Legal links and team email in the footer?** Bring them all back. See the footer below.

---

## 2. Rules for every page

- **One call to action.** Every main button says **Talk to our team** and goes to `/contact`. That includes the header button (now "Let's talk"), every page and the end of every blog post.
- **No arrows** on buttons or links. Text only, with a clean color shift on hover.
- **Remove the teal line and small label** above headings, site-wide. In the hero, the new subhead now does that job.
- **Each section gets one heading, only the words it needs, and at most one link.**
- **Same order everywhere:** Launch, Grow, Operate.
- **Same three industries everywhere, in this order:** Professional services, Contractors and trades, Entrepreneurs and startups.
- **Bigger logo** in the header. It's 146 x 28 px on desktop and 105 x 20 px on phones now. **YOUR CALL** on the size.
- **One design.** The case studies, blog, privacy, legal and cookie pages still use the old fonts and buttons. Bring them into the new design.
- **Don't mention Lucy anywhere on the site.** We sell our services, not software. She stays behind the scenes.
- **Every page earns its place.** Each service and industry page has its own example and its own wording. Don't copy one page and swap the industry name.
- No em dashes. No prices. No "book a call" wording or calendar links.
- Never call Roadmap Tax or its team accountants. It's a tax strategy firm.

---

## 3. Site map

| Page | Address | Status |
|---|---|---|
| Home | `/` | Change |
| Launch | `/services/launch` | New |
| Grow | `/services/grow` | New |
| Operate | `/services/operate` | New |
| Industries | `/industries` | Change |
| Professional services | `/industries/professional-services` | Change |
| Tax and accounting (under Professional services) | `/industries/tax` | Change |
| Financial services (under Professional services) | `/industries/financial-services` | New |
| Consultants (under Professional services) | `/industries/consultants` | New |
| Contractors and trades | `/industries/contractors` | Change |
| Entrepreneurs and startups | `/industries/startups` | New |
| Our work | `/our-work` | New |
| Case studies (4) | `/use-cases/...` | Keep the addresses. Rewrite Roadmap Tax. |
| Blog | `/blog` | New design |
| About | `/about` | New |
| Contact | `/contact` | Change |
| Legal, Privacy, Cookies | `/legal`, `/privacy`, `/cookies` | New design |

**Header menu:** Services (drop-down: Launch, Grow, Operate), Industries (drop-down: the three, with Tax and accounting, Financial services and Consultants indented under Professional services), Our work, Blog, About, and the **Talk to our team** button. "Resources" becomes "Blog."

**Take out of the build:** `/referral-review`, `/estimate-follow-up`, `/free-seo-geo-review`, `/how-lucy-works`, `/lucy` and `/coming-soon`. We handle our free offer by email and LinkedIn now, so it doesn't need a page. Section 11 says where the old addresses go.

---

## 4. Homepage, top to bottom

### Hero
- Heading: **Your business. Our team.**
- Bold line: **Behind-the-scenes work is time-consuming and costly. Outsource it.**
- Under it: We help owners launch, grow and set up the systems that keep work moving.
- Button: Talk to our team
- Remove "Explore services" and the Grow / Operate / Launch row.

### Services
- Heading: **What do you need right now?**
- Three equal boxes, keep the photos:
  - **Launch.** Define your services, build a website that reflects your business and choose the right software. You'll have a clear path to your first client. Link: Explore Launch
  - **Grow.** We handle the blog, social content, keyword research and analytics, so people can find you and you can see what's working. Link: Explore Grow
  - **Operate.** We set up onboarding, scheduling, billing and reporting, and connect your software so everyone works from the same information. Link: Explore Operate

### Results
- Heading: **What changed for our clients**
- Three cards in this order:
  - **2.7×** Google search appearances. A family café, after we rebuilt its website. Link: See the café project > `/use-cases/my-little-paris`
  - **2.3×** Daily blog clicks from Google. An education platform, after moving its blog to us. Link: See the blog project > `/use-cases/livecase`
  - **85%** less in unpaid invoices. A tax strategy firm. New clients now go from booked to signed and paid the same day. Link: See the Roadmap project > `/use-cases/roadmap-tax`
- Remove the "31 of 31" card.

### A day with our team (was the AI section)
- Heading: **Is your business ready for what's next?**
- Under it: Here's what a day looks like when the routine work is handled and your team can focus on clients.
- No link or button in this section.
- Tabs: Professional services (open by default), Contractors and trades, Entrepreneurs and startups.
- Professional services and Contractors keep their current examples. Drop the links to the offer pages.
- Entrepreneurs and startups, new:
  - **8 AM, Confirm a booking.** Send a new client the time, the place and what to bring.
  - **11 AM, Send the agreement.** AI fills in the name and services. You check it before it goes out.
  - **2 PM, Collect the first payment.** Send the invoice as soon as the agreement is signed.
  - **5 PM, See what's next.** Get a short list of every client and their next step.
- The Tax firms tab goes away here. Tax keeps its own page under Professional services.

### How we work (replaces the two free offers)
- Heading: **Bring us one real problem.**
- Under it: We'll tell you what we'd do first.
- Two columns:
  - **By project.** One defined job with a clear finish. We agree on scope and price before we start.
  - **Ongoing.** We stay on to maintain what we built, improve it and help where you need us.

### Team
- Heading: **More capacity. Less overhead.**
- Text: You get a team that sets it up with you, without another person to manage. You choose what to hand off. We agree on who does what, and you can see the progress.
- Photos in a 2 and 2 layout, on phones too. Titles: Jake, Strategy. Luc, Operations. Denis, Technology. Kyle, Engineering.
- Link: Meet the team > `/about`
- **NEEDED:** a headshot of you, and a proper headshot of Denis. His looks like a frame from a video.

### Latest from the blog
- Heading: **Latest from the blog**
- The three newest posts, pulled in automatically, the way roadmaptax.com does it.

### Closing section
- Full width and centered, so it uses the whole page.
- Heading: **What would you take off your plate?**
- Under it: Tell us where you're getting stuck. We'll talk through what to tackle first.
- Button: Talk to our team
- Remove the email address (it's in the footer) and the SEO + GEO line.
- Give this section `id="contact"`. Older posts link to `recursive-solutions.com/#contact`, so they'll still land somewhere useful.

### Footer (site-wide)
Same style of organized column footer as roadmaptax.com:

| Services | Industries | Company | Contact |
|---|---|---|---|
| Launch | Professional services | Our work | team@recursive-solutions.com |
| Grow | Contractors and trades | Blog | Talk to our team |
| Operate | Entrepreneurs and startups | About | LinkedIn |

- Left side: logo and one line, "We help owners launch, grow and set up the systems that keep work moving."
- Bottom row: Legal notice, Privacy policy, Cookie policy, © Recursive Solutions.
- LinkedIn: https://www.linkedin.com/company/recursive-solutions-ai/
- **No street address or city office anywhere.** We're a remote team.

---

## 5. Contact page

- Heading: **Tell us what's on your plate.**
- Under it: You don't need a plan. Tell us what's eating your time, and we'll tell you where we'd start.
- Beside the form: the four team photos and "Our team will reply within one business day."
- Remove the line that says Jake will review every request, and the long service list.
- **Form:** use the new Lucy form with the slug `contact-us`. It's already created. Connect it the same way as the contact form on roadmaptax.com, and pull the fields from Lucy so we can change a question without a code change.

| # | Question | Type | Required | Choices |
|---|---|---|---|---|
| 1 | Name | Short text | Yes | |
| 2 | Email | Email | Yes | |
| 3 | Phone (optional) | Phone | No | |
| 4 | Business name | Short text | Yes | |
| 5 | What do you need? | Drop-down | Yes | Launch: getting a business ready / Grow: getting found by more customers / Operate: setting up how the work runs / Not sure yet |
| 6 | How did you hear about us? | Drop-down | Yes | Referral / LinkedIn / Email from us / Google search / ChatGPT or another AI assistant / Our blog / Other |
| 7 | What's on your plate? | Long text | No | Hint in the box: "Tell us what's taking up your time" |

- Button: **Send to our team**
- After sending, show: "Thanks. Our team will read this and reply within one business day."
- The automatic reply and the alerts to Jake and Luc are already set up in the form. Don't build a second set.
- **Ignore every other Recursive form in Lucy.** `free-growth-audit` (the current contact form) and `seo-geo-review` stay on only because the live site still uses them. We retire both at launch.

---

## 6. Service pages

Same layout for all three: heading, one line, what's included, one result, closing section.

### Launch
- Heading: **Start with everything in place.**
- Line: Get the website, the software and the first-client steps ready before you open.
- What's included:
  - **Your services.** We help you define what you sell, who it's for and how to explain it.
  - **Your website.** We design and build a site that reflects your business and gives people one clear way to reach you.
  - **Your software.** We advise you on the tools you need, set them up and connect them.
  - **Your first client.** We set up booking, the agreement, onboarding and the first invoice, then test it before you open.
- Result: My Little Paris, 2.7× Google search appearances after the rebuild.

### Grow
- Heading: **Get found by more of the right people.**
- Line: We handle the content and the numbers. You approve what goes out.
- What's included:
  - **Blog.** We plan topics around what your customers search for and write the posts.
  - **Social content.** We draft posts in your voice.
  - **Search.** We research the searches that matter and track where you show up on Google and in AI answers.
  - **Analytics.** We connect your numbers and show you what's working each month.
- Result: LiveCase, 2.3× daily blog clicks from Google.
- Don't list cold email, lead generation or paid ads.

### Operate
- Heading: **Set up the work so it doesn't depend on you.**
- Line: We build the systems. Your team stays in charge of the decisions.
- What's included:
  - **Onboarding.** New clients get the right steps in the right order.
  - **Scheduling.** Bookings, confirmations and reminders go out without anyone sending them.
  - **Billing.** Invoices, reminders and failed payments are tracked, and a person is flagged when one needs attention.
  - **Reporting.** Daily, weekly and monthly reports build themselves.
  - **Custom tools.** When software off the shelf doesn't fit, we build what you need.
- Result: Roadmap Tax, 85% less in unpaid invoices.
- Don't say we run the whole company, and don't use "fractional operations." We set up, connect and support.

---

## 7. Industries

### Industries page
- Keep the heading "How we work with small businesses."
- Under it: Choose your business to see where we can help.
- Three boxes, like the three service boxes on the homepage:
  - **Professional services.** For tax and accounting firms, financial firms and consultants. A referral lands while you're with a client. We make sure they hear back and the next step is clear.
  - **Contractors and trades.** Keep every estimate moving while you're on site.
  - **Entrepreneurs and startups.** Get ready to book, onboard and bill your first client.

### Professional services
- Keep the heading, the opening line and the three-step example.
- Remove the offer buttons, the AI line and the "What does a referral see first?" section.
- Add a section, **Find your kind of firm:** three boxes, each linking to its own page.
  - **Tax and accounting.** Coordinate intake, missing documents and review. Link: See tax and accounting > `/industries/tax`
  - **Financial services.** Keep onboarding, reviews and service requests moving. Link: See financial services > `/industries/financial-services`
  - **Consultants.** Get from a good first call to signed work. Link: See consultants > `/industries/consultants`
- End with the closing section.

**Layout for the three pages below:** heading, one line, three-step example, what we set up, common questions, closing section. Each links back to Professional services.

### Tax and accounting
- Keep the heading, the opening line and the three-step example. Remove the AI line and the "Where does intake slow down?" section. Change "Discuss client intake" to "Talk to our team."
- **What we set up:**
  - **Grow.** A website and blog built around what your clients search for. You approve what goes out.
  - **Operate.** Intake, engagement letters, invoices and reminders that run in the right order.
- **Result:** 85% less in unpaid invoices at a tax strategy firm. Link: See the Roadmap project > `/use-cases/roadmap-tax`
- **Common questions:**
  - **Do you prepare returns or give tax advice?** No. We set up the systems around the work. Your firm makes every tax decision.
  - **Where do client documents go?** They stay in your firm's approved portal.

### Financial services (new)
- Heading: **Keep every client's next step moving.**
- Line: Organize onboarding, reviews and service requests so nothing waits on someone's memory.
- Example heading: **A client agrees to move an account to your firm.**
  - **Start the checklist.** We set up the workflow so every step has an owner and a due date.
  - **Follow up on what's missing.** We set reminders for the forms and signatures still outstanding.
  - **Prepare the next review.** We set up a short list of open items for the advisor before the meeting.
- **What we set up:**
  - **Grow.** A website and blog in plain English, with your firm's review built in before anything is published.
  - **Operate.** Onboarding, service requests and client reviews tracked in one place.
- **Common questions:**
  - **Do you give investment advice?** No. We set up how the work moves. Your advisors make the recommendations.
  - **Who handles compliance?** Your firm does. We build your review step into the process so nothing goes out without it.

### Consultants (new)
- Heading: **Get from a good first call to signed work.**
- Line: Keep proposals moving and start new clients the same way every time.
- Example heading: **Someone asks for a proposal after a good first call.**
  - **Send the proposal.** We set up a template from your services, so you only change the details.
  - **Follow up on time.** We set a reminder for the day you want to check in.
  - **Start the work.** We connect the steps so the agreement, the invoice and the first meeting follow each other.
- **What we set up:**
  - **Launch.** A website that explains what you do to someone who was just told to call you.
  - **Grow.** Blog and social content built on the questions your clients ask.
  - **Operate.** Proposals, agreements, invoices and scheduling that work together.
- **Common questions:**
  - **Do we have to change our software?** Not by default. We start with what you have and connect it where we can.
  - **What if we only need one thing fixed?** That's a project. We agree on scope and price before we start.

### Contractors and trades
- Keep the heading, the opening line and the three-step example.
- Remove the offer buttons, the AI line and the "What happens after you send a quote?" section.
- **What we set up:**
  - **Grow.** A website that shows the jobs you do, the area you cover and how to ask for an estimate.
  - **Operate.** Estimate requests, reminders, deposits and the handoff to the crew.
- **Common questions:**
  - **Will customers get reminders after they've answered?** No. We set the reminders to pause when a customer replies.
  - **Can we keep the software we use now?** In most cases, yes. We start with what you have and connect it where we can.
- End with the closing section.

### Entrepreneurs and startups (new, same layout)
- Heading: **Be ready for your first client.**
- Line: Define your services, launch your website and set up the software to book, onboard and bill.
- Example heading: **Someone wants to hire you this week.**
  - **Confirm the booking.** We set up scheduling so they get a time and know what happens next.
  - **Send the agreement.** We connect your agreement so it goes out with the right name and services.
  - **Collect the first payment.** We set up invoicing so you get paid without chasing.
- **What we set up:**
  - **Launch.** Your services, your website and the software to run them.
  - **Grow.** The first blog posts and social content, once you're ready for more clients.
- **Result:** 2.7× Google search appearances for a family café after we rebuilt its website. Link: See the café project > `/use-cases/my-little-paris`
- **Common questions:**
  - **What should I set up first?** What you sell, a way to reach you and a way to get paid. The rest can wait until you have clients.
  - **Do I need a lot of software?** No. We help you pick the few tools you need and skip the rest.
- End with the closing section.

---

## 8. Our work

- Heading: **What we've built with our clients.**
- Four cards, in this order, each linking to its case study:
  - **Roadmap Tax.** 85% less in unpaid invoices, and client information in one place.
  - **LiveCase.** 2.3× daily blog clicks from Google.
  - **My Little Paris.** 2.7× Google search appearances after a rebuild.
  - **Mantle Tax Solutions.** A rebuilt site with a page for every service.

**LiveCase:** leave the story and the numbers alone. Two changes only: the new site design, and the standard closing section in place of the "Powered by Lucy" block and "Explore Lucy" button at the bottom.

**My Little Paris and Mantle:** same story, new design. Replace the "Explore Lucy" block with the standard closing section and take out the name:
- "connected it to Lucy" becomes "connected it to our content and search tools"
- "Website · Lucy · SEO & content" becomes "Website · SEO & content"
- "Integrated the website with Lucy so" becomes "Connected the website to our content tools so"
- "Lucy provided" becomes "Our team provided"

### Roadmap Tax case study (rewrite)

Keep the address, the customer details, the quote from Jesse and the "Full disclosure" note about Jake being COO. Replace the rest of the top half with this:

- Heading: **Everyone working from the same information.**
- Intro: Roadmap's client information was spread across several systems. We brought it into one place, then automated the steps from booking to agreement to payment.
- Three numbers:
  - **85%** less in unpaid invoices. After automatic reminders, alerts and regular reports.
  - **Same day** from booked to signed and paid. For new clients.
  - **650+** automated steps every month. Notes logged, workflows moved forward and follow-ups sent.
- **One place for client information.** Client details from several systems now come together in the firm's client database. The team sees the same history, so answers that took hours now take minutes. The work is more accurate, and people coordinate without waiting on each other.
- **Billing that follows up on its own.** Every payment is logged and closes its step. Failed payments get checked again two days later. Unpaid invoices and unsigned agreements get a reminder every 48 hours, and a person is flagged at 14 days.
- **Reports that build themselves.** The team gets a daily snapshot, a weekly operations report and a monthly dashboard.
- **More time on the work that matters.** More of the team's time now goes to implementations and advanced tax strategy.
- **A team that uses AI well.** More than half the team now uses AI in its work.

Keep the website, blog and Google review sections below that, with these fixes:
- Remove "~14 hrs reporting work saved" everywhere it appears.
- The blog now publishes three days a week, not five.
- Put a date on the article count: "116 tax strategy articles as of September 22, 2026."

"How we measured" should say:
> Unpaid invoices compare the outstanding balance before the reminder system with December 2026. The drop includes invoices that were collected, written off or voided. Same day is the typical time for new clients, as reported by the firm. Automated steps are August 2026 task counts from the firm's Zapier account. Review counts and search figures were checked September 22, 2026.

---

## 9. About

- Heading: **A small team that builds it with you.**
- Text: Recursive Solutions helps small businesses launch, grow and set up how the work gets done. We're a remote team, and we work with owners across the US.
- Four people, 2 and 2, with photos:
  - **Jake Johnson, Strategy.** Jake runs operations at Roadmap Tax, a San Diego tax strategy firm, and built Recursive from what worked there. He works with owners to find where the business still depends on them.
  - **Luc Harrington, Operations.** Luc has spent his career making businesses run better. He turns complicated tools into something a team will use.
  - **Denis Duvauchelle, Technology.** Denis designs and builds the systems behind our work.
  - **Kyle Storm, Engineering.** **NEEDED:** two sentences from you.
- End with the closing section.

---

## 10. Page titles and descriptions

| Page | Title | Description |
|---|---|---|
| Home | Recursive Solutions: Launch, Grow and Operate Your Small Business | We help owners launch, grow and set up the systems that keep work moving. |
| Launch | Launch Your Business: Website, Software and First Client | Define your services, build your website and choose the right software before you open. |
| Grow | Blog, Social Content and Search for Small Businesses | We handle the blog, social content, keyword research and analytics so people can find you. |
| Operate | Onboarding, Scheduling, Billing and Reporting Setup | We set up and connect the systems behind your work so everyone uses the same information. |
| Tax and accounting | Intake, Billing and Marketing Help for Tax and Accounting Firms | We set up intake, reminders, invoices and a website that helps clients find your firm. |
| Financial services | Client Onboarding and Marketing Help for Financial Firms | Keep onboarding, reviews and service requests moving, with your firm's review built in. |
| Consultants | Proposals, Onboarding and Marketing Help for Consultants | Get from a good first call to signed work, and start every client the same way. |
| Contact | Talk to Our Team: Recursive Solutions | Tell us what's on your plate. Our team replies within one business day. |

**YOUR CALL** on the rest, in the same style. The homepage and link preview still use the old "Management is time-consuming" line, so update both.

---

## 11. Links to fix

- Send `/lucy` and `/how-lucy-works` to `/services/grow`. The second one is live today, and older blog posts may link to it.
- Leave published blog posts as they are, including any that mention Lucy.
- Send `/free-seo-geo-review` to `/contact`. It's live today and old links point to it.
- Clicking the logo partway down the homepage should go back to the top.
- Nothing should point to `/coming-soon` when you're done.
- Keep every blog post and case study address the same.

---

## 12. Launch day

**Kyle**
1. Turn off the setting that hides the preview from Google.
2. Confirm Google Analytics and Search Console are still tracking.
3. Check every page on a real phone.
4. Tell Jake when it's live.

**Jake and Claude**
1. Send a test through the contact form and check the alert and the automatic reply.
2. Retire the old contact form, the SEO + GEO review form and its automatic emails in Lucy.
3. Update contact links in Lucy, LinkedIn posts and the Friday video.

---

## 13. What we need from you

- Your headshot and two sentences about you
- A proper headshot of Denis
- A new preview link when the whole site is ready for review
