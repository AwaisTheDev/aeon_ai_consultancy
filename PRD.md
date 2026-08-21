# PRD: Aigency Homepage Clone

## 1. Objective
Build a pixel-accurate, static replica of the Aigency homepage:
`https://demo.artureanec.com/themes/aigency/`

The clone must match the source page layout, content, and structure as closely as possible. **No animations, transitions, or scroll effects** — all elements should render in their final static state immediately.

## 2. Scope
- Single page build (homepage only, "Artificial Intelligence" variant).
- Reference source: https://demo.artureanec.com/themes/aigency/
- Output: static HTML/CSS (+ minimal JS only for functional needs like mobile nav toggle and FAQ accordion open/close — no animated transitions on these).

## 3. Tech Notes
- Use plain HTML/CSS (or React if the existing project uses it — match whatever stack Cursor is already working in).
- No animation libraries (GSAP, AOS, Locomotive Scroll, etc). Strip any animation-on-scroll classes/attributes from the original markup.
- Fonts, colours, and spacing should visually match the source as closely as possible (inspect via browser dev tools for exact values).
- Images: source URLs below can be used directly or downloaded and self-hosted (recommended for a real clone, to avoid dependency on the demo CDN).

## 4. Page Structure & Content

### 4.1 Header / Navigation
- Logo (dark version) linking to homepage.
- Primary nav (mega-menu style) with items: Home (dropdown with 12 home variants + Intro + Dark Version), Pages (dropdown), Services (dropdown), Shop (dropdown), Blog (dropdown), Contacts.
- "Get in_touch" CTA button linking to `/contacts/`.
- Social icons: Facebook, Twitter/X, LinkedIn, YouTube.
- Off-canvas/side panel with contact details:
  - Address: USA, New York - 1060, Str. First Avenue 1
  - Phone: 800 100 975 20 34 / +(123) 1800-234-5678
  - Email: aiero@mail.co
- No animated menu slide-ins — use simple show/hide (display toggle) for mobile nav and off-canvas panel.

### 4.2 Hero Section
- Heading: "Leverage the transform potential of cutting-edge artificial intelligence"
- Subheading/eyebrow: "Transformative power of advanced AI"
- Body text: "Highlight the potential benefits of Neural Networks, such as improved decision-making, predictive analytics, and automation."
- CTA button: "Discover"
- Background/hero graphic as per source (static image, no parallax).

### 4.3 About Section ("about_agency")
- Label: "Artificial Intelligence"
- "Watch_video" text/button (link to video, static play icon, no lightbox animation needed — simple modal or new tab is fine)
- Heading: "Leading agency for innovative & contemporary AI solutions"
- Stat: "est." counter (static number, no count-up animation)
- Body copy:
  > Artificial Intelligence refers to the development of computer systems that can perform tasks that would typically require human intelligence. It involves the creation of algorithms and models that enable machines to learn, reason, perceive, and make decisions.
  >
  > There are generally two types of AI: Narrow or Weak AI, which is designed to perform specific tasks, and General or Strong AI, which possesses human-level intelligence and can handle a wide range of tasks.
- CTA: "EXPLORE_MORE"
- Image: Layer_001.png (or equivalent static graphic)
- Repeated marquee-style caption text: "( Artificial Intelligence transforming the future of technology )" — render as a static repeated text row, not an animated ticker.

### 4.4 Services Section ("_services")
- Heading: "Distinct benefits and competitive advantages of our features"
- 4 service cards:
  1. **Experienced team** — Emphasize the expertise and knowledge of your team in developing and implementing neural networks
  2. **Tailored solutions** — Mention your ability to customise solutions based on specific business requirements
  3. **Cutting-edge technology** — Highlight your use of the latest tools and techniques in neural network development
  4. **Proven track record** — Showcase successful case studies or client testimonials that demonstrate the effectiveness of your services
- Stat: "successful projects" counter (static number)

### 4.5 Projects Section ("_projects")
- Heading: "Explore our diverse portfolio of Projects"
- 3 project cards (image + title, linking to project single pages):
  1. NLPGenius: Natural language processing powered by Neural Networks
  2. HealthCareAI: Personalized diagnostics and treatment recommendations with Neural Networks
  3. AutoDrive: Autonomous vehicle navigation with advanced Neural Networks
