# Talking Tails Dog Training

Static marketing site for **Talking Tails Dog Training** — Murfreesboro, Tennessee.

No build step, no dependencies. Deployed to Hostinger — upload the folder,
including `.htaccess`, to `public_html`.

**Clean URLs.** Every internal link is root-relative and extensionless:
`/about`, `/training#puppy`, and `/` for the home page. The files on disk keep
their `.html` names, and `.htaccess` is what connects the two — Hostinger runs
LiteSpeed, which reads it the way Apache does. It does four things:

| Request | Result |
| --- | --- |
| `/about` | serves `about.html` in place, no redirect |
| `/about.html` | `301` to `/about` |
| `/index.html`, `/index` | `301` to `/` |
| `/about/` | `301` to `/about` |

It also retires the old domain. `talkingtailstn.com` is an alias domain on the
same hosting account — it serves this same `public_html`, so a rule at the top
of `.htaccess` `301`s every request on that hostname to the matching path on
`talkingtailsdogtraining.com`, keeping the site at one address. Paths that were
renamed in the move (`/training-programs` → `/training`) are listed there
individually; everything else keeps its path. Its DNS stays at GoDaddy — only
the `A` record points here, so the domain's mail records are untouched.

The old `.html` URLs redirect rather than 404, so existing links and search
rankings follow to the new addresses. Two consequences worth knowing:

