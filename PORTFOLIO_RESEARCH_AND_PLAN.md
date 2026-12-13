# Muhammad Abdullah Adnan · Portfolio research and implementation plan

12 December 2026

## 1. Proposed direction

Build a **Next.js portfolio with a custom A-to-Abdullah opening and one ice-cyan SVG line that draws from the hero to the contact section as the visitor scrolls**. Open on a graphite canvas, make the line feel like it came from the monogram, and let it frame the real work along the way. The page should feel authored down to the timing of a button press. It should also let a visitor open a project, download the CV, or start a conversation immediately.

Lead with three facts you’ve supplied. You are Muhammad Abdullah Adnan, a fifth-semester Software Engineering student at FAST-NUCES Islamabad, based in Islamabad, Pakistan. Keep the semester in the editable education entry so the hero stays current as you progress. The university’s public materials confirm the campus and program naming. [FAST School of Computing](https://isb.nu.edu.pk/NEW/FSC.php) · [FAST-NUCES computing programs](https://www.nu.edu.pk/Admissions/ProspectusUpload/Computing%20Programs.pdf#page=2)

**Draft hero copy**

> Muhammad Abdullah Adnan  
> Software Engineering student at FAST-NUCES Islamabad  
> Islamabad, Pakistan

Use **View selected work** as the primary hero action and **Download CV** as the secondary action. Give **Contact** a persistent place in navigation. Add a single sentence about the problems you build for after reviewing your projects and the services you want enquiries about.

## 2. Portfolio research

The review covers developer and interactive designer portfolios, creator breakdowns, and portfolio-reading research. The applications below are design decisions for your site. The references were reviewed for their published design patterns and technical descriptions.

| Reference | What the reference does | Application to your portfolio |
| --- | --- | --- |
| Brittany Chiang | Opens with a clear role and short positioning statement. Work entries connect a description, technology, media, and destination. A full résumé and project archive are directly linked. [Live portfolio](https://brittanychiang.com/) | Put the role, CV, and work links in plain sight. Give every project a one-sentence outcome or purpose and a clear view of your contribution. |
| Dennis Snellenberg | Uses a greeting sequence and presents recent work with contribution labels. The homepage ends with a prominent invitation to get in touch. [Live portfolio](https://dennissnellenberg.com/) | Let the opening express your name. Put “What I built” on project previews and give the ending a clear invitation with a form and direct links. |
| Niccolò Miranda | Carries a newspaper visual language through the type, layout, and paper-inspired transitions. Miranda describes choosing shared rules for the look and motion early in the design. [Creator interview](https://www.commarts.com/webpicks/niccolo-miranda-1) | Draw the monogram, line curves, and image masks as a family. Use their geometry in the hero, projects, and contact so the site has a recognizable visual identity. |
| Bruno Simon | Builds the portfolio around a drivable world that demonstrates his creative-development skills as visitors explore. [Live portfolio](https://bruno-simon.com/) · [Awwwards profile](https://www.awwwards.com/sites/brunos-portfolio) | Give the site one memorable interaction that is itself evidence of craft. Carry the opening stroke down a conventional, directly navigable page. |
| Rauno Freiberg and Emil Kowalski | Rauno puts links to work and contact on a compact homepage. His email control exposes a copied state. Emil documents how timing, easing, and feedback influence the experience of an interaction. [Rauno’s portfolio](https://rauno.me/) · [Emil’s animation notes](https://emilkowal.ski/ui/great-animations) | Spend the largest movements on the opening and featured images. Keep feedback fast and precise on navigation, copy email, form inputs, and buttons. |
| Codrops creator breakdowns | A scroll-driven SVG demo couples path progress to scroll. A portfolio case study combines a clipped media reveal with a traced SVG and updates animation values outside React state. [SVG path technique](https://tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap/) · [Portfolio animation breakdown](https://tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/) | Scrub the decorative stroke against native scrolling, direct animation writes to the SVG, and open projects through explicit links. |

Nielsen Norman Group’s survey of UX hiring managers emphasizes scannable case studies that show the problem, your role, constraints, decisions, and outcomes. Adapt that structure to software engineering by showing what you built, the technical trade-off you handled, and the evidence someone can inspect. Start with three case studies once your work is available. A fourth earns a place when it adds a distinct capability. [NN/g portfolio research](https://www.nngroup.com/articles/ux-design-portfolios/)

## 3. Pages and visitor paths

**Recruiter path.** Hero → download CV or open selected work → review education and experience → open GitHub or LinkedIn.

**Client path.** Hero → see a relevant project → check what you can help with → send a message, email, or start a WhatsApp conversation.

**Technical reviewer path.** Shared project link → understand the problem and your role → inspect implementation decisions → open the demo or permitted repository.

| Homepage order | Content and behavior |
| --- | --- |
| **Hero** · `#top` | Short A-to-Abdullah opening, full name, university, location, and real portrait. Work and CV actions sit together. The first SVG segment begins at the visual edge of the wordmark. |
| **Selected work** · `#work` | Open with the strongest project. Show a real screenshot, short problem or value statement, your contribution, and a link to the case study on every card. Add demo and GitHub links when supplied. Follow with a compact list of additional work if the inventory warrants it. |
| **About and aspirations** · `#about` | A first-person bio covering what you build, what interests you in software engineering, and what you want to work on next. Use a short “Currently exploring” line if you have something specific to share. |
| **Skills and technologies** · `#skills` | Use groups suited to your actual stack, such as languages, frontend, backend and data, or tools and testing. Connect the strongest skills to projects, coursework, or experience where you used them. |
| **Experience and education** · `#experience` | Include FAST-NUCES, Islamabad campus, with semester, attendance dates, and selected coursework or achievements once supplied. Add dated entries for employment, internships, freelance, teaching, society, and team work where applicable. Label the context of each entry and focus on individual contributions. |
| **Services** · `#services` | List the specific types of work you want enquiries about. Describe the deliverable, pair it with matching project evidence, and link the visitor to contact with an editable enquiry type. Publish service and availability claims after you confirm them. |
| **Contact** · `#contact` | Let the line arrive at the section’s heading. Provide the contact form and approved email, GitHub, LinkedIn, WhatsApp, and phone actions. Put the CV link here as well as in the hero and education area. |

**Navigation.** Use a sticky bar with Work, About, Experience, Contact, and CV. An active underline follows the visible section. On small screens, group navigation links in a compact disclosed menu and keep Work and CV reachable in the hero. Case-study pages link back to `/#work` and onward to another project or contact.

**Case studies at `/work/[slug]`.** Lead with a screenshot, one-paragraph summary, context, team size where relevant, role, and links. Follow with the problem and constraints, the part you owned, a technical decision and its trade-off, then the result and what you learned. Use screenshots, an architecture figure, or a small code excerpt where each clarifies a decision. A shipped feature, functioning demo, verification result, or documented lesson can serve as the outcome. Include numeric claims when backed by data you can share.

## 4. Visual design

### Theme and color

Considered three palettes. Graphite and ice cyan put the stroke and project media in focus. Warm ivory and cobalt would give the photography a brighter, print-inspired feel. Deep plum and coral would make the opening more theatrical. **Use graphite and ice cyan.** It gives a thin SVG stroke enough contrast across the full site and gives varied screenshots a consistent frame. Use mint sparingly for success. Personalize the theme through the A, authentic portrait, and case-study media.

| Token | Hex | Intended use |
| --- | --- | --- |
| Canvas | `#090E17` | Page background and dark text on cyan buttons |
| Surface | `#121B28` | Project media frames and form backgrounds |
| Primary text | `#F4F2EB` | Headings, body copy, navigation |
| Secondary text | `#AAB8CA` | Captions, dates, supporting copy |
| Ice cyan | `#6EE7F2` | SVG, links, primary action, focus ring |
| Mint | `#A4E3C2` | Form success alongside a text confirmation |
| Error | `#FCA5A5` | Form errors with text that identifies the issue |
| Control border | `#62748D` | Visible input and button boundaries where needed |
| Decorative divider | `#26364B` | Quiet rules between sections |

Calculated contrast ratios for solid swatches are **17.25:1** for primary text on canvas, **8.59:1** for secondary text on surface, **13.23:1** for dark text on cyan, and **3.63:1** for control borders against surface. Keep actionable text on solid colors or test its lowest-contrast placement over photography. Test actual components, including focus and error states, against WCAG 2.2 AA. [W3C text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [W3C non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

### Type, layout, and imagery

- **Bricolage Grotesque** for display type and **Geist** for body text, navigation, and controls. Use the uppercase A’s proportions as a starting point for the custom SVG. Give the full name room to wrap across two lines on a phone. Start at 40–52 px for the mobile hero and 72–112 px for the wide desktop hero, with body text around 16–18 px and a comfortable reading measure. Check line breaks with the real font files and portrait. [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) · [Geist](https://fonts.google.com/specimen/Geist) · [Next.js font optimization](https://nextjs.org/docs/app/getting-started/fonts)
- **Desktop.** Use a 12-column grid with a max width around 1,280 px. Place name and actions to the left, portrait to the right, and start the stroke near the portrait edge. Follow with one large lead project and smaller project layouts that still give screenshots and contribution text generous space.
- **Tablet and mobile.** Keep a predictable single-column reading order when space narrows. Use a 16–24 px outer gutter plus a dedicated line lane. Place the primary actions before the portrait on a phone. Keep Work and CV clearly distinguishable even at 320 px. Draw the mobile path separately through its own anchors.
- **Photography and projects.** Use the portrait you supply and crop it after evaluating composition at both breakpoints. Use a quiet background and subtle cyan edge detail around the portrait, with the original skin tone intact. Use real project captures with captions and meaningful alt text. For a backend or CLI project, a readable flow diagram or annotated terminal capture can tell the story.

## 5. Motion storyboard

### A becomes Abdullah

Create a short opening screen as a full-bleed layer inside the hero. It gives the A the first visual emphasis and then settles into the full homepage. The underlying heading, navigation, and links are available as soon as the page renders. A first-visit timeline of about **1.05 seconds** is the initial design target.

| Time | Visible beat | Implementation |
| --- | --- | --- |
| 0–260 ms | A fine cyan stroke draws a large **A** on the graphite field. | Draw a custom open SVG stroke with a rounded cap. Use the same cap, weight, and cyan as the page line. |
| 200–620 ms | The A changes shape and slides into the first-letter position of **Abdullah**. The remaining letters appear from a baseline mask. | Pair the monogram with a first-letter path that has corresponding stroke geometry. Prototype the A-to-A transformation in MorphSVG with aligned start points. Reveal the remaining vector letters in two small groups as the A settles. |
| 570–900 ms | The wordmark scales into its place near the hero. The portrait’s mask opens and the last stroke appears to lead out of the title. | Measure the opening and destination rectangles once. Animate the decorative layer with transforms and a local mask. Align the exit point to the hero line anchor at the end of the timeline. |
| 850–1,050 ms | The decorative opening clears, leaving the full name, role, real portrait, and actions. The next stretch of the line is ready to trace. | Fade the presentation layer and start or sync the scroll controller to the actual page position. The full name lives in the semantic `h1`. |

Run the full sequence once per tab session. Expose a keyboard-accessible Skip intro control while the layer is active. If it holds focus when it disappears, move focus to the hero heading. Land directly on the content for a case-study URL, homepage anchor, back/forward restoration, or a reduced-motion preference. Settle instantly if the visitor scrolls, uses navigation, or if animation initialization arrives after the opening window. Treat 1.2 seconds after navigation as the prototype cutoff for a late start. A static hero is the baseline for JavaScript failure or absence. Use one GSAP timeline with named beats and use `@gsap/react` to clean it up when the route changes. [GSAP React integration](https://gsap.com/resources/React/) · [MorphSVG](https://gsap.com/docs/v3/Plugins/MorphSVGPlugin/)

### Scroll-traced SVG from hero to contact

Design one visible stroke with these landmarks.

```text
A → Abdullah
      ╰─ portrait edge → Selected work
                            ╰─ lead project frame → About and skills
                                                       ╰─ Experience and education
                                                                ╰─ Services → Contact ●
```

1. **Draw around the layout.** Place an absolute, noninteractive inline SVG over the homepage section stack and below the text and controls. Mark real anchor elements at the wordmark exit, project frame, section gutters, and contact heading. Use a narrow vertical route down the left gutter on mobile with short inward curves at section starts. Keep the stroke away from form fields and body copy.
2. **Generate viewport-specific geometry.** Convert anchor rectangles into coordinates relative to the homepage wrapper. Use shallow cubic Bézier segments with shared endpoints and matching tangents where sections meet. Keep the curve generally descending so scroll progress corresponds to the visible section. Use separate anchor layouts for wide and narrow viewports. A 1.5–2 px desktop stroke and a slightly finer mobile stroke are starting values.
3. **Reveal the stroke against native scroll.** Use one ScrollTrigger for the homepage. Map a reading line inside the viewport to the vertical spans of the segments, and interpolate the SVG draw progress inside each span. Set a normalized `pathLength="1"` with numeric `stroke-dasharray` and `stroke-dashoffset` per segment. Completed segments remain drawn as the active segment advances. Restore the correct stroke on deep links and reverse it when scrolling up. Reach the end as the contact heading arrives and clamp against the available scroll distance on short layouts. Write only affected SVG values outside React render. [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [MDN SVG pathLength](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pathLength)
4. **Keep geometry stable.** Reserve image sizes and batch recalculation when a section resizes, fonts settle, or device orientation changes. Rebuild the anchor positions before refreshing ScrollTrigger and sync immediately to the current scroll position. Use section boxes for geometry so the SVG’s own updates cannot retrigger measurement. In reduced-motion mode, show the same line fully drawn at low emphasis with no moving marker.
5. **Finish at the contact call to action.** Use one small terminal dot and a single short response as it comes into view. End the animation there so the visitor can focus on the form.

### Motion across the site

| Interaction | Proposed motion | Mobile and reduced motion |
| --- | --- | --- |
| Featured project | Reveal a real screenshot through a 500–650 ms inset mask. The frame settles into place while the card’s text stays readable. | Trim travel and use a simpler reveal on touch. Use the final image immediately in reduced motion. |
| Portrait | Reveal through a rounded frame, with optional 8–16 px internal movement on fine pointers after settling. | Fixed portrait on touch and reduced motion. |
| About and experience | One short heading or media reveal per section. Light a timeline node when its entry reaches the reading line. | Keep the headings and timeline entries continuously available. Use static nodes in reduced motion. |
| Project links and navigation | 140–220 ms underline, arrow shift, or a small image scale where the focus state is equally clear. | Keep feedback with color and underline. Interactions work by click, tap, and keyboard. |
| Contact | Use subtle focus feedback and a clear transition to sending, success, or inline error. Announce the result in text. | Keep layout and focus stable. |

Use CSS for ordinary interaction feedback and GSAP for the coordinated opening, scroll stroke, and feature reveals. Favor transform and opacity for general movement. Profile the stroke and image masks on a physical phone because they can require painting. Keep scrolling native and duration short for repeated actions. Honor `prefers-reduced-motion` and expose a motion toggle to stop decorative effects during the visit. [GSAP responsive media handling](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) · [web.dev animation performance](https://web.dev/articles/animations-guide) · [W3C animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

## 6. Next.js implementation

| Layer | Recommended implementation |
| --- | --- |
| Framework | Next.js App Router and TypeScript. Statically pre-render the homepage and project routes from local content, using Server Components for page sections. Client Components handle the opening, scroll effects, responsive navigation, and form feedback. Scope animation dependencies to the pages that need them. [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) · [Next.js lazy loading](https://nextjs.org/docs/app/guides/lazy-loading) |
| Styles and assets | CSS custom properties for theme, spacing, and motion tokens with CSS Modules for section layouts. Use `next/font` for the type system and `next/image` with actual dimensions and responsive `sizes` for the portrait and project media. Give the likely above-the-fold LCP image priority only if measurement confirms it. Load other imagery and any user-played demo video when needed. [Next.js images](https://nextjs.org/docs/app/getting-started/images) |
| Content | Keep typed profile, education, experience, services, skills, contact, and project data in `src/content/`. Each project has a stable slug, summary, context, dates, ownership, stack, media with alt text, evidence, optional links, and case study. Profile data holds the single shared CV asset and the public contact links. Render sections from the same sources on desktop and mobile. |
| Routes | `/` for the homepage, `/work/[slug]` for case studies, and `/api/contact` for the contact POST. Give each case study its own title, summary, canonical URL, and sharing image. Add a homepage sharing card, A favicon, sitemap, and robots configuration. [Next.js metadata and Open Graph images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) |
| CV and contact links | Serve the public CV PDF with a descriptive filename and verify the downloaded bytes in an end-to-end check. Use a standard anchor for download, a direct email link, and approved phone, WhatsApp, GitHub, and LinkedIn links. Use an international-format number for phone and WhatsApp. Confirm which details also appear in the downloadable PDF. |
| Hosting | Use a Vercel preview for review and a production Next.js deployment when the site is approved. Configure the final domain, production form credentials, and metadata for the canonical hostname. Use preview-specific settings during development. [Vercel deployment environments](https://vercel.com/docs/deployments/environments) |

**Contact form.** Start with name, email, optional enquiry type, and message. Use a POST Route Handler and a shared validation schema such as Zod with server-side field and request limits. Put a honeypot and a durable, host-compatible rate limit in front of delivery. Send through Resend using a domain you control and verify, with the visitor’s validated address as Reply-To. Keep provider credentials on the server and avoid storing message bodies in application logs. Surface field errors, pending, submitted, rate-limited, and service-error states. Keep the draft on a transient failure, block duplicate clicks during sending, and offer the direct email link. Verify receipt in the destination inbox during the production smoke test. If a sending domain is unavailable, choose a form provider that delivers to a verified recipient before launch. [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) · [OWASP input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · [Resend Next.js integration](https://resend.com/docs/send-with-nextjs) · [Resend domain verification](https://resend.com/docs/dashboard/domains/introduction)

## 7. Build sequence and launch criteria

An initial planning estimate is **8–12 working days** for one builder once the content, media, and case-study details are available. Review turnaround and domain or email setup can extend calendar time.

| Phase | Effort | Ready to advance when |
| --- | --- | --- |
| 1. Content and art direction | 1–2 days | Select featured projects, choose the audience emphasis and services, and lay out desktop/mobile hero and contact screens with the real portrait. |
| 2. Motion prototype | 1 day | The A visibly transforms into the A in Abdullah. The exit stroke and at least three representative anchors align through viewport changes, scrolling, and reverse scrolling. Judge timing on a phone as well as desktop. |
| 3. Core site and cases | 2–3 days | Routes, all homepage sections, CV links, anchors, and case studies work with keyboard and touch. The project pages can be shared directly. |
| 4. Motion production | 2–3 days | Deliver the full opening, continuous page trace, hero and project masks, section transitions, and reduced-motion states. Test late loads, resize, rotation, history restoration, and fast section jumps. |
| 5. Form and publishing setup | 1 day | The actual contact inbox receives a test submission. Navigation, CV, social and contact links, preview environments, and sharing metadata are verified. |
| 6. Quality pass and launch | 1–2 days | Run accessibility, responsive, and performance checks on a production build, review the public content, and smoke-test the final domain after deployment. |

### Definition of done

- **Content and usability.** The first view identifies you and makes Work and CV discoverable. A quick task walkthrough with a reviewer covers finding a relevant project, downloading the CV, and starting an enquiry. Each published claim comes from your supplied material or project evidence.
- **Motion.** The intro feels like one continuous transformation. The line begins at the hero, remains aligned while resizing, avoids text and form fields, and reaches contact at the correct point. Visit a homepage anchor directly, jump between sections, use Back from a case study, and reload mid-page to check correct initial progress.
- **Accessibility.** Target WCAG 2.2 AA. Check skip navigation, visible focus, heading order, menu keyboard behavior, field labels, form announcements, 200% zoom and reflow, reduced motion, and a brief screen-reader pass. Verify touch ergonomics and static content when scripting is unavailable. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **Responsive and functional QA.** Test at 320, 390, 768, 1024, and 1440 px and on a real Android phone and iPhone when available. Use Playwright for navigation, file download, deep-link, form success and failure, and reduced-motion flows in representative Chromium, WebKit, and Firefox configurations. Check landscape around the intro and contact sections. [Playwright emulation](https://playwright.dev/docs/emulation)
- **Performance.** Aim for field targets of **LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1** at the 75th percentile, segmented by mobile and desktop. Before launch, use throttled lab runs and scroll traces on an ordinary phone. Compare with animation disabled to identify its cost. Start with a compressed initial-route JS budget of **180 KiB** and a first-view portrait budget of **200 KiB** at a representative mobile size. Treat them as project budgets to verify in the build. [Core Web Vitals](https://web.dev/articles/vitals)

## 8. Content to supply for the build

| Asset | What to send |
| --- | --- |
| Identity and photo | Preferred name format for headings and CV, plus the highest-resolution portrait you’re comfortable publishing. |
| CV | The PDF you intend to make public. A source document is helpful if it needs updates before export. |
| Academics | Degree title, attendance dates or expected graduation, current semester, and any coursework, awards, or academic details you want featured. |
| Skills and aspirations | Tools and languages you’ve used, an example of where you used your strongest skills, what you want to learn, and the roles or projects you want to attract. |
| Projects | For each, share title, why it exists, dates, individual or team context, your role, what you personally built, stack, one difficult decision, the result, and available screenshots, demos, and repos. Indicate what can be made public. |
| Experience | Organization or project, role, dates, context, and two or three specific contributions. |
| Services and availability | Tasks or deliverables you want enquiries for, project types you’re open to, and whether to mention internship, freelance, or collaboration availability. |
| Contact and delivery | GitHub, LinkedIn, public email, phone and WhatsApp links you want displayed, preferred destination inbox, and any domain you already own. |

The photo, project choices, service descriptions, case-study claims, experience entries, CV, and links remain content decisions until your materials arrive. The palette, motion timings, three featured projects, Resend, and Vercel are proposed defaults for implementation.