- CTA: "EXPLORE_MORE" → projects page

### 4.6 Team Section ("_team")
- Heading: "Combining expertise to deliver intelligent solutions"
- CTA: "EXPLORE_MORE" → creative team page
- Team carousel/grid (static grid, no auto-slide) with 5 members, each with photo, social icons (YouTube, LinkedIn, Twitter, Facebook), role, and name:
  1. Alexander Smith — CEO Aihency
  2. Alan Begham — CEO_Aigency
  3. Adam Miller — Project manager
  4. Glen Dowson — UI designer
  5. Peter McCormeck — UI designer
- Stat: "Awesome team members" counter (static number)

### 4.7 How It Works Section ("how_it_works")
- Heading: "AI serve as a core element of artificial intelligence (AI) systems"
- 3 numbered steps:
  1. **Neurons and Layers** — A neural network consists of interconnected nodes called neurons. Neurons are organised into layers.
  2. **Neurons and Layers** — Each neuron applies an activation function to the weighted sum of its inputs and produces an output.
  3. **Feedforward Process** — The inputs are multiplied by their respective weights, summed up, and passed through the activation function.

### 4.8 Testimonials Section ("_testimonials")
- Heading: "Discover what our clients have to say about our AI solutions"
- Stat: "Happy clients" counter (static number)
- Testimonial slider content (render as static carousel with prev/next buttons, no auto-play animation):
  > "Working with Neuro has been a game-changer for our business. Their AI solutions have revolutionised our operations, enabling us to automate repetitive tasks and make data-driven decisions with ease. We couldn't be happier with the results."
  — John Anderson, CEO of XYZ Company
  (repeated 3x in source as slider slides)

### 4.9 FAQ Section
- Heading: "All the essential information about"
- 4 accordion items (functional open/close only, no animated expand — instant show/hide):
  1. **What is Artificial Intelligence?**
  2. **How does Machine Learning relate to Artificial Intelligence?**
  3. **Is Artificial Intelligence replacing human jobs?**
  4. **What are the different types of Artificial Intelligence?**
  - (Answer copy for all 4 is the same in source — reuse as-is)
- CTA: "EXPLORE_MORE" → FAQ page

### 4.10 Blog Section ("_blog")
- Heading: "AI insights: exploring innovation, trends, and the future"
- CTA: "MORE_ARTICLES" → blog page
- 2 blog cards (image, date, author, title, categories):
  1. "How can I get started with Artificial Intelligence for my business?" — 18 Aug 2025, by andrew, categories: AI, Business
  2. "Studies in the development of neural connections in high-memory machines" — 17 Aug 2025, by andrew, categories: Business, Neural Networks

### 4.11 CTA Banner
- Heading: "Boost performance and efficiency powered by Aigency Neural Networks"
- CTA: "EXPLORE_MORE"

### 4.12 Footer
- Logo
- Call Center: 800 100 975 20 34 / +(123) 1800-234-5678
- Email: aigency@mail.co
- Location: USA, New York – 1060, Str. First Avenue 1
- Social icons: Facebook-f, Twitter, Linkedin-in, Youtube
- Company links: About, Expertise, Sustainability, News & Media, Team, Contacts
- Services links: AI Model Deployment, Intelligent Automation, AI Model Deployment, Data Science Consult, Predictive Analytics, Value Added Services
- Copyright: © Aigency 2025. All rights reserved.
- Bottom links: Terms of use, Privacy, Environmental Policy

## 5. Explicit Exclusions
- No scroll-triggered animations
- No auto-playing carousels/sliders (make nav controls functional but static/instant)
- No count-up number animations (render final static values)
- No hover micro-interaction animations beyond simple, instant colour/state change if required for usability
- No parallax or marquee-scroll effects on the repeated caption text row

## 6. Acceptance Criteria
- [ ] All 12 sections above are present in the same order as source
- [ ] All copy matches source text exactly
- [ ] All internal links point to equivalent placeholder routes (or `#` if target pages are out of scope)
- [ ] Layout, spacing, and typography visually match source across desktop, tablet, and mobile breakpoints
- [ ] No animation libraries or CSS transition/animation rules beyond simple instant state changes
- [ ] Page loads with all content visible immediately (no fade-ins, no reveal-on-scroll)