- **Opening a file straight from disk (`file://`) won't navigate** — there's no
  server to do the mapping. Use `python3 -m http.server` for a quick look
  (links resolve, though it won't apply the `.html` rules), or a local Apache.
- **If the server already has an `.htaccess`** (SSL or `www` redirects added
  from hPanel), merge these rules into it rather than overwriting it.

Asset paths are root-relative (`/assets/...`) for the same reason, so they
resolve identically at any URL depth. Canonical tags match the clean URLs:
`https://talkingtailsdogtraining.com/about`, and `.../` for home.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — cutout hero, free-call booking form, live reviews, program carousel (Foundations, Board &amp; Train, Private Lessons, Group Classes), topic tiles and behavior list, approach, story, three embedded YouTube videos, All Pet Card financing banner, service area, closing call |
| `about.html` | Who we are, training principles, All Pet Card financing, service area, owner bio, press |
| `trainers.html` | Trainers &amp; staff roster with expandable bios, plus verified Google reviews |
| `training.html` | Headed *How We Train*: the three programs in order (Foundations Program, Board &amp; Train, Private Lessons), behavior solutions, FAQ |
| `puppy-training-murfreesboro-tn.html` | Local landing page — puppy training in Murfreesboro/Rutherford County: curriculum, process, service area, puppy FAQ, `Service` + `FAQPage` schema |
| `day-train-program.html` | Foundations Program (URL kept as `/day-train-program`) — the three steps (day train, turnover lesson, private lessons), how the day runs, private lessons, who it's for |
| `board-and-train.html` | Board &amp; Train — the three steps (days with the team, go-home lesson, ongoing support and group classes), nights with Teddy, who it's for |
| `private-lessons.html` | Private Lessons Program — where dogs with aggression or a bite history start, and one-on-one coaching for owners who have already been through a training program: four lessons, virtual support, two months of membership with group classes, who it's for |
| `membership.html` | The month-to-month membership and what each of the three programs includes. No prices (see *Offer, programs and prices* below) |
| `group-classes.html` | Group classes — how and where they run, why they matter, who can join (current clients only) |
| `dog-obedience-training-murfreesboro-tn.html` | Local landing page — obedience training in Murfreesboro: approach, real-world proofing, the two programs that teach it |
| `off-leash-dog-training-murfreesboro-tn.html` | Local landing page — off-leash training in Murfreesboro: fundamentals, how reliability is built, safety caveats, group-class progression |
| `puppy-roadmap.html` | The Puppy Roadmap — long-form puppy guide: six milestones from home life to growing up, each with a tip and a caution, photo callouts to the puppy page. **Not linked yet** (see below) |
| `reviews.html` | Live client reviews &mdash; a Trustindex widget pulling from the public review profiles |
| `videos.html` | Eight videos from the YouTube channel, embedded so they play on the page, and what to look for in a training video |
| `contact.html` | Contact details, free-call request form, what happens on the call |
| `quiz.html` | Free Assessment Quiz — hosted survey that recommends a program |
| `thanks.html` | Post-submission confirmation — what happens next, links to fill the wait (`noindex`) |
| `terms.html` | Terms &amp; conditions — site use, booking, cancellations, health rules, liability |

Shared assets:

```
assets/css/styles.css   all styling, design tokens at the top
assets/js/main.js       header menus, program carousel, scroll reveals,
                        newsletter dialog
assets/img/             the supplied cutouts, photos, video stills and logos
```

## Header and footer

Every page carries the same header and footer markup; only the current-page
marks and the booking button's target differ.

**Header.** White and sticky: logo left, four menus and a *Contact* link
centred, the phone number and the *Free Call* button right. Below 1100px the number shrinks to its
icon; below 760px the header becomes two rows, with the four menus and
*Contact* spread across the second (there is no hamburger). Below 480px the
tab type scales with the screen so all five fit.

| Menu | Links |
| --- | --- |
| Programs | Training programs &middot; Foundations &middot; Board &amp; Train &middot; Private Lessons &middot; Group Classes &middot; Financing (`/about#financing`) |
| Training | Puppy Training &middot; Obedience Training &middot; Off-Leash Training &middot; Free Assessment Quiz |
| Results | Reviews &middot; Videos |
| About | About us &middot; Trainers &middot; Store (external) |
| *Contact* | Not a menu: a plain link (`.nav__link`) to `/contact`, last in the row |

Each menu is a `<details class="nav__group" name="primary-nav">`, so it opens
without JavaScript and the shared `name` keeps one open at a time. `main.js`
adds closing on an outside click, on Escape and when focus leaves, and on
phones positions the panel under its own tab (`--menu-left`, `--tip`). The open
page gets `aria-current="page"` on its link and `is-current` on its menu. The
logo is the link home.

The *Free Call* button goes to `#evaluation` on the pages that carry the
form (home, the puppy page, membership and the program and training pages) and
to `/contact` everywhere else.

**Footer.** One centred column on navy: reverse logo and blurb, the *Explore*
and *Programs* links as pills, phone and booking as round icon links, the
newsletter button, a one-line financing note (`.footer__fin`, linking to
`/about#financing`), small print.

**Offer, programs and prices.** These are the owner's standing rules for the
copy; keep to them when adding or editing a page.

- The offer is a **free 20 to 30 minute call or Google Meet**, not an in-person
  evaluation. Buttons say *Free Call* / *Book a free call*. The form's anchor is
  still `id="evaluation"` so existing links and tag triggers keep working.
- There are three programs, always in this order: **Foundations**, **Board &amp;
  Train**, **Private Lessons**. "Hybrid Training" is the old name for
  Foundations and is not used.
- **Any dog with aggression or a bite history starts with Private Lessons
  only.** Private Lessons is otherwise for owners who have already been through
  a training program; everyone else is steered to Foundations or Board &amp;
  Train.
- **No prices anywhere on the site**, and no promise of an "exact cost" on the
  call. (The `.price` and `.price-hero` styles are kept in case that changes.)
- Dogs are described as **under control**, not "calm".
- Every All Pet Card apply button goes to `https://go.allpet.com`.

The program and training pages (Foundations Program through Off-Leash Training
in the table above) are built from the client's copy, carry a `Service` JSON-LD
block, and close on
the booking form at `#evaluation` &mdash; the target of both the page's *Book
Your Free Call* button and the masthead's *Free Call* button. The
aggression / bite-history and off-leash safety caveats sit in a `.note` box so
they can't be skimmed past.

`puppy-roadmap.html` is built but deliberately unlinked: nothing in the menu,
the footer or `sitemap.xml` points to it, so it can only be reached at its URL,
`/puppy-roadmap`. To publish it, add it to the nav on every page, the footer's
Explore list and the sitemap. Its styles are the *Puppy roadmap* block at the
end of `styles.css`, scoped to `.hero--roadmap` and `roadmap-*` classes. The
script for its milestone bar (the row of links that follows the reader through
the six milestones, and stands down on screens too narrow for it) sits inline
at the foot of the page, since nothing else uses it.

Everything degrades gracefully: with JavaScript disabled the menus still open
(they are `<details>`), the home page's program carousel is a plain grid of four
cards, and all content is visible (no reveal animations).

## Page heads, photography and video stills

**Page heads.** Every page opens on the logo's navy, lit from the centre
(`--glow`), with a 5px orange rule beneath. Most carry a dog cut out on a
transparent background (`img.cut`) above the heading; `.cut--soft` and
`.cut--fade` melt a cutout that stops at the chest into the heading, and a
plain `.cut` leaves a whole-body cutout standing on it. Quiz, thanks and terms
use `.pagehead--plain` (no dog). The cutouts are decorative (`alt=""`) and are
the one image on each page loaded with `fetchpriority="high"`.

| Page | Cutout (`assets/img/`) |
| --- | --- |
| Home | `homepage-hero-golden-retriever` &middot; closing call: `homepage-talk-about-your-dog-cutout` |
| About | `about-hero-two-dogs` |
| Trainers | `store-hero-dog-on-cot` |
| Training | `programs-hero-three-ways-to-start-dog` |
| Foundations Program | `foundations-hero-dog-on-platform-cutout` |
| Board &amp; Train | `board-and-train-hero-dog-cutout` |
| Private Lessons | `private-lessons-hero-woman-and-dog-cutout` |
| Group Classes | `group-classes-hero-three-dogs-cutout` |
| Puppy Training | `how-we-train-hero-brown-dog-cutout` |
| Obedience | `obedience-training-hero-corgi-cutout` |
| Off-Leash | `off-leash-training-hero-shepherd-cutout` |
| Reviews | `reviews-hero-client-with-dog` |
| Videos | `videos-hero-shepherd-cutout` |
| Contact | `contact-hero-fluffy-dog` |
| Membership | `financing-hero-white-dog-cutout` |

**Photos** (all in `assets/img/` unless a path is given):

| Photo | Where it appears |
| --- | --- |
| `homepage-three-ways-foundations` | Home carousel (Foundations) &middot; Training (Foundations Program) &middot; Obedience program card |
| `homepage-three-ways-board-train` | Home carousel &middot; Training &middot; Board &amp; Train &ldquo;Who it&rsquo;s for&rdquo; &middot; Obedience program card |
| `homepage-three-ways-private-lessons` | Home carousel (Private Lessons) &middot; Training (Private Lessons) |
| `artifact-unplaced-small-brown-puppy` | Training &middot; Contact &middot; Quiz. The same picture as the old `Puppy-Lesson.webp`, at 73&nbsp;KB instead of 633&nbsp;KB |
| `artifact-unplaced-teddy-training-dogs` | Home &ldquo;Our story&rdquo; &middot; Board &amp; Train &ldquo;Board &amp; Train With Us&rdquo; |
| `about-teddy-owner-head-trainer-with-three-dogs` | About (owner) &middot; Trainers &middot; Private Lessons |
| `about-alyssa-office-manager-with-dog` | Trainers |
| `artifact-unplaced-black-lab-on-blue-cot` | Obedience intro &middot; Training (Obedience) |
| `foundations-good-habits-video-thumbnail` | Foundations Program &ldquo;Day Train With Us&rdquo; |
| `off-leash-training-see-it-off-leash-cody-video-thumbnail` | Off-Leash intro &middot; Training (Off-Leash) |
| `private-lessons-see-a-lesson-winston-video-thumbnail` | Private Lessons &ldquo;Who it&rsquo;s for&rdquo; |
| `puppy-training-and-videos-rottweiler-progress-thumbnail` | Puppy Training curriculum |
| `homepage-help-*` (four) | Home topic tiles |
| `homepage-financing-all-pet-card-logo.svg` | Financing panel: About, and the banner above the home page's service area |
| `site-header-logo` / `site-footer-logo-reverse` | Header and footer, every page |
| `/assets/Hybrid-Training-Program.avif` | About intro |
| `/assets/groupclass.jpg` | Home carousel (Group Classes) &middot; Training &middot; Group Classes |
| `/assets/puppy8-1400.webp` / `puppy7-1400.webp` | Puppy Roadmap callouts |

Still in `assets/` but no longer on any page: `dogfield.jpg`,
`dogfield-1600.webp`, `Board-Train.avif`, `Group-Class.avif`,
`Puppy-Lesson.webp`, `teddy.jpg`, `alyssa.png`, `tilteddog.jpg`, `why-us.webp`,
the three `talkingtails_logo*.png` files and the full-size `puppy*.jpg`
originals. They are left in place and can be deleted. So can the seven
`videos-*-thumbnail` and three `homepage-video-*` stills in `assets/img/`: the
Videos and Home pages showed them until they took the players themselves. From
the supplied image set, the store product shots and a handful of spare photos
were not brought in.

**Video players.** Home and Videos show YouTube players, not stills. Each
sits in a `div.thumb.thumb--player`: the orange frame around an `<iframe>` held
at 16:9. `.yt` lays them out in a row that wraps (Home, three across);
`.yt--4` sets them four across (Videos), two below 1000px and one below 620px
so a player is never too small to use. In reading order:

| Page | Position | Video | YouTube ID |
| --- | --- | --- | --- |
| Home | 1 | Quick, Focused, and Ready For Every Command! | `mQYkV28rrB0` |
| Home | 2 | Walking vid TT (walking through a home improvement store) | `k_eYcJPbsRo` |
| Home | 3 | Pack Walk: One Step, One Walk, and One Opportunity to Keep Making Progress! | `mI8TePVRmVc` |
| Videos | Row 1, 1 | From Barking Beast to Sweet Angel | `GR21zyqc_as` |
| Videos | Row 1, 2 | Barley's Journey | `jaMoKTOuviQ` |
| Videos | Row 1, 3 | Happy Dogs and Happy Families | `sV4tWEiLunY` |
| Videos | Row 1, 4 | Rottweiler Puppy Training | `V5BywZXAm9k` |
| Videos | Row 2, 1 | Ady's Training Update | `s1zTj0bnwJA` |
| Videos | Row 2, 2 | Barks With His Favorite Human | `9D3jg7UeXMw` |
| Videos | Row 2, 3 | Loose Leash Walking | `gqrCXq1FZn4` |
| Videos | Row 2, 4 | Focus With Distractions | `-G3rrVOKffE` |

The picture and the title shown on a player before it plays are YouTube's own,
so they change on the channel, not here.

The older still (`a.thumb` with a `.play` disc: a framed image that links out)
is no longer on any page. Its styles are kept in `styles.css` in case a still
is wanted again.

To swap one, change the ID at the end of its `src` (`youtube.com/embed/<ID>`)
and its `title`, which is what a screen reader announces for the player. The
frames are `loading="lazy"`, so a player below the fold is not fetched until
the visitor scrolls near it. `referrerpolicy` is set on each because YouTube
refuses to play an embed that arrives without a referrer. The commented-out
CSP in `.htaccess` already lists `www.youtube.com` under `frame-src`.

The photo helpers (under *Photography* in `styles.css`):

- `.photo` &mdash; fixed ratio, rounded corners, 4px orange frame,
  `object-fit: cover`. Modifiers `--wide` (16/10), `--video` (16/9), `--land`
  (4/3), `--square`, `--tall` (3/4). `.photo__caption` sits on a gradient scrim
  so it reads over any image.
- `.card__photo` &mdash; full-bleed lid on a `.card`, cancelling the card's own
  padding via the `--card-pad` variable.
- `.feature__photo` &mdash; photo in the label column of a `.feature` block
  (4/3; `--square` for a near-square source).
- `.tiles` &mdash; the four square topic doors on the home page: image, orange
  frame, label over a scrim.

Every `<img>` carries `alt`, intrinsic `width`/`height` (so nothing shifts as
images load) and `decoding="async"`, and nearly everything below the page head
is `loading="lazy"`. The exceptions are the two photos the Puppy Roadmap hotlinks
from Unsplash (behind the pull quote and in the Communication callout), both
free under the Unsplash License: they sit in boxes sized by CSS, so they carry
no `width`/`height` and still can't shift the layout.

## Layout pieces

- **Sections** are centred and alternate cream and white; `.dark` cuts in with
  the navy. `.head` is the centred heading block that opens a section.
- **`.split`** is one centred column by default. `.split--media` (photo beside
  copy), `.split--embed` (form beside copy) and `.split--aside` (index beside
  prose) are the two-column versions; all three stack below 1000px.
  `.split--top` lines the columns up at the top, `.split--sticky` pins the
  first one.
- **Program carousel** (home). The markup is a plain `.grid.grid--4` of cards
  with `data-carousel`; `main.js` rebuilds it as `.flow`: one card in front, its
  neighbours dimmed either side, arrows and dots beneath. Arrow keys, swipe and
  a tap on a neighbour all move it. Only the front card is reachable by
  keyboard or screen reader; the others are `inert`. It does not auto-advance.
- **Closing call.** A `.band` in a `.section--cta` is the full-width orange
  field that ends most pages; the home page's sits in `.section--ready` (navy,
  under a cutout). A `.band` anywhere else is a rounded orange panel
  (Trainers, mid-page).
- **`.fin`** &mdash; the rounded orange financing panel: the full version on
  About (`#financing`), and a shorter banner above the home page's service area.
  Its apply button goes to `https://go.allpet.com`.

## Brand

| Token | Value | Used for |
| --- | --- | --- |
| `--ink` | `#111e27` | Text, navy sections, footer |
| `--ember` | `#f47b3e` | Buttons, frames, rules, discs |
| `--ember-warm` | `#f58a52` | The orange fields (closing call, financing panel) |
| `--ember-lift` | `#ff9a63` | Orange type and accents on navy |
| `--ember-strong` / `--ember-text` | `#dc5a1f` / `#a63e0e` | Large and small orange type on light grounds |
| `--cream` / `--paper` | `#fffaf3` / `#ffffff` | The two alternating page grounds |
| `--glow` | radial `#5b7f98` &rarr; `#2c4a5e` &rarr; `#131d29` | Page heads and the home page's closing call |
| `--form-dark` | `#231F20` | Ground behind the hosted contact form, which sets white text |

`--ember` on cream is only 2.6:1, so it is never used for text on a light
ground: that is what `--ember-strong` (3.7:1, large type only) and
`--ember-text` (6.1:1) are for. Buttons are orange pills with navy labels
(6.3:1).

Type is **Manrope** throughout (400&ndash;800, one variable file from Google
Fonts), 18px body. Headings are heavy and tightly tracked; the phrase wrapped
in `.wonk` is set in orange italic Georgia.

All colors, fonts and spacing live in the `:root` block at the top of
`styles.css` — change them there and the whole site follows.

## Before this goes live

1. **Photography and video.** The supplied cutouts, photos and stills are
   placed across the site (see *Page heads, photography and video stills*).
   Still to do:
   - Several stills have the logo, a caption or the phone number baked into the
     picture. That suits a video still; where one is used as an ordinary photo
     (Private Lessons, Puppy Training) a clean frame would be better.
   - `groupclass.jpg` is 1600px wide and still a JPEG; a WebP cut would be a
     fraction of the weight.
2. **Testimonials.** The home page review section is the live Trustindex
   widget (see below), not hand-copied quotes. The seven reviews on `trainers.html`
   are client-supplied from the live Google profile; the two Google links on
   that page point at `#` and need the real review URL. The review count is
   260+ everywhere it's quoted (`index.html`, `membership.html`,
   `puppy-training-murfreesboro-tn.html`; `trainers.html` says 260).

   `reviews.html` and the home page need none of the above: both render a
   **Trustindex** widget (account `c8a3b1a81269265deb067b60d7b`) that pulls the
   reviews live, so nothing there is hand-copied and nothing goes stale. The
   loader inserts the widget immediately after its own `<script>` tag, which is
   why that tag sits inline in the page body rather than in the `<head>` — move
   it and the widget moves with it. Everything about what it shows (which
   platforms, how many reviews, the layout, whether it carries a *write a
   review* button) is configured in the Trustindex account, not here.

   Two things were deliberately left off that page. No review count or star
   average in the surrounding copy, because the widget already carries the live
   figures and a hardcoded number would drift out of date and contradict them —
   which is the same problem as keeping the 260+ figure current elsewhere. And no
   `AggregateRating` JSON-LD, because the widget emits its own review markup;
   a hand-written second copy would duplicate it, and self-serving rating markup
   on your own site is what Google's review-snippet guidelines exclude anyway.

   The widget needs JavaScript. With it off the page falls back to a short block
   pointing at the quoted reviews on `/trainers` and the phone number. If the
   commented-out CSP in `.htaccess` is ever switched on, `cdn.trustindex.io` is
   already listed there across the five directives the widget touches.
3. **Hosted forms.** Three embeds are served from
   `links.talkingtailsdogtraining.com` and sized by its `form_embed.js`, which
   every page loads at the end of `<body>`:

   | Embed | ID | Where |
   | --- | --- | --- |
   | New Contact Form | `wGkYu7T4TZUIMgLc8u9G` | `contact.html`; at `#evaluation` on `index.html`, the puppy page and the five Training-dropdown pages |
   | Free Assessment Quiz (survey) | `1FRYajBA2KiUE9K7U6gh` | `quiz.html` |
   | Newsletter Form | `ty8lF2uh9sbTtyc4VsZi` | footer dialog, every page |

   The `.embed--form` / `.embed--survey` `min-height` rules reserve space until
   `form_embed.js` reports the real height, so the layout doesn't jump. Each
   embed carries a phone-number fallback for when the frame can't load.

   `thanks.html` exists as the confirmation destination, but nothing on this
   site can send a visitor there — the redirect is a per-form setting inside
   the LeadConnector builder (form settings &rarr; on submit &rarr; redirect to
   `https://talkingtailsdogtraining.com/thanks`). Set it on the contact form and
   the quiz; until then the embeds show their own inline confirmation and the
   page is unreachable. It pushes a single `generate_lead` event to the
   dataLayer for GTM/GA4 to hang the conversion on, and is `noindex, follow`.

   **Frame width.** Every embed sets its width explicitly on the `<iframe>`
   itself (`width="100%"` plus an inline `width:100%`), and `.embed__frame`
   repeats `width` / `min-width` / `max-width` with `!important` because
   `form_embed.js` stamps the form's own configured size onto the element
   inline once the form reports it. That makes the frame fill its card.

   The width of the form *inside* the frame is a separate setting and can only
   be changed in the LeadConnector form builder — the frame is cross-origin, so
   no CSS here reaches it. If a form still renders narrow with empty gutters
   inside a full-width frame, open the form in the builder and set its width to
   100% (Styles &rarr; form width); the site side is already as wide as it can go.
4. **Good Morning Murfreesboro.** The `.video` block on `about.html` is a
   placeholder; drop in the real interview embed when the URL is available.
5. **Terms &amp; conditions.** `terms.html` is written from how the business
   actually runs, but five things are guesses and are flagged with `CONFIRM`
   comments in the file: deposit/refund terms, the cancellation window and any
   missed-session fee, the required vaccinations, whether any program carries a
   written guarantee (the page currently says results are not guaranteed), and
   the legal entity name plus the county named in the governing-law clause. Have
   a Tennessee attorney read it once before launch. There is no separate privacy
   policy — data handling is covered in brief in &sect;11, which is the minimum
   Google Ads expects; a standalone policy would be better.
6. **Business details.** Phone `629-772-3647` and the "by appointment" hours are
   set throughout; confirm hours, and add an email address and street address if
   you want them public. The `LocalBusiness` JSON-LD block in `index.html` should
   be updated to match.
7. **Canonical URLs.** Each page declares `https://talkingtailsdogtraining.com/<page>`
   (no `.html`), and `https://talkingtailsdogtraining.com/` for home. Update if
   the site lives somewhere else.

## Newsletter signup

The footer's **Subscribe** button opens a native `<dialog>` (`#newsletter`)
holding the hosted newsletter form. The frame is `loading="lazy"`, so it isn't
fetched until the dialog is shown. With JavaScript disabled the button does
nothing; the newsletter is the only feature on the site that needs it.

## Accessibility & SEO notes

- Skip link, visible focus rings, labelled form fields, `aria-current` on the
  active nav item. The menus are native `<details>`, so their open state is
  exposed without any ARIA of ours.
- On phones the masthead phone link shows only its icon. The number is visually
  hidden rather than `display: none`, so it stays the link's accessible name.
- On phones, touch targets in the header, the carousel controls and the footer
  are at least 44px tall.
- One `<h1>` per page, unique `<title>` and meta description, Open Graph tags,
  `LocalBusiness` structured data on the home page.
- `prefers-reduced-motion` disables every animation and reveal.
- Verified at 1440px, 1024px, 768px, 390px and 360px with no horizontal overflow.
