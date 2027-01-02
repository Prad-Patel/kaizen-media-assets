# Kaizen daily content pipeline — runbook

This is the operating manual for the automated daily content run. A fresh
Claude Code routine session fires at 8am UK time each day, reads this
document from the repository root, and follows it end to end.

Nothing here is secret. Credentials live in the routine's own configuration
and in the n8n and Zernio connectors, never in this document. The routine has
its own GitHub credential for this repository, so no personal access token
should ever appear in a clone URL or a config file.

## What the run produces

One topic from the queue becomes six pieces of output:

| Destination | Media | Delivered by |
|---|---|---|
| WordPress blog post | 3:2 Gemini cover (typography composited) | n8n publisher |
| Google Business Profile | 3:2 Gemini cover | n8n publisher |
| LinkedIn (Tue/Wed/Thu only) | hybrid video, links in first comment | Zernio |
| Instagram | hybrid video, with the 4:5 Gemini cover as reel cover | Zernio |
| TikTok | hybrid video, with the 4:5 Gemini cover as video cover | Zernio |
| X | 4:5 Gemini cover | Zernio |

Prad approves the drafts before anything goes live. Nothing publishes
unattended.

## READ FIRST: video direction (set by Prad, 2026-12-29)

Prad's words: the videos are "not engaging enough" and boring next to what is out
there, and "the animation needs to be more 'wow' and engaging... the bar for videos
is a lot higher". The research behind this is at
https://claude.ai/artifact/WqUztpbzeWGMhqu24mxgJB (private to him). This section
overrides every older video, format and LinkedIn calendar instruction in this file.
The topic and hook rule below still holds.

**Agreed by Prad on 2026-12-29**
- **Every post from Monday 4 January 2027 is in the new style.** His words: "any post
  after that, we're just doing this new style". So no carousels, slide videos or hybrid
  videos from then on, and no Wednesday LinkedIn carousel.
- **Four videos a week**: Monday, Wednesday, Friday, Sunday.
- **The tax video is Monday 4 January's post.** He approved the video. The blog, captions,
  covers and TAX replies were made on 2026-12-29 and sent to him. Nothing goes out until
  he approves them (status below).
- **All eight topics in the table below**, on 2026-12-29: "perfect! looks good. Happy to
  proceed with that." He hadn't followed the first version because the lines were too
  clever, so say every topic as the plain question the owner would ask.
- **The blog keeps its look**: "let's keep the same style for consistency". So the article
  format and the illustrated 3:2 Gemini cover stay as they were, on the blog and Google
  Business. The 3D look is for social: a 4:5 frame rendered from the film's own scene, for
  X and as the reel and TikTok cover.
- **Sam and Kai as a Sunday series**, on trial. Kai stays locked to design D1.
- **A cap of 1,000 Higgsfield credits a month** for these videos. The balance is
  shared with his other projects, so log what each video used.
- **Screen recordings**: he will record if told exactly what is needed.

**The two-week plan** is at https://claude.ai/artifact/1qgLWudaMyv94TK4TiNZUp (private to
him). It replaces the topics in the 28 December plan, because six of those seven were
already posted between October and December. **Topics and dates approved 2026-12-29.** Each
finished package still needs his yes before it goes out.

| Post | Build | The question it answers | What the viewer learns | Keyword |
|---|---|---|---|---|
| Mon 4 Jan | made 29 Dec | What have I missed on my tax return? | Don't ask AI to do it, ask what you've missed | TAX |
| Wed 6 Jan | Thu 31 Dec | Which of my jobs actually make money? | A gardener's hedge jobs earn £22 an hour, patios £52 | RATE |
| Fri 8 Jan | Sat 2 Jan | How did we make Monday's video? | Nobody filmed it | MAKE |
| Sun 10 Jan | Mon 4 Jan | Why am I losing quotes? | Sam isn't too expensive, he replies too slowly | QUOTE |
| Mon 11 Jan | Tue 5 Jan | What am I owed for late payments? | At least £40 for each late invoice | LATE |
| Wed 13 Jan | Thu 7 Jan | What do my customers love that my website doesn't mention? | A dog groomer's reviews say it for her | REVIEWS |
| Fri 15 Jan | Sat 9 Jan | Why do builders' quotes vary so much? | They each priced a different job | PLAN |
| Sun 17 Jan | Mon 11 Jan | How much work am I doing for free? | "Can you just..." cost Sam £285 | EXTRAS |

**Monday 4 January package: APPROVED 2026-12-31, blog and Google Business live, social scheduled for 4 January 08:30 UK (ids in the 2026-12-31 run log).** Files:
`drafts/2026-12-29-tax-return-what-have-i-missed.html` and `-captions.md`,
`image/2026-12-29-tax-return-what-have-i-missed-3x2.jpg` and `-4x5.jpg`,
`video/2026-12-29-tax-what-have-i-missed.mp4`. Don't remake it.

**Wednesday 6 January package: APPROVED 2026-12-31, blog and Google Business live, social scheduled for 6 January 08:30 UK (ids in the 2026-12-31 run log).** Files:
`drafts/2026-12-31-which-jobs-make-money.html` and `-captions.md`,
`image/2026-12-31-which-jobs-make-money-3x2.jpg` and `-4x5.jpg`,
`video/2026-12-31-which-jobs-make-money.mp4`. Film source: `hyperframes/busiest-job/`
(hedge, garden, coins, timeline). Don't remake it.

**Friday 8 January package: DRAFT, built 2027-01-02, waiting for Prad's yes. Nothing published or scheduled.** Files:
`drafts/2027-01-02-nobody-filmed-this.html` and `-captions.md`,
`image/2027-01-02-nobody-filmed-this-3x2.jpg` and `-4x5.jpg`,
`video/2027-01-02-nobody-filmed-this.mp4`. Film source: `hyperframes/nobody-filmed-this/`
(screen, studio, tower of frames, phone, voice bars). Run `ingredients.js` first: it
re-renders Monday's real scene as footage into `seq/`, which is not in git. The seq/ still
needs `atlas.jpg` (1,380 thumbnails, 100x178, 40 by 35) and `film/01.jpg` to `46.jpg`
(one a second, 540x960), both made with ffmpeg from the tax video. Blog copy must not say
"Monday's video", because the blog goes live before Monday.

Prompts, test results and the facts still to check for each one are in
`drafts/2026-12-29-two-week-tests/results.md`. Opening-frame mock-ups are beside it. Give
each video its own ground colour and its own 3D story. Don't reuse the flying paper.

**What the 8am run does from Wednesday 30 December**
- **On a build day**, make that row's full package: film, blog with the simple and detailed
  prompt, captions, covers and the keyword reply. Send it to Prad and stop. No old-style
  daily post. The 27 December (Google Vids) and 29 December (Copilot in Excel) drafts stay
  unpublished unless he asks for them.
- **On 30 December** Monday's package is already made (see above). If he has approved it,
  start 6 January's film.
- **When he approves in that session**, schedule the Zernio posts for the post date. The
  n8n publisher can't schedule, so the blog and Google Business post go live straight away.
- **On other days**, check that scheduled posts went out, and stop. No build on 1 January.
  14 January is spare for changes.
- **Channels:** Instagram, TikTok, X, blog and Google Business on all four days. LinkedIn
  (Prad's profile) gets the same video on Monday, Wednesday and Friday only.
- **Sam's films are 3D too**, not generated clips. That is about 10 credits, not 130. Use
  Kai's approved pose artwork inside the 3D scene. Never remodel him.
- **Keyword replies:** Zernio comment automations. Instagram can send a DM (the WEBSITE
  offer already does). TikTok and LinkedIn can only reply publicly. X can't do it. Show
  Prad the wording and get his yes before creating one. Bind it to the post with `post_id`
  and use `match_mode: word`. A TikTok comment holds 150 characters, so its reply points
  to the blog. An Instagram message has room for the simple prompt and the link.
- **Needed from Prad:** a one-minute recording of the extension planner by Friday 8 January,
  from the plain house to the finished extension turning round.
- **Check results** after 10 January and on Monday 18 January.

The Gmail invoices film is finished and held as a spare.

**Targets:** Instagram watch time 8s or more (3.1s now, median October to December),
skipped early under 65% (82% now), TikTok likes 5 or more a post (1.6 now), LinkedIn over
300 impressions (71 to 133 in December). If openings lose people, change those first.

**What every video must do**
1. Open on the problem or the result, already moving. No title card, no logo.
2. Follow one named person with one job. Sam and any other character are fictional
   and never give a testimonial.
3. Fill the frame, and change something every 3 to 5 seconds.
4. Have a twist worth waiting for, like the one invoice that never arrived.
5. Make the motion carry the story. Things turn into other things (paper, then rows,
   then a clock, then the logo). Slides that fade in are the old style.
6. End on one action, and loop cleanly back into the first frame.
7. Label recreated screens and example data. Our own sums are shown as ours.

**Style approved by Prad, 2026-12-29** ("yes this is great!"). It is the standard for all
four weekly videos. His one change: the subject has to be "a bit more insightful",
because the invoices example was "a bit basic".

**The insight test, before any build.** Say in one line what the viewer will know
afterwards that they didn't before. "AI can do X for you" fails. These pass: "don't ask
AI to do your tax return, ask it what you've missed" and "January's bill can be half as
big again". If the line isn't there, change the angle, not the animation.
- Run the prompt for real on made-up records before writing the script, without hinting at
  the answer. Show what came back. If it doesn't work, drop the topic.
- On tax, money, health or law: we're not the professional, so say it in the voiceover,
  and give the viewer the question to ask theirs. Prad asked for this on tax. This is
  also why the 2026-11-24 ban on tax and deadline topics doesn't apply here: he asked
  for it, and it is a tip, not a news item.

**Films to copy from:** `hyperframes/claude-90-invoices/` (paper) and
`hyperframes/tax-missed/` (calendar, city, report). `hyperframes/tax-mileage/` is a third,
about claiming mileage from your calendar. It was stopped at the stills stage when Prad
asked for a general tax video. It has no soundtrack and is not approved.
- `hyperframes/busiest-job/` (31 December) is the garden film. Copy it for sets that sit
  apart on one ground, leaves across the lens to hide a cut, and `node render.js cover 0.78
  out.jpg`, which renders the scene without captions for the 4:5 cover (crop 1080x1350).
- `film.js` is one Three.js scene drawn as a pure function of time, `index.html` holds
  the captions and screens over it, `timing.json` is the voice edit, `mix.py` the sound.
- Look first: `node render.js stills 0,1.5,3 out.png`. Then render frames in parallel,
  `node render.js frames <dir> <0..3> 900 4` four times over, and join with ffmpeg.
- The container has no graphics card, so 3D is slow. Get stills right before rendering.
- Averaging several sub-frames per frame gives the motion blur and depth of field. Fast
  moves need 10 to 18 or the blur turns into visible steps, above all in the first second.
- The sample is `video/2026-12-29-claude-90-invoices-sample.mp4` (30s, 19.2 MB). It is not
  published. It used about 5 Higgsfield credits, for the music. The render took about 10
  minutes. Two-pass at 4.9 Mbit/s keeps it under the 20 MB limit.

**Tools that turned out to work**
- faster-whisper runs in the Higgsfield sandbox (`sandbox_exec`): real word timings for
  captions, and a transcript of the final mix to check the voice is clear over the music.
- Higgsfield has a sound effects library (`search_sound_effects`) and music
  (`generate_audio`). Every video now gets both, with the voice on top.
- The session still cannot reach the Higgsfield CDN. Fetch through n8n `T89V0h08JMpWkCE5`.
- **Mits Jagani on Instagram** is Prad's style reference. The session cannot watch
  Instagram (login wall), so nothing here is based on those reels yet. Prad has been
  asked for two or three as files.

## READ FIRST: topic and hook rule (set by Prad, 2026-11-24, overrides everything below)

Prad rejected the 2026-11-24 draft ("AI use doubled, savings didn't", built on the
government AI adoption survey) and said this kind of post does not work. This rule
overrides every older topic, hook, calendar and series instruction in this file,
including the 2026-11-03 fear-hook series (retired), the 2026-09-26 number-first
rule and the trending-topic default in step 2.

**Never again:** adoption and usage statistics ("X% of UK firms now use AI"),
surveys about attitudes or confidence, market or industry reports, legislation,
compliance, deadlines, regulation and legal notices. Prad's words: "this whole kind
of AI has this many adopters and UK usage and stuff like that... it's not engaging
and people aren't really interested in it." A statistic can appear inside a post
as support, never as the post itself.

**Every post must give the viewer something to use**, one of:
- a tip or trick they can try today (a prompt, a setting, a shortcut, a workflow);
- a tool or feature that has just come out and what it lets them do ("this new
  tool does X so you can stop doing Y");
- a concrete build or use case: what someone did with AI and what it got them.

**The headline is the payoff, and it has to grab.** Lead with the money saved, the
time saved or the output multiplied: "save £X", "people are saving N hours a
week", "how one shop cut £X off its bill", "10x your output on Y". The blog title,
both covers, the video hook and the first line of every caption all carry that
payoff. Name the tool when there is one (2026-10-26 rule still applies: tool
first, then the payoff).

**Before building, run the scroll test on the headline:** would a busy owner stop
scrolling because it promises them money, time or output, and can the post
deliver it in the next 30 seconds? If the honest answer is "it tells them a fact
about other businesses", pick another topic.

**Accuracy still holds.** The savings figure must be real: from a named source
(a vendor's published case, a news report of a real business, a documented test),
or our own worked example clearly labelled as illustrative ("on these numbers,
that's about £X a year"). Never invent a person, business or result, and no
income or earnings promises. Bold is fine; made up is not.

**Where to look each morning:** new tool and feature launches from the last few
days (Claude, ChatGPT, Gemini, Copilot, Canva, n8n, Zapier and the apps owners
already use), "how I used AI to save" stories, and how-to tips with a measurable
result. If nothing new has launched, a proven trick with a strong payoff beats a
fresh statistic every time.

## Prompts: simple on the slide, detailed in the blog (set by Prad, 2026-11-25, all posts going forward)

Prad judged the 2026-11-25 slide prompt too vague and against how he teaches clients to prompt. From now on, on every post that carries a prompt:

- **Slide, video and captions carry the simple prompt only**: two or three short sentences a reader can paste as is, then the line "The detailed prompt is on our blog." Keep that line platform-neutral, because the same slides go into the Instagram and TikTok video (link in bio) as well as the LinkedIn PDF (link in the first comment). Cover highlights and captions say "simple prompt on slide N, detailed prompt on the blog".
- **The blog carries both**: the simple version first, then a detailed, client-grade prompt written the way Prad teaches prompting: role and goal, the reader's own context and data as labelled blocks to fill in, hard rules kept separate from preferences, the exact output layout, and an "ask me up to five questions before you start, do not guess" step, followed by a short paragraph on why it is built that way. The detailed prompt does not count towards the 900 to 1,400 word limit.

## Voiceover sounds robotic: fix it (set by Prad, 2026-11-29, all videos going forward)

Prad approved the 2026-11-29 quote video but said the voice "is sounding a bit robotic, fix for next time". That cut was Archer (`L0Dsvb3SLTyegXwtm47J`), one `eleven_v3` take (n8n 55824), then sped up 1.2x in ffmpeg with `rubberband` plus `loudnorm`. The most likely causes are the time-stretch (stretching a synthetic voice by 20% flattens its pitch movement and smears consonants) and a script written as short clipped sentences, which v3 reads flatly. From the next video:

1. **Do not time-stretch the voice by more than 1.05x.** Get pace from the script instead: fewer words, contractions, sentences that run on naturally. If the video runs long, cut words, not speed. Keep `loudnorm` only.
2. **Write it the way a person talks to one customer**, not as slogans: "So here's the thing..." rather than "Here's how." Vary sentence length, and use v3 audio tags sparingly where they fit (`[warmly]`, `[curious]`, `[excited]`, `[chuckles]`), one or two per take, never on every line.
3. **Make an A/B on the next voiced draft at no extra build cost:** one take on plain Archer and one on "Archer - Conversational" (`Fahco4VZzobUeiPqni1S`), same script, both on `eleven_v3`. Render the video with the better one, attach the other take as an MP3 and ask Prad to pick. Record his pick here and make it the default.
4. Listen check before presenting: if any line sounds clipped or sing-song, regenerate the take once rather than patching it in the edit.

**A/B result (Prad, 2026-12-01): "Archer - Conversational" (`Fahco4VZzobUeiPqni1S`) on `eleven_v3` is now the default narrator voice**, replacing plain Archer. No more A/B takes needed. Keep rules 1, 2 and 4 above (no stretch beyond 1.05x; tighten long pauses instead, as on 2026-12-01).

## Topic queue: three payoff topics (approved by Prad, 2026-11-24)

Prad approved these three topics under the READ FIRST rule and asked for them to
run over the next few days, in this order, on the non-carousel days. They do not
replace the Monday and Wednesday how-to carousels or the Friday case study (27 Nov
is the Self Assessment reminder tool). Planned slots (updated again 2026-11-24 by Prad): Tue 24 Nov topic 4 (Christmas
price watch, built that day with Grok as the example, to give maximum notice
before Black Friday; Prad wants it sponsored as a paid boost, confirm budget,
platforms, audience and duration with him before spending anything). Thu 26 Nov
topic 1 (ChatGPT receipts to Xero: already built on 24 Nov, reuse the assets
`drafts/2026-11-24-chatgpt-receipts-to-xero*`, `image/2026-11-24-chatgpt-receipts-to-xero-*`,
`video/2026-11-24-chatgpt-receipts-to-xero.mp4`; re-check UK availability and
present for approval again). Sat 28 Nov topic 2, Sun 29 Nov topic 3, then topic 5
on the next free non-carousel day once Prad has pasted his book outputs.
Re-verify every fact on the day.

1. **"ChatGPT now does your bookkeeping: receipts in, Xero and QuickBooks entries
   out."** ChatGPT for Accounting, launched 18 Nov 2026 (secondary sources: ANI,
   Business Upturn, i-scoop): drafts ledger entries from receipts and invoices,
   suggests categories, flags unclear items, partner plugins incl. QuickBooks,
   Xero, NetSuite, BILL, FreshBooks, a person confirms any write. Reports say it
   may be US-only and on Business/Work plans: confirm UK availability and plans
   first and say plainly in the hook or first line if it is not in the UK yet.
   Payoff: our own labelled worked example of bookkeeping hours saved a month.
   Service `/automate/`.
2. **Rejected by Prad, 2026-11-28 ("I don't like that topic"): do not build it again.** ~~"Build a website from one sentence and skip the £X agency bill."~~ Bluehost
   and Cloudways AI website builders (November 2026): text prompt to a WordPress /
   WooCommerce site. Payoff: published UK agency price ranges against the tool's
   own price. Verify both launches and prices on the day; name the tools first.
   Service `/build/`.
3. **Published 2026-11-29.** **"Cut a 1-hour quote to 5 minutes with one prompt."** Evergreen trick: a
   copy-and-paste prompt (Claude or ChatGPT) that turns a customer enquiry into a
   finished, itemised quote in the business's own format. Payoff: labelled worked
   example (for example 5 quotes a week x 55 minutes saved). Not a retread of the
   2026-10-29 late-payment or 2026-11-09 admin-prompts posts: this one is the
   single quote job end to end. Service `/quote-calculators/`.

4. **"Set an AI to watch a Christmas present's price and ping you when it drops."**
   Prad's idea, 2026-11-24. Use an AI assistant with scheduled tasks or proactive
   updates to set a recurring lookout on a gift (example: a Nintendo Switch for a
   child; made-up example, say so): it checks the current price, notes past
   prices, and notifies you on Black Friday or in any sale when it drops. Set it
   up for a few items at once. Payoff: money saved on Christmas presents,
   automatically. Prad suggested Meta's Muse for variety, or ChatGPT ("ChatGPT
   dots", likely ChatGPT Pulse or Tasks: check the real product name). On the
   day verify which assistants can actually run a recurring web price check and
   notify you, and whether each works in the UK (Meta Muse for Small Business
   was US and Canada only on 2026-10-06). Show the exact prompt to paste. Use a
   real current UK price range only if sourced. Service `/automate/`.
5. **"I made my kids a custom picture book with AI: the storyboard trick that
   keeps every page consistent."** Prad's own build, first person allowed because
   he supplied it (2026-11-24): (a) write the story script with Claude, talking
   through ideas until the story works; (b) once the script is agreed, have Claude
   write the illustration descriptions and the style (Prad uses a 3D animated
   look; say "3D animated style", never "Pixar", in copy and prompts); (c) **the
   trick:** generate the whole storyboard, every page as tiles, in ONE image with
   a high-resolution image model (Nano Banana) so the characters stay consistent
   across pages; (d) upscale that image with any AI upscaler (Prad does not
   remember which one he used, so name it generically); (e) have AI cut it into
   tiles and lay each tile out as a page; (f) print it (Prad said he used
   "Maxim"; confirm the exact company name with him, it may be Mixam, before
   naming it). Answers from Prad, 2026-11-24: the real book CAN be shown; he will
   paste the outputs closer to the time (wait for them, do not build a demo
   book); it took about 2 hours. Still ask before showing any child's face or
   name. Payoff angle: a personalised, printed picture book in about 2 hours
   for the cost of the tools and printing. Service `/build/`.

## Systems and identifiers

**Topic queue** — Google Sheet "Kaizen AI Blog Automation", document
`1Am_uZBqtZoEaTN6EJoba4wFGgwuxNQiGoVYN4t7THFg`, first tab. Columns: Topic,
Keyword, Status, row_number. Take the first row where Status is `Pending`. Set
it to `Complete` only after the post is actually live. The queue ran dry on
2026-09-06 (every row Complete) and the Sheet connector cannot insert new
rows, only update Status on existing ones, so it cannot be refilled from the
session. Per the daily-sequence step below, an empty queue is no longer a
stop condition: generate a topic for the day instead and log it as a dynamic
topic. Still check this sheet first each day in case Prad has added fresh
Pending rows some other way.

**Sheet updater** — n8n workflow `96DUquYtdDHveiqF`, "Kaizen — Sheet Status
Updater (Cowork)", published. The Google Drive connector is read-only, so
status changes go through this workflow. Drive it with `execute_workflow` and
`inputs: { type: 'webhook', webhookData: { body: { topic, status } } }`. It
matches the first row whose Topic equals `topic`, sets its Status, and returns
`{ row_number, Status }`. It uses the "Prad Patel" Google Sheets credential;
the older "Google Sheets account" credential is revoked and needs reconnecting
before anything uses it again.

**Asset bus** — this repository, `Prad-Patel/kaizen-media-assets`. Every piece
of media has to land here and be served from a public URL, because the session
cannot reach the publishing hosts directly.

Use different hosts for the two media types, and this matters:

```
video      https://cdn.jsdelivr.net/gh/Prad-Patel/kaizen-media-assets/video/YYYY-MM-DD-slug.mp4
3:2 cover  https://raw.githubusercontent.com/Prad-Patel/kaizen-media-assets/main/image/YYYY-MM-DD-slug-3x2.jpg
4:5 cover  https://raw.githubusercontent.com/Prad-Patel/kaizen-media-assets/main/image/YYYY-MM-DD-slug-4x5.jpg
9:16 base  https://raw.githubusercontent.com/Prad-Patel/kaizen-media-assets/main/image/YYYY-MM-DD-slug-9x16.jpg
```

raw.githubusercontent serves MP4 as `application/octet-stream`, and Zernio then
reads the media type as unknown rather than as video. jsDelivr serves the
correct `video/mp4`.

**The video URL must be the version-less jsDelivr form, with no `@main`.**
Learned the hard way on 2026-07-31: platform fetchers (LinkedIn's uploader,
Meta's and TikTok's pull-from-URL) percent-encode the `@` to `%40` and jsDelivr
answers HTTP 400, so every video post fails after Zernio accepts it, while
`validate_media` passes because it sends the URL verbatim. The version-less
form resolves to the default branch and has no `@` to mangle.

jsDelivr also caches aggressively, so never overwrite a filename, always use a
fresh dated one. If a file has to be re-rendered on the same day, add an `-r2`
suffix rather than pushing over it. Verify every URL with `validate_media`
before presenting drafts, and after publishing check each post with
`posts_get`: `posts_create` returns "Published" optimistically and media
failures only show up in the post status a minute later. The raw error is in
the generic `posts_get_post` tool (via `call_tool`) under
`platforms[].errorMessage`.

**Push access.** The routine has this repository attached, so `git push` works
with the credential the platform injects. Never add a PAT to the clone URL.
Before spending any Gemini or Higgsfield credits, run `git push --dry-run
origin main`. If it fails with a proxy authorization error, stop and tell Prad
rather than building assets that cannot be published. Between 2026-08-05 and
2026-08-08 the pipeline ran as a Cowork scheduled task, which has no way to
attach a repository, and four days of content were blocked by exactly this.
The check exists so that failure mode is caught in seconds rather than after a
full build.

**A 409 duplicate error from `posts_create` is NOT reliable.** On 2026-07-31,
four `posts_create` calls returned "[409] This exact content is already
scheduled..." and every one of them still created AND published the post.
After any 409, do not simply retry: list recent posts (`posts_list` or the
generic `posts_list_posts`) and check whether the post actually went out. The
duplicates that got through were removed the same day with
`posts_unpublish_post`, which deletes the post from the platform itself.
Zernio's documented dedup hashes `(platform, account, content + media URLs)`
over 24 hours and deleting a post does not clear the window.

**Cover images — Gemini via n8n.** The daily stills are topic-specific
illustrations generated by Gemini (Nano Banana Pro), with real typography
composited on top afterwards so no text is ever AI-painted.

- Generator: n8n workflow `FqYH4E3KZywda1ON`, "Kaizen — Gemini Image Gen
  (Cowork)", published. Drive with `execute_workflow`, `inputs: { type:
  'webhook', webhookData: { body: { prompt } } }`. It returns the image as
  base64; read it from the execution's "Binary to Base64" node output
  (`json.imageBase64`, the get_execution result lands in a file, `jq` it out
  and `base64 -d` to disk). It must use the "Google Gemini(PaLM) Api account"
  credential (`sZMyAvp58Aeap9LM`); the "account 2" credential is free tier
  with zero image quota and 429s instantly.
- Three images per day: a 3:2 (blog featured image + Google Business, the
  ratio the blog theme shows uncropped), a 4:5 (X post image, Instagram reel
  cover, TikTok cover), and a 9:16 (the base for the hybrid video, subject in
  the middle band with generous clear background in the top third and bottom
  quarter).
- Prompt rules: describe a scene that expresses the day's angle (vary it every
  day, this is the point), then append the house style: "Flat design vector
  illustration with simple geometric shapes, minimal shading, clean lines, and
  a modern 2D style. Colour palette: deep navy ink, electric blue, teal
  accents, on a very light blue-grey paper background." Always demand:
  absolutely no text, words, letters, numbers, logos or flags in the image,
  state the output ratio, and ask for clear space where the type will sit
  (top-left for 3:2, top third for 4:5, top third + bottom quarter for 9:16).
  Text is added afterwards, never generated. For the 9:16, also demand the
  background be one single continuous uniform colour from top edge to bottom
  edge with no bands, panels or stripes: on 2026-08-04 the first 9:16 came
  back with visibly different shades in the top/middle/bottom bands, which
  would have shown as seams in the animated video, and the uniform-background
  wording fixed it in one regeneration.
- **4:5 covers are left-aligned (set by Prad, 2026-12-19).** Instagram's profile grid puts the reel icon in the top-right corner and was covering our right-aligned headlines, so put `"align": "left"` in every 4:5 cover config (the 4:5 has no top-left logo; the K mark is in the footer). The 3:2 keeps the default right alignment because its logo sits top-left.
- Overlay: `engine/render_cover.sh cover_config.json out.jpg W H` composites
  kicker + two-line headline (Space Grotesk/Inter, navy + electric blue,
  glyph-hugging light halo, no scrims) and the K logo over the illustration.
  `cover_config.json` is `{ image, kicker, headline: [two lines], footer }`;
  `footer: true` adds the navy footer bar (use it on the 4:5). Sizes: 1200x800
  for the 3:2, 1080x1350 for the 4:5. The headline is set at a fixed size and
  does not auto-fit, so check the render: on the 3:2, a long second line ran
  into the artwork on 2026-08-04 and needed a shorter line. Headline lines on
  the 3:2 want to fit the top-left clear space, roughly 20 characters or fewer
  per line; on 2026-08-05 even 16/18-character lines grazed centre-frame
  artwork, and a 14/14 pair ("A sentence in." / "A website out.") was needed,
  so check the render every time rather than trusting the character count.
- Push the covers to `image/YYYY-MM-DD-slug-3x2.jpg` and `-4x5.jpg` and the
  9:16 base illustration to `-9x16.jpg`, and verify with `validate_media`.

**Gemini gen + presigned upload** — n8n workflow `K0jltbPnAeLzKBmr`, "Kaizen —
Gemini Gen + Presigned Upload (Cowork)", published. Body `{ prompt, uploadUrl,
contentType }`: generates the image with the paid Gemini credential, PUTs the
bytes server-side to any presigned upload URL (n8n cloud can reach
upload.higgsfield.ai even when the session cannot), and returns the same image
as base64 (read `json.imageBase64` from the "Binary to Base64" node) so the
identical illustration is used for the local hybrid composite. Flow: Higgsfield
`media_upload` for a presigned URL and media_id, run this workflow, then
`media_confirm`. Presigned URLs expire in 15 minutes, so run the workflow
straight after requesting one. Two gotchas baked in: extractFromFile needs
`keepSource: both` or it eats the binary before the PUT, and n8n
`update_workflow` edits the draft only, so `publish_workflow` must be called
again or production keeps running the old version. A generic
`{ uploadUrl, contentType, fileBase64 }` PUT-only variant also exists:
`BsFqwIIUIQbtn735`, "Kaizen — Media Upload PUT (Cowork)" (not usable for large
files, the base64 has to fit through a tool call; use the gen+upload workflow
for daily images instead).

This route is only needed when the repository is unreachable. With push access
working, use the normal path: push the 9:16 to the repo and import it into
Higgsfield with `media_import_url`.

**Daily video — hybrid.** The video is an animated version of the day's
illustration: the untexted 9:16 illustration is animated by an image-to-video
model, and the engine's typography (hook, three points on the rail, then the
flat-paper stat card and navy end card) is composited over the footage. Every
word stays real typography; the footage never contains text.

1. Push the 9:16 untexted illustration to the repo, then import it into
   Higgsfield with `media_import_url` on the raw.githubusercontent URL.
2. Generate the clip with `generate_video`: model `kling3_0_turbo`,
   `duration: 10`, `aspect_ratio: '9:16'`, the illustration as `start_image`.
   Prompt pattern: "Subtle, polished 2D motion-graphics animation of this flat
   vector illustration. The camera holds almost still with the gentlest slow
   push in." then describe the specific elements moving, and always end: "The
   empty light background areas at the top and bottom of the frame stay clean
   and still. Everything stays perfectly flat 2D vector style, clean and
   geometric, no camera shake, no added text, no new objects, smooth
   loop-friendly motion." Cost is ~15 credits; check `balance` first and tell
   Prad if it is below ~35 (he has approved the daily spend). Higgsfield may
   answer with a `preset_recommendation` notice instead of submitting; for the
   daily pipeline always decline by retrying the same params with
   `declined_preset_id` set to the offered preset id.
2a. **If the Higgsfield balance is below the ~15 credit cost of one
    generation, do not attempt the i2v call.** Prad's standing instruction
    (2026-08-13): build the video anyway using the static illustration
    instead of animated footage, rather than blocking the whole draft on a
    top-up. `render_hybrid.sh` does not care whether its `clip.mp4` moves,
    only that it exists, so make one with ffmpeg: `ffmpeg -y -loop 1 -i
    illustration-9x16.jpg -t 11 -r 30 -pix_fmt yuv420p -vf
    "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920"
    static_clip.mp4`, then pass that as the clip argument exactly as if it
    were the Higgsfield clip. **The clip must be at least 11 seconds**:
    `pick_text_style.py` samples the ping-pong footage out to ~12.8s (built
    for a 10s source clip pingponged to ~20s), and a shorter static clip
    makes `ffmpeg -ss` seek past end-of-file, which silently writes a 0-byte
    PNG and crashes `convert` with "improper image header" (hit and fixed
    2026-08-13, cost about 20 minutes of debugging). Only run the real
    Higgsfield `generate_video` call once the balance covers it; this static
    fallback is not a replacement for the animated build, just what runs
    when credit does not allow it.
3. Pull the finished clip into the session via n8n workflow
   `T89V0h08JMpWkCE5`, "Kaizen — Media Fetch (Cowork)": `execute_workflow`
   with body `{ url }`, read `fileBase64` from the "Media to Base64" node of
   the execution and decode. (The Higgsfield CDN is unreachable from the
   session; n8n fetches it and hands it over as base64.) Skip this step
   entirely when using the static-stills fallback above; there is no clip to
   fetch.
4. `./engine/render_hybrid.sh config.json clip.mp4 out.mp4 22.0`. The clip is
   ping-pong looped under the first section; from the stat onwards the paper
   backdrop is opaque. The script also runs `pick_text_style.py`
   automatically: it samples the footage behind the hook and each label
   during the seconds that text is on screen and switches each element
   between navy type with a light halo (light background) and white type
   with a dark glyph shadow (dark background), so the type never clashes
   with the day's artwork. The output already carries the silent AAC track,
   no separate remux step.
5. QC frames (hook ~2.5s, points ~6s and ~12.5s, stat 15-17.3s; 17.6s is
   already the navy sweep). If the generation warped or drifted off-style,
   regenerate once with the same prompt; if it is still bad, fall back to the
   pure vector build (`render_info.sh` with a suitable `scene`) so the 8am
   run never stalls. If the illustration leaves less clearance than usual and
   the three points still crowd its bottom edge after one illustration
   regeneration, do not keep spending Higgsfield credits on further attempts:
   drop `labelFontSize` in config.json (try 32-34, below the 40 default) for
   a smaller footprint on the same fixed rail geometry, or cut point text to
   three or four words each so it wraps to at most two lines, or cut to two
   points, rather than re-rolling the art again. Learned 2026-08-09 rebuilding
   the blocked 2026-08-05 Canva post: the illustration needed three
   regenerations to clear the rail, and Prad asked for this as the standing
   fallback so it does not take that long again. Corrected 2026-08-28: the
   code default is 40, not 54 as this section previously said, so setting
   `labelFontSize` to a value above 40 (44 was tried) makes the crowding
   worse, not better; the row box is 168px tall on a 165px row gap, so
   anything beyond two wrapped lines collides with the next point.

`config.json` is `{ hook, points, stat, cta, tagline, url, labelFontSize }`;
`labelFontSize` is optional, defaults to 40 (`engine/src/app_info.jsx`,
`LABEL_FONT`), and only needs setting when a day's illustration is unusually
bottom-heavy, in which case lower it rather than raise it. `scene` is only
used by the fallback. `render_hybrid.sh` sets `hybrid: true` and the text
plan itself.

**Render engine** — `engine/` in this repository, self-contained:

```
./engine/render_hybrid.sh config.json clip.mp4      video/YYYY-MM-DD-slug.mp4  22.0
./engine/render_cover.sh  cover_config.json         image/YYYY-MM-DD-slug-3x2.jpg  1200 800
./engine/render_cover.sh  cover_config.json         image/YYYY-MM-DD-slug-4x5.jpg  1080 1350
./engine/render_info.sh   config.json               video/... .mp4  22.0   (fallback, pure vector)
```

Run `npm install` in `engine/` after a fresh clone; `render_cover.sh` does not
install dependencies itself and fails with a missing `playwright-core` until
the install has happened (render_hybrid.sh and render_info.sh do install on
first run). Pass the config paths as absolute paths: every render script does
`cd` into `engine/` first, so relative config paths break. Output paths too:
pass them absolute, or ffmpeg fails to open the destination.

The typography timeline is the same in both builds: hook top-left, three
points landing on the rail, stat on a white card, navy sweep, end card. Every
glyph is real typography rendered by Framer Motion in headless Chromium and
captured deterministically, so no lettering is ever AI-painted.

The pure vector build (`render_info.sh`) takes a `"scene"` key in the config:
`engine` (monitor over engine bay) or `choice` (three cases revealing
different mechanisms). It is the fallback when a generation is bad, and new
scenes get added behind the `SCENE_KEY` dispatch in `app_info.jsx` as needed.

Note on the stat screen: the `stat.post` line animates in word by word, so a
mid-animation frame can look truncated. Check a frame at 17.3s or later before
concluding the line overflowed.

`render_card.sh`, `render_image.sh` and `render.sh` are all superseded for the
daily post but still work. Kept for reference. Do not use them for the daily
run.

**Publisher** — n8n workflow `QkD45M0Zd1J7Seor`, "Kaizen — WP + GMB Publisher
(Cowork)", published. WordPress and Google Business Profile live here because
the session cannot reach either host directly. Drive it with the n8n MCP tool
`execute_workflow`, passing `inputs: { type: 'webhook', webhookData: { body:
{ ... } } }`. Do not try to call the webhook over HTTP; n8n cloud is
unreachable from the session.

Request body:

```
title, slug, contentHtml, summary, imageUrl, imageFilename,
imageExtension, imageMime, imageTitle, imageSlug, imageAlt,
imageDescription, seoTitle, seoDescription, service, skipGoogleBusiness
```

`imageUrl` is the raw.githubusercontent URL of the **3:2 cover**. Response:
`{ ok, postId, postUrl, mediaId, mediaUrl, ignored, googleBusiness }`. The Google
Business step is set to continue on error, so a GMB failure will not lose the
blog post; check the `googleBusiness` field and report it.

`seoTitle`, `seoDescription` and `service` (since 2026-10-28, website D145) are
what Google shows for the article and which service page its "Where this fits"
block links to; step 4 says how to write them. If one breaks a limit the
website leaves it out and names it in `ignored`, and the article still
publishes. Report anything in `ignored` to Prad so it can be fixed in Sanity.

**Social publishing** — Zernio MCP. Accounts: Instagram
`69f3414b985e734bf3e0697a`, TikTok `69f34133985e734bf3e06870`, X
`69fb9f1792b3d8e85f83c510`. Always pass `account_id` explicitly.

**LinkedIn now has two connected accounts (split 2026-09-23)**, grouped into
two Zernio profiles: the Kaizen company page account `69f34174985e734bf3e06b70`
sits in the "Kaizen" (default) profile `69f34057dc2b479b7f3f463f`, and Prad's
personal profile account `6ab38cfa8d284ffb213313ab` sits in the new "Prad
Personal" profile `6ab38cd9388cb9011e4521bc`. Before 09-23 there was only one
LinkedIn account in Zernio and it had started silently resolving to the
personal profile rather than the company page (first noticed in the 09-23 run
log entry); Prad split them explicitly to fix that ambiguity.

**Routing rule (set by Prad, 2026-09-23; Playbook days changed 2026-09-24):
most LinkedIn content stays on the Kaizen company page**
(`69f34174985e734bf3e06b70`), not the personal profile. **The personal
profile** (`6ab38cfa8d284ffb213313ab`) **is reserved for the value-added
carousel posts** — the actionable, direct, relevant ones — which in practice
means **Playbook day** (Monday and Thursday, see the LinkedIn content
calendar and step 5a below): post the carousel to the personal profile.
Reactive (Wednesday) posts, and anything else, go to the Kaizen company page
as before.

**Everything posted to the personal profile is then reshared by the Kaizen
page (set by Prad, 2026-09-23).** Once the personal post is confirmed
published, take its `platformPostUrl` from the `posts_create_post` response
(or from `posts_get_post` via `call_tool`) and create a second post on the
Kaizen account with `platformSpecificData.reshareUrl` set to that URL and one
line of Kaizen commentary as `content`. `reshareUrl` cannot be combined with
`mediaItems`, so send no media on the reshare. LinkedIn's API cannot do the
one-click "Repost" that keeps Prad as author: the reshare is a new Kaizen post
with Prad's embedded underneath, which is why it carries a line of its own
rather than going out text-free (bare reshares get little distribution). The
commentary follows the same voice rules as every caption: no em dashes, no
links (the links live in the personal post's first comment), and an opener
not reused from the last ten posts. Verify the reshare with `posts_get` like
any other post, and log both post ids in the Run log. `posts_create` takes `media_urls` as comma-separated
public URLs, so the asset URLs go straight in with no upload step.

X gets the 4:5 cover as its image. For the covers on video posts the simple
`posts_create` MCP tool has no field, so use `call_tool` with the raw
`posts_create_post`: TikTok takes `tiktok_settings.video_cover_image_url`
(sent alongside `privacy_level: 'PUBLIC_TO_EVERYONE'`, `allow_comment: true`,
`content_preview_confirmed: true`, `express_consent_given: true`). Instagram's
reel cover field is `platformSpecificData.instagramThumbnail` on the instagram
platform entry (a URL, JPEG/PNG; verified live 2026-08-04).

**Booking link** — `https://calendly.com/prad-kaizenaiconsulting/new-meeting`.
Note that caption links are not tappable on organic Instagram and TikTok, so
those captions should point at the bio.

## The daily sequence

0. Verify push access with `git push --dry-run origin main` before spending
   any credits. If it fails, stop and tell Prad.
1. If `PENDING-PUBLISH.md` exists and describes approved content that has not
   gone live, clear that first. Rebuild and present it for approval in the
   current session before drafting anything new. The approval recorded in that
   file is a historical record, not live consent.
2. **Superseded in part by the READ FIRST rule at the top (2026-11-24): the topic must be a tip, a new tool or a use case with a money, time or output payoff; never an adoption statistic, survey or legislation story.** **From 2026-09-11 the day's trending topic leads by default** (see the
   2026-09-11 content direction section): research what is trending and build
   from it, rather than treating this as a tiebreak against a queue row. The
   rest of this step still governs how a candidate is sense-checked and how a
   dynamic topic is tracked.

   Before pulling from the queue, spend one web search checking whether
   something more timely is worth leading with instead: a genuine AI or
   small-business story breaking in the last 24 to 48 hours (a major product
   launch, a regulatory change, a fresh UK-relevant stat or report) that is
   clearly stronger than whatever sits next in the queue. Sense-check it
   against the Run log below so the same ground isn't covered twice. If
   something clearly beats the queue, write it up as today's topic instead of
   the next Pending row. It does not need a queue row: the Google Sheet
   connector can only update Status on an existing row, not insert a new one,
   so a dynamic topic is tracked in the Run log at the end of the day, same as
   every other run, and the queue's next Pending row stays untouched for a
   future day rather than being consumed or marked Complete. If nothing
   clearly beats it, read the topic queue and take the first Pending row as
   before.

   **Generate a topic every day (standing instruction from 2026-09-06).** The
   queue ran dry that day, every one of its 190-odd rows Complete and the
   Sheet connector has no way to insert new rows, so a bare "stop, the queue
   is empty" is no longer the right default. When there is no Pending row,
   do not stop: research the day's AI and small-business landscape (the same
   web search as the timeliness check above, widened if nothing jumps out)
   and pick the strongest angle for the day, sourced and current, in Kaizen's
   niche (UK small business, trades, AI tools and platforms). Sense-check it
   against the Run log so it does not retread ground already covered. Treat
   it exactly like a dynamic topic: no Sheet row, logged in the Run log at
   the end of the day. Only stop and tell Prad if a genuine blocker shows up
   (push access down, no web access, nothing sourceable at all), never merely
   because the queue itself is empty.
3. Research the topic on the web. Prefer UK sources, current figures, and
   anything that gives a concrete number worth building the video around.
4. Write the blog post: 900 to 1,400 words of HTML, British spelling, a clear
   H2 structure, **and external links to the sources in the body** (2 to 4
   reputable links, required). The publisher appends the Elementor booking
   button itself, so do not add a CTA button to the HTML. Write a 40 to 60
   word summary for Google Business.
4a. Write the search appearance and pick the service (website D145):
   - `seoTitle`: at most 60 characters including spaces. Lead with the
     subject a small business owner would search for, then the angle; end
     with " | Kaizen" only if it still fits. No clickbait, no year unless the
     post is genuinely about that year.
   - `seoDescription`: at most 160 characters, whole sentences. Say what the
     reader gets (a figure, a check list, a how-to). Every figure must be in
     the article with its source; never a number the article does not explain.
   - `service`: the one service page the article sits under, exactly one of
     `/automate/` (workflows, n8n, admin, AI agents), `/build/` (apps, Claude,
     vibe coding, custom tools), `/grow/` (marketing, social, content),
     `/grow/seo/` (search, AI search visibility), `/grow/google-ads/`,
     `/advise/` (strategy, regulation, choosing tools, news for owners),
     `/ai-training/`, `/ai-receptionist/` (calls, phone agents) or
     `/quote-calculators/` (quotes, estimates, pricing tools).
   Show all three to Prad with the drafts in step 8.
5. Write per-platform copy. LinkedIn follows the LinkedIn rules below (600 to
   1,100 characters, point of view first, no links in the body, ends on a real
   question, opener never reused). Instagram gets the hook-first version with
   hashtags. TikTok gets the short punchy one. X gets the single sharpest
   sentence plus the link, and has to fit 280 characters, which is tighter
   than it looks. Run every caption through `validate_post_length` before
   presenting it. The X caption carries both links: the blog article and the
   Calendly booking link. The LinkedIn caption carries neither, because both
   go in its first comment at publish time (step 9).
5a. **On a Playbook day** (Mondays and Thursdays, per the LinkedIn content calendar) the
   build is the carousel, not the illustration-and-hybrid-video run. Write the
   deck config (cover, one slide per item with a `label`, a `detail` and a
   `Start with` line, then a closing slide carrying the question), render both
   cuts from it, and skip steps 6 and 7:

   ```
   ./engine/render_carousel.sh       carousel.json  doc/YYYY-MM-DD-slug.pdf   1080 1350
   ./engine/render_carousel_video.sh carousel.json  video/YYYY-MM-DD-slug.mp4 1080 1350
   ```

   The PDF is the LinkedIn document post; the 45s MP4 is the Instagram and
   TikTok cut. The blog post is the long-form version of the same deck.
   **Post the LinkedIn carousel to Prad's personal profile**
   (`6ab38cfa8d284ffb213313ab`), not the Kaizen company page, per the
   2026-09-23 routing rule above. Pass
   the PDF to Zernio as a `document` media item, and set the title in
   `platformSpecificData.documentTitle` on the LinkedIn platform entry, NOT on the media
   item (a `documentTitle` on the media item is silently dropped and LinkedIn then shows
   the PDF filename, as on 2026-10-08; check the response's `platformSpecificData` shows
   it before moving on). Use a short human title, not the slug. LinkedIn does not let a
   published document's title be edited, so a wrong one means delete and repost, and
   **serve it from jsDelivr, never raw.githubusercontent**, which returns
   `application/octet-stream` and stops LinkedIn reading it as a document.
   Check the returned byte count against the local file before posting:
   jsDelivr caches a path on first request, so a re-rendered deck pushed over
   its own filename will keep serving the stale copy (hit 2026-09-22, a 238KB
   cached PDF against a 435KB local one). Use a fresh `-r2` name.
6. Write the day's image description (topic-specific scene, no text) and
   generate the 3:2, 4:5 and 9:16 illustrations via workflow
   `FqYH4E3KZywda1ON`. Composite the covers with `render_cover.sh` and push
   all three images.
7. Animate the 9:16 illustration, fetch the clip back via workflow
   `T89V0h08JMpWkCE5`, build the video with `render_hybrid.sh`, QC frames, and
   push the MP4 to `video/YYYY-MM-DD-slug.mp4`. Fall back to `render_info.sh`
   + scene only if the generation is unusable twice. **From 2026-09-11 the
   target is a ~60s cut mixing generated footage with b-roll and summarising
   the day's blog post: see the 2026-09-11 content direction section, including
   its open questions, before building.**
8. Present everything to Prad as drafts: the blog post, the captions, the
   video and both covers. Wait for approval.
9. On approval, run the n8n publisher (3:2 cover as `imageUrl`), then create
   the Zernio posts (video via the version-less jsDelivr URL, X with the 4:5
   cover, reel/TikTok covers per the social publishing notes), then verify
   each post with `posts_get` after a minute (and after any 409, check
   `posts_list` before retrying), and only then set the Sheet row to Complete
   via the sheet updater workflow. Note: `posts_get` can fail response
   validation when a platform returns an empty `platformPostUrl` (TikTok does
   this routinely); that is not a publish failure. Use `call_tool` with
   `posts_get_post` to read the raw status.
   **LinkedIn only publishes on Monday, Wednesday and Thursday** (see the
   LinkedIn section below). On any other day, skip the LinkedIn post entirely
   and say so when reporting; every other destination still publishes daily.
   **Which LinkedIn account** (2026-09-23 routing rule, days updated
   2026-09-24): every Playbook carousel, Monday or Thursday, goes to Prad's
   personal profile `6ab38cfa8d284ffb213313ab`; Wednesday's Reactive posts go
   to the Kaizen company page `69f34174985e734bf3e06b70`, same as every other
   platform. After any
   personal-profile post is confirmed published, reshare it from the Kaizen
   page with `reshareUrl` and a line of commentary (see the routing rule under
   Social publishing).
   **The LinkedIn first comment goes on the post itself**, as
   `platformSpecificData.firstComment` on the LinkedIn platform entry of
   `posts_create_post`. Zernio posts it automatically once the post lands,
   which is atomic with publishing and cannot be half-done the way a separate
   call can. Verified live 2026-09-22: comment appeared one second after the
   post. It carries the blog and Calendly links on a news or Timely post; on a
   Playbook post prefer a line that adds something and invites a reply, and
   leave the booking link to the profile, because a giving-back post that ends
   in a pitch stops being one.
   (`comments_reply_to_inbox_post` with `comment_id` omitted also works and is
   the fallback for commenting on a post that is already live.)
10. Append a one-line record of the run to the Run log at the bottom of this
    file, commit it, and push.

## WPvibe trial for WordPress publishing (set by Prad, 2026-09-30)

Prad wants to try posting the WordPress blog through the WPvibe connector
(MCP server `https://mcp.wpvibe.ai/mcp`, SeedProd plugin on the Hostinger-hosted
self-hosted site) instead of the n8n publisher, starting with the 2026-10-01
run. The WordPress.com connector is the wrong product for this site, ignore it.
WPvibe showed as connected but not enabled in the 2026-09-30 session, so first
check that its tools load (ToolSearch "wpvibe"); if they do not, tell Prad the
connector is not enabled for the routine and use n8n as normal.

How to run the trial, after Prad approves the draft as usual:

1. Create the post with WPvibe, matching what the n8n workflow
   `QkD45M0Zd1J7Seor` does: title, slug, `contentHtml` followed by the booking
   button HTML below, status publish, category id 2, tag id 37, author id 1,
   the 3:2 cover uploaded to the media library with title/alt/caption/
   description set as in the publisher body, and set as featured image.
   Booking button (append after the article HTML):
   `<div class="elementor-element elementor-element-a458685 elementor-widget__width-auto elementor-widget elementor-widget-flexitype-creative-button" data-id="a458685" data-element_type="widget" data-widget_type="flexitype-creative-button.default"><div class="elementor-widget-container"><div class="flexitype-btn"><a class="flexitype-btn-wrapper button-moema  right" href="https://kaizenaiconsulting.com/contact-us/" data-text="Book in a free consultation"><span>Book in a free consultation</span><i class="fas fa-plus"></i></a></div></div></div>`
2. Read the post back through WPvibe and confirm the link, featured image and
   that the button HTML survived. The session cannot fetch the site directly.
3. **Do not also run the n8n publisher.** It has no skip-WordPress flag, so it
   would create a duplicate post. Only fall back to n8n if WPvibe did NOT
   create a post, and check for a half-created post or stray media first.
4. **Google Business is an open gap.** That step only exists inside the n8n
   publisher and needs the WP post link and media URL. Until Prad has a
   Google-Business-only workflow built, say plainly in the draft report that
   the GBP post is not covered by the WPvibe route and ask Prad whether to
   skip it or use n8n for the day. Do not silently drop it.
5. Log how the trial went (button, featured image, anything broken) in the Run
   log so the decision to drop n8n is made on evidence.

## Voice and brand rules

These come from Prad directly and are not negotiable.

**No em dashes anywhere.** Use commas, full stops or brackets instead. This
applies to the blog post and every caption.

First person plural. Kaizen has built these things, so write "we built",
not "businesses can build". Concrete numbers beat adjectives. Name the
uncomfortable statistic rather than only the upside, because pointing at the
risk is what makes the advice credible.

**Never reuse an opening line.** Openers are one-shot: once a formula has run,
it is burned and must not appear again. "If you run a small business, you need
to see this" ran on seven of ten posts to 2026-09-21 and those seven averaged
15.1 LinkedIn impressions against 30.9 for everything else, with zero comments
and zero clicks between them. Before writing the day's copy, read the last ten
Run log entries and the last ten posts (`posts_list`) and make sure the first
line shares no formula with any of them.

**Lead with a point of view, not a news summary.** "Here is what was
announced" reads as a press release. "Here is what we would tell a client
about this" is the thing worth reading. The best-performing post in the whole
dataset (186 impressions, 2026-07-27, the only post to earn shares) opened on
a first-person claim, "We've built apps for under £100 in tooling. Two years
ago, the same builds would have been £20,000+ agency projects." The hook rule
from 2026-09-06 still applies, but the hook has to be a claim Kaizen is making,
not a headline being relayed.

**Lead the hook with the single biggest number (standing rule, set by Prad
2026-09-26).** Pick the day's most striking verified figure and put it first,
everywhere: the video hook, both cover headlines, the first line of every
caption, and the blog title and first sentence. On 2026-09-26 Prad sent back a
hook built on a concept ("AI killed the typo test") and asked for one built on
the fact instead ("395% more AI scam reports"). How to apply it:

- **Video hook:** the number goes on the first line, and that line stays at
  about 11 characters or fewer ("395% MORE"), with the rest on line two. A
  15-character first line ("AI SCAM REPORTS") runs into the K logo, the same
  collision as 2026-09-22.
- **Stat card:** use a different figure from the hook (on 09-26 the hook
  carried 395% and the card carried £576.4m) so the video doesn't say the same
  number twice.
- **Accuracy:** the number must be sourced and worded exactly as the source
  counts it ("AI-linked fraud reports up 395%", not "AI scams up 395%").
- **Point of view still follows:** the number earns the first second, then the
  next line is Kaizen's claim about it. Pick the day's topic partly on whether
  it has one number strong enough to lead.
- **Openers still never repeat:** leading with a number is the fixed
  structure, but the wording around it changes every day ("395%. That's
  how much...", "AI scam reports are up 395%...").

No income or earnings promises. Cost claims always describe tool costs, never
what Kaizen charges. UK compliance matters more than a punchier line.

Visual brand: navy `#0A1628`, electric blue `#2E7CF6`, teal `#34D3A6`, alert
red `#FF5A5F`, light paper `#EAF0F9` for the infographic. Space Grotesk for
headlines, Inter for supporting copy. Where type sits over imagery, shadows hug
the glyphs only. Prad rejected block-wide scrims behind text, so never
reintroduce them. Over footage the tone per text block is chosen
automatically from the pixels behind it (navy on light, white on dark).

The daily video is the hybrid build: the day's illustration animated by
image-to-video, in the same flat vector style, under the animated typography,
with the stat and end card on flat paper. Prad rejected a motion-graphics
treatment on an abstract gradient and a cinematic b-roll treatment; the hybrid
is neither, it is the illustration itself moving. Every word on screen is real
typography, never AI-generated lettering, because AI lettering is what produced
the distorted text in the old image posts. The generated footage must contain
no text for the same reason. On 2026-08-05 Prad rejected the vector fallback
when the hybrid was infrastructure-blocked rather than generation-blocked:
treat the fallback as a last resort for bad generations only.

The daily stills are Gemini-generated flat-vector illustrations, different
every day and matched to the topic, with the typography composited on top by
`render_cover.sh`. The generated image itself must contain no text at all;
every word is real type added after generation. Blog and Google Business get
the 3:2, X and the Instagram/TikTok covers get the 4:5.

**The daily video was silent until 2026-09-06.** Feeds autoplay muted and the
captions carried the argument. The in-house `musicgen_daily.py` bed still exists
behind `MUSIC=1` for a one-off, but the daily post does not use it. Licensed and
AI-generated music tracks were tried repeatedly and always sounded wrong once cut
to length, so do not reach for those again. Superseded in part by the presenter
direction below: presenter segments carry real speech. The vector sections stay
silent, and every argument must still survive with the sound off, so on-screen
typography carries the point even when a voice is present.

## Content direction (set by Prad, 2026-09-06)

This supersedes the trades-led framing used up to 2026-09-05.

**Audience: general small business.** Write for owners of small businesses of
any kind, not specifically trades. Trades are welcome as an example, never the
frame. The useful question every day is "what tool or move can a small business
use to grow?" rather than "what is happening in the industry?".

**Lead with a hook.** Open on a line that earns the next three seconds: "If you
run a small business, you need to see this", "AI just changed the game for small
business", "Do this and your business grows". Then pay it off with something
genuinely trending. The hook is the first thing on screen and the first line of
every caption. It must be a real claim the piece actually supports, never bait.

**Mix the styles.** Two builds are now in rotation and a day can use either or
both:

- *Presenter (UGC) segment* — Prad on camera, talking to the reader, voiced.
  Realistic look, generated with `seedance_2_5`, `mode: 'omni_reference'`,
  `generate_audio: true`, `aspect_ratio: '9:16'`. Google VEO is not available on
  the Higgsfield connector (checked 2026-09-06, no catalogue match), so Seedance
  2.5 is the realistic-look model.
- *Vector explainer* — the existing `render_hybrid.sh` build, silent, carrying
  the stat card and end card.

The default shape is presenter hook first, vector payoff second.

**The presenter character.** The presenter is a fully generated character, not
Prad and not any other real person. Prad first supplied his own photo on
2026-09-06 and then asked for the presenter to look like someone else, so the
character was generated from scratch with `soul_2` and no photographic
reference of any real individual. Prad's own reference
(`331c3e04-d30d-4a9e-8202-063aaf95a0cb`) is retired and must not be used.

Prad asked on 2026-09-06 for the presenter to match his own demographic
without being his face, so the character is generated from a text description
of that demographic and never from his photo. The locked presenter reference
is Higgsfield job `aeefcda8-22ee-43bc-925e-63f23324edb7`. Pass that id as the
`image_references` media on every presenter clip so the face stays consistent;
never regenerate a new likeness, because the identity cannot be recovered once
lost. The written description is the continuity contract, so keep it verbatim:

> British South Asian man in his early thirties, neat short black hair, short
> stubble, plain smart navy button-down shirt, home office with a plain pale
> wall and a bookshelf partly in frame, natural British English accent.

**Realism beats polish, and this took three attempts to learn.** The workflow's
`references/ugc-character.md` mandates a "Beauty Floor" of model-tier looks;
following it produced a glossy stock-model character that Prad rejected as
fake. Its own User Override Rule says user-specified detail wins over its
defaults, so override the beauty floor deliberately. What worked: prompt for a
"candid smartphone snapshot" of an "ordinary" person "rather than a model",
ask for natural skin with visible pores, slight uneven tone and a blemish or
two, mild facial asymmetry, flat ordinary indoor daylight with no studio or
rim light, mild sensor noise, and rule out beauty filter, smoothing,
airbrushing, HDR, bokeh and cinematic grade. Do not overshoot the other way
either: a first attempt at "ordinary" returned someone who looked exhausted
and unkempt in a t-shirt, which is not credible as a business presenter. The
balance is a real person who tidied themselves up to film, alert and warm,
presentable but not glamorous.

If the character ever needs replacing, generate a new one with `soul_2` at
`3:4` and `2k` using that realism recipe, then record the new job id and
description here.

Two hard limits on presenter content, both of which the UGC workflow's own
safety gate also enforces:

- The presenter is a host giving advice, never a customer giving a testimonial.
  Do not script invented purchases, results, before-and-afters, or lived
  experience. First-person experience is only allowed when Prad supplies the
  words himself and confirms they are true.
- No income or earnings promises, same as every other channel.

**Costs changed with this direction.** `seedance_2_5` at 9:16 with audio costs
about 65 credits for 10s at 720p, 135 for 15s at 1080p, against roughly 15 for a
`kling3_0_turbo` vector clip. Budget accordingly and tell Prad when the balance
gets low.

**Fetching presenter clips.** A 15s 1080p Seedance clip is too large to come
back through the `T89V0h08JMpWkCE5` media-fetch workflow: the MCP session expires
mid-transfer (hit twice on 2026-09-06). Generate presenter clips at **720p**,
which lands in the size range that bridge handles reliably and costs half as
much. The session still cannot reach the Higgsfield CDN directly.

## LinkedIn rules (set by Prad, 2026-09-21)

Prad flagged a significant drop in LinkedIn views and engagement. The analysis
below came out of the 67 LinkedIn posts published between 2026-06-25 and
2026-09-21, and these rules replace the previous "LinkedIn gets the long
analytical version" instruction wherever they conflict.

**What the numbers showed.** Average impressions by period: 16.5 (25 Jun to 17
Jul), 75.3 (18 to 31 Jul, the peak), 37.9 (August), 20.1 (25 Aug to 9 Sep),
13.5 (10 to 21 Sep). The last three posts before the review landed on 2, 5 and
5 impressions, fewer people than the page has followers. Across all 67 posts:
43 likes, 4 comments, 2 shares, 63 clicks. Account health was clean, so this
is algorithmic throttling driven by sustained zero engagement, not a
restriction.

**The page has 16 followers** and has not grown all quarter (14 to 17 to 16).
That is the ceiling on everything else here, and no amount of copy changes
moves it. Two things fix it and both need Prad, so a run should not silently
work around them: connecting his personal LinkedIn profile to Zernio so posts
publish from a profile rather than the company page, and commenting daily on
other people's posts. Until the personal profile is connected, the company
page is the only account available and the rules below are damage control on a
small base, not a growth plan.

**The rules.**

- **Three days a week only** (Monday, Wednesday and Thursday as of the
  2026-09-24 Playbook-day change; originally Tuesday, Wednesday and
  Thursday). Seven low-engagement posts a week
  teaches the algorithm the page is not worth distributing. Everything else in
  the pipeline still runs daily: TikTok is the one healthy channel (463
  average views since 15 August, steady, versus LinkedIn's 21) and Instagram
  still spikes to 80-160, so neither drops cadence. This is a LinkedIn-only
  change.
- **600 to 1,100 characters.** Posts in that band averaged 42.0 impressions;
  posts over 1,100 averaged 26.8, and nearly every recent post was over 1,100.
- **No links in the post body.** Both links go in the first comment instead,
  posted straight after publish (step 9). Posts carrying one link averaged
  33.6 impressions against 25.6 for two links, and the whole quarter produced
  63 clicks, so the links cost distribution and return almost nothing where
  they are.
- **End on a real question.** Not one post in 67 asked the reader anything,
  which is a large part of why comments totalled 4. The question has to be one
  a reader could actually answer from their own experience, not a rhetorical
  close.
- **Opener never reused**, per the voice rules above.
- **Point of view over news recap**, per the voice rules above.

**Video is not buying reach on LinkedIn.** Video posts averaged 30.5
impressions against 27.7 for images, with half the engagement (0.50 against
1.03). Keep building the video for TikTok and Instagram, where it works, but
do not treat it as the reason a LinkedIn post will perform, and prefer the 4:5
cover on LinkedIn if a day's video is weak.

## LinkedIn content calendar (set by Prad, 2026-09-22; days changed 2026-09-24)

Prad asked for posts that are informative and actionable but also current and
relevant. Those pull against each other: a topic chosen three weeks out is not
current by the time it runs. So currency is handled by reserving slots for it
rather than by trying to predict it.

**Changed 2026-09-24: two Playbook days a week, Monday and Thursday**, up from
one. Prad's own words: "I think we can do two playbook posts a week. Let's
change that to Monday and Thursday for playbook posts." The 2026-09-24 run
itself stayed on its original Thursday Playbook slot (already built and
presented before this change landed); **the next Playbook does not run before
Monday 28 September**, per Prad's explicit instruction not to double up.
Thursday's old **Timely** slot is retired as a separate type: the dated
topics that used to fill it fold into the Thursday Playbook slot instead, on
the same dates, since most of them were already actionable-checklist shaped
and suit the carousel format without rewriting. Tuesday drops off the
calendar. Wednesday Reactive is unchanged.

| Day | Slot | Planned ahead? |
|---|---|---|
| Monday | **Playbook**, an actionable carousel, evergreen | Yes, topic set below |
| Wednesday | **Reactive**, whatever actually broke that week | No, chosen that morning |
| Thursday | **Playbook**, an actionable carousel, often dated-anchored | Yes, topic set below |

**Playbook days** use the carousel build: `render_carousel.sh` for the PDF
document post and `render_carousel_video.sh` for the 45s cut that goes to
Instagram and TikTok, both from one config. The day's blog post is the
long-form version of the same deck, so one topic feeds every destination
rather than the blog and the social assets saying different things off the
same research. Every Playbook post also needs a generated 3:2 cover image for
the blog and Google Business post, same as any other day (see the note added
2026-09-24 under the Publisher section: Playbook days skip the 9:16/hybrid
video illustration but still need the 3:2 still).

**Reactive days** are the existing dynamic-topic process, unchanged: research
what is trending, sense-check it against the Run log, build the hybrid video.

**The dated spine for Q4 2026.** All confirmed, so these do not need
re-researching, only re-verifying close to the day:

- **28 October.** Autumn Budget, Chancellor John Healey (date and Chancellor
  re-verified 2026-09-24). A VAT cut on electricity and a 20% business rates
  cut for pubs and live music venues are already trailed.
- **7 November.** MTD for Income Tax Q2 update deadline.
- **18 November.** Hard deadline for existing directors and PSCs to complete
  Companies House identity verification.
- **27 November.** Black Friday. 30 November, Cyber Monday.
- **2 December.** EU AI Act watermarking obligation for AI-generated content,
  which reaches any UK firm selling into the EU.
- **5 December.** Small Business Saturday.

**The schedule** (reworked 2026-09-24, see the tool-tips note below).

| Date | Slot | Type | Topic |
|---|---|---|---|
| Tue 22 Sep | Playbook | Business | The five jobs worth automating first. **Published**, under the old Tuesday slot. |
| Thu 24 Sep | Playbook | Business | Six questions before you buy any AI tool. **Published**, under the old Thursday slot. |
| Mon 28 Sep | Playbook | Tool tips | Claude Cowork and Projects: set up your business so the AI stops forgetting |
| Thu 1 Oct | Playbook | Business | Fix one process before your busiest quarter |
| Mon 5 Oct | Playbook | Tool tips | Match the model to the job: top-tier models for thinking, mid-tier for routine, cheap tier for bulk, and what it saves in tokens |
| Thu 8 Oct | Playbook | Tool tips | How to write a prompt that gets a usable answer |
| Mon 12 Oct | Playbook | Tool tips | MCP: connect your AI to the tools you already use |
| Thu 15 Oct | Playbook | Business | Five weeks to the Companies House ID verification deadline (18 Nov) |
| Mon 19 Oct | Playbook | Tool tips | Open-weight models: cutting AI costs without a subscription |
| Thu 22 Oct | Playbook | Business | Five numbers to have to hand on Budget day |
| Mon 26 Oct | Playbook | Tool tips | Running a model locally: a quick intro for keeping data on your own machine |
| Wed 28 Oct | Reactive | Business | **Budget day.** Clear the decks, this is the week's post |
| Thu 29 Oct | Playbook | Business | What the Budget actually changed for small business |
| Mon 2 Nov | Playbook | Business | The one-page AI policy, and what goes in it |
| Thu 5 Nov | Playbook | Business | Getting found when customers ask AI instead of Google |

Changes from the 2026-09-22 version: "What AI actually costs" is folded into
the model-tiering post (5 Oct), which is its actionable form, and moved away
from the 2026-09-23 price-cut post so the two do not land in the same week.
The two pre-Budget posts (8 Oct and 22 Oct) are merged into the 22 Oct one,
which keeps Budget week from carrying four posts on the same subject. The
AI-policy and AI-search topics move into early November.

The rest of November runs the same shape against Black Friday, the 18
November deadline and the 2 December watermarking rule, on Mondays and
Thursdays, keeping the roughly one-in-two mix of tool-tips and business
topics. Wednesdays throughout stay reactive and are deliberately left blank
here.

**Tool-tips topics (set by Prad, 2026-09-24).** Prad asked for the Playbook
to be "even more actionable" with hands-on tips for current AI tools, mixed
in with the business topics, and for everything to be current as of the day
it is written. Rules for every tool-tips post:

- **Re-verify every product name, model name, price and feature on the day
  of writing**, with web search. This market changes weekly: GPT-6 Astra
  launched 3 September, Sol and Luna 22 September, and Cowork merged into
  the main Claude app mid-September. The snapshot below is a starting point
  only and is stale by default. If something has changed, write the current
  version and say so when presenting the draft.
- **Plain English for a non-technical owner.** MCP, open-weight models and
  local models are developer topics; the carousel has to explain what the
  thing does for a business and give one first step someone could take
  that afternoon, not a technical tutorial.
- **Name the trade-off every time.** A cheaper model can take more retries
  to get the job done; open weights are free to download but not free to
  run; a local model is private but slower and weaker than the frontier
  ones, and is not automatically compliant just because it is local.
- **Cost claims describe tool costs only**, never what Kaizen charges, and
  no savings promises, per the voice rules. Quote published per-token prices
  and work out an illustrative example rather than claiming "you will save X".
- **Balance vendors.** Cover Anthropic, OpenAI, Google and the open-weight
  options together where the topic allows, so the post reads as advice rather
  than an advert for one vendor.

**Snapshot as of 2026-09-24** (re-verify before use):

- *Model tiers and API prices, per million tokens input/output.* Anthropic:
  Claude Fable 5.1 $10/$50 (top tier), Claude Opus 5.5 $4/$20, Claude
  Sonnet 5 $2/$10, Claude Haiku 4.5 $1/$5. OpenAI: GPT-6 Astra $10/$50 (top
  tier, 3 Sep), GPT-6 Sol $2/$10 and GPT-6 Luna $0.10/$0.50 (both 22 Sep).
  The two vendors' tiers line up closely, which makes a clean
  like-for-like comparison: the top tier is about 5x mid-tier and up to
  100x the cheapest.
- *Claude Cowork and Projects.* Cowork and chat merged into one Claude app
  in mid-September 2026; Projects and Artifacts are shared across both.
  Cowork runs on web and mobile as well as desktop, with remote sessions in
  beta. The Claude for Small Business plugin adds workflows and connectors
  for Xero, QuickBooks, HubSpot, Shopify, Stripe, Google Workspace and
  Microsoft 365, and asks for approval before anything sends, posts or pays.
- *MCP.* Supported by Claude, ChatGPT, Gemini, Microsoft Copilot and most
  coding tools; official servers exist for HubSpot, Shopify, Stripe, Slack,
  Notion, Google and others. The public MCP Registry lists thousands of
  servers.
- *Open-weight models.* Kimi K3 (weights 27 Jul), DeepSeek-V4.1-Flash (MIT
  licence, 10 Sep) and GLM-5.3 (28 Aug) lead the benchmarks. "Open weight"
  is not the same as "open source": check the licence for commercial-use
  limits.
- *Local models.* Ollama (command line) and LM Studio (graphical app) are
  the two standard tools. A 16GB laptop runs 13B-class models acceptably;
  Apple Silicon Macs are well suited.

**Guardrails on specific topics.**

The model-tiering post (5 Oct) is the one most likely to trip the cost
rule: describe tool costs only, never what Kaizen charges, and no earnings
or savings promises. Check it twice before presenting.

The ID verification topic was already covered on 2026-09-16 from the phishing
angle. The October post is a different piece, "have you actually done it,
here is how, five weeks left", not a rerun of that one.

**When this calendar runs out**, or when a Playbook topic has clearly been
overtaken by events, say so when presenting the draft and propose a
replacement rather than silently substituting one. If Prad is not available,
fall back to the dynamic-topic process for that slot and log the swap.

## Content direction (set by Prad, 2026-09-11)

This supersedes the 2026-09-06 section wherever the two conflict. It keeps that
section's general-small-business audience and hook-first rule, which Prad
restated, and changes the video format underneath them.

**Longer videos, around 60 seconds.** The daily video moves from the ~22s build
to roughly 60s. The existing `render_hybrid.sh` timeline (hook, three points on
the rail, stat card, navy end card) is built for 22s and does not stretch to 60s
on its own: three points over a minute leaves long dead stretches. The 60s cut
needs more beats, and the listicle shape in Prad's own example ("if you have a
business then these are 10 AI tools you should be using") is the natural fit,
roughly 8 to 10 items at about 5s each between the hook and the end card.

**Mix AI generation with b-roll.** The video is no longer a single animated
illustration end to end. It combines generated footage with b-roll cut together
under the typography. Note for anyone reading the history: Prad rejected a
cinematic b-roll treatment on 2026-07-29, and this is a deliberate reversal of
that, not a mistake to correct back. The repo still holds the nine stock clips
from that build in `broll/` plus the deterministic selector
`engine/pick_broll.py`, but that library is generic, unmatched to any given
day's topic, and three of its nine clips are trades-flavoured, which cuts
against the general-business audience. Treat it as a starting point, not the
answer.

**The video summarises the blog post.** The day's article is the source, and the
video is its summary rather than a separate argument built from the same
research. Whatever carries the piece in the blog should carry the video.

**Open a hook.** Unchanged from 2026-09-06 and restated: the first thing on
screen and the first line of every caption is a hook that earns the next three
seconds, and it must be a claim the piece actually supports.

**General business, not trades.** Also unchanged and restated. Trades are an
example at most, never the frame.

**Trending topics decide the subject.** Research what is trending that day and
build from it, rather than treating the trend check as a tiebreak against a
queue row. The queue has been exhausted since 2026-09-06 in any case. Sense-
check every candidate against the Run log so the same ground is not covered
twice, and hold the existing sourcing discipline: a figure that will not verify
gets dropped, as on 08-18, 08-19, 09-02 and 09-10.

**Write like a social media manager, not a report writer.** Every caption is
built for reach and engagement on the platform it is going to, within the voice
and compliance rules that already apply. Those rules do not bend for engagement:
no em dashes, no income or earnings promises, first person plural, concrete
numbers over adjectives, and the uncomfortable statistic still gets named.

**Ask rather than guess.** When the brief is ambiguous, put the question to Prad
in the session instead of picking a direction and building on it.

**Open questions put to Prad on 2026-09-11, answers not yet recorded.** The
2026-09-11 run asked about the 60s timeline structure, where the b-roll should
come from, whether the longer cut carries voiceover, and the Higgsfield credit
budget a 60s daily build implies. Until those answers land here, a run hitting
this section should ask again rather than assume.

## Engagement direction: direct hooks, social-manager mindset (set by Prad, 2026-10-07)

Prad found the titles ambiguous and not attention-grabbing ("6% Reach The Top
Stage" was the example) and asked for something direct and to the point, written
as a social media manager would, with engagement as the goal. This supersedes the
2026-09-26 "biggest number first, everywhere" rule wherever the two conflict.

**What the 90-day data (2026-07-09 to 2026-10-06, Zernio analytics) showed.**
Samples are small and noisy, so treat these as leanings, not laws.

- Hook style, mean views/impressions. Brand-news hooks (a named product plus
  what it did): TikTok 499, LinkedIn 43, Instagram 28. First-person "we" claims:
  TikTok 709 (n=1), Instagram 126 (n=2), LinkedIn 88 (n=3). Number-first hooks:
  TikTok 470, Instagram 18, LinkedIn 17. Number-first is never the best style
  and is the worst on Instagram and LinkedIn.
- The number-first rule started 2026-09-26. Instagram video views before it:
  mean 43, median 16. Since: mean 17, median 8. The three weakest recent reels
  all opened on a bare statistic ("900,000 installs", "£26 BILLION", "395%").
  TikTok did not move (479 to 495).
- Best performers share a shape: plain English, a named thing, a concrete
  consequence. "Canva now builds entire websites from one sentence. Free." (IG
  109), "ChatGPT just turned on ads in 31 more European countries. The UK's had
  them since June, quietly" (TikTok 1,069, best of the quarter), "We've built
  apps for under £100 in tooling" (LinkedIn 196, IG 158).
- Instagram reels are skipped almost immediately: reelsSkipRate 87 to 100% on
  nearly every video. The first two seconds decide everything there.
- Weakest hooks are abstract or concept-led ("transforming stage", "growth gap",
  "approval gate") or need the reader to know what the statistic means.
- Caption length, emoji, question hooks and hashtag count showed no reliable
  effect. Do not spend effort on them. Posting day and time are untested: every
  post goes out at about 07:35 UTC.
- LinkedIn impressions fell month on month (50, 34, 21, 10). That is the page's
  16-follower ceiling, not a copy problem.
- X analytics returned no post data and the X account has 1 follower, so X
  cannot be judged from data yet.
- TikTok photo carousels in July (718 to 753 views) matched or beat the video
  average (about 480). Worth a test on a non-Playbook day.

**The rules from tomorrow.**

1. **Plain-English hook, consequence first.** Say what happened and what it means
   for the reader in one line a stranger understands in two seconds. Pattern:
   named product or party + what it did + why the reader cares ("ChatGPT is
   showing your customers ads. Here is what to do."). A number goes in the hook
   only when it is self-explanatory without context ("AI scams up 395%" works,
   "6% reach the top stage" does not). Otherwise the number moves to the stat
   card or line two.
2. **Blog title = the hook.** Direct and specific, no abstract nouns, no
   "what X means for Y" filler. Test it by asking whether someone scrolling
   would know what the post is about from the title alone.
3. **Covers and the video hook match the title**, in plain words. The video's
   first line has to work with the sound off and in the first two seconds.
4. **Prefer first-person Kaizen claims** where Prad can truthfully stand behind
   them (what we built, tested or would tell a client). Never invent experience.
5. **Name the hook type in the Run log** each day (brand-news, we-claim, number,
   question, other) with the platform results a few days later, so the next
   review has real data.
6. **Review on 2026-10-21.** Pull the same analytics, compare hook types since
   2026-10-08 against the baseline above, and keep, change or drop rules. Use
   that run to test one posting-time change (for example a midday or evening UK
   slot) and one TikTok photo-carousel post.

### Hashtags and posting-time test (approved by Prad, 2026-10-07)

Investigation of the view drop (2026-10-07) found no evidence that hashtags or
posting time caused it. TikTok views were flat while tags per post fell from 14
to 1 to 4, and Instagram weekly views swung from 83 to 6 to 62 on a steady 6 to 8
tags. About 80% of posts went out 07:00 to 09:00 UTC, so time was never tested;
the apparent 21:00 UTC Instagram win (mean 81, n=4) is confounded with the early
August spike weeks. Accounts are healthy, no restrictions. The likelier cause on
Instagram is the first two seconds (reelsSkipRate about 93%, average watch time
about 1.2s) plus abstract or stat-first hooks, on a 44-follower account.

**Hashtags, from 2026-10-08.** Use 3 to 5 broad tags per Instagram and TikTok
caption, chosen from `#aitools`, `#ukbusiness`, `#uksmallbusiness`,
`#smallbusinessuk`, `#aiforbusiness`. Drop `#kaizenai`, `#businessgrowth` and
`#uktrades` (each did worse on Instagram with the tag than without, small
samples). LinkedIn and X stay as they are (LinkedIn carries no hashtags).

**Posting-time test, 2026-10-08 to 2026-10-21.** Instagram and TikTok only. Blog,
Google Business, X and LinkedIn publish on approval as before, so the test stays
clean. After Prad approves, schedule the Instagram and TikTok posts instead of
publishing now, rotating three UK-time slots by day of the month (day mod 3):

| Day of month mod 3 | Slot (UK) | UTC while BST (to 25 Oct) |
|---|---|---|
| 0 | 08:30 (control, as before) | 07:30 |
| 1 | 12:30 | 11:30 |
| 2 | 19:30 | 18:30 |

Rules for the test: use `scheduled_for` (or `schedule_minutes`) on `posts_create`
or `posts_create_post`, always with `account_id`; keep the hook style the same
type across slots, and log the slot, hook type and platform in the Run log. A
scheduled post cannot be verified a minute later, so check yesterday's scheduled
Instagram and TikTok posts with `posts_get_post` at the start of the next run and
report any failure to Prad straight away. Clocks go back on 25 October: after
that the UTC offset drops by one hour, so recompute the UTC times. On 2026-10-21
pull `analytics_get_analytics` for both platforms, compare views by slot (expect
small samples, about 4 to 5 posts per slot), and say plainly whether anything
beat the control before changing the default time.

## Topic direction: eye-catching and useful, no legislation (set by Prad, 2026-10-15)

Prad rejected the 2026-10-15 Companies House ID verification draft as "very uninteresting". From now on, including Playbook days: choose cutting-edge, eye-catching topics, such as new models and tools and concrete use cases for specific models, or anything a reader can take something away from. Avoid legislation, registration, compliance and deadline topics. This overrides the calendar rows for Companies House (15 Oct) and other deadline-led posts, and the dated spine entries for the 18 November Companies House deadline, MTD and the 2 December EU AI Act watermarking rule. Budget day (28 and 29 October) is the one dated item to put to Prad before building rather than assume.

## Case study Fridays (proposed by Prad, 2026-10-15, starting 2026-10-16)

One real Kaizen case study every Friday, replacing the dynamic topic on that day. Proposed order: (1) this daily content routine, (2) 18 Upway project designer, (3) personal estate agent full brand build, (4) Worktop-Compare price calculator, (5) Kati social media poster, (6) A Walsh Electrical website. The order was set in the 2026-10-15 session (routine first, because its facts are already in this file's Run log).

Hard rules for case studies: only facts, numbers, timelines and quotes Prad has supplied or confirmed in writing. Never invent results, client quotes or time savings, per the presenter and voice rules. Name a client only once Prad confirms they agreed to it. Strip addresses, postcodes and third-party names (architects, suppliers) from screenshots and copy unless Prad clears them. Cost claims are tool costs only. Prad fills in the inputs in the artifact https://claude.ai/artifact/65vUJB3MMP9QQmKY1NeaTd (read them with `ArtifactData` action `list`, collection `answers`; one document per project: `decisions`, `routine`, `upway`, `estate`, `worktop`, `kati`, `walsh`). If the inputs for that Friday's case study are not there, in `case-studies/<slug>.md`, or recorded here, do not draft from guesswork: ask Prad in the session for the missing items and stop. Decisions recorded 2026-10-15 from the inputs table: case studies DO go to LinkedIn on Fridays (personal profile, then reshared from the Kaizen page, same as Playbook posts); format is both the carousel (PDF for LinkedIn) and a video cut for Instagram and TikTok; the running order above stands. Prad also asked to move the Thursday Playbook carousel to Wednesday, making the LinkedIn days Monday, Wednesday and Friday. Confirmed by Prad 2026-10-16: Wednesday's Reactive slot moves to Thursday. From 2026-10-19 Wednesday is a Playbook day (LinkedIn personal profile plus Kaizen reshare), Thursday is the Reactive dynamic-topic day (no LinkedIn post on Thursdays, confirmed by Prad 2026-10-16), Friday is a case study. LinkedIn days: Monday, Wednesday, Friday. Prad also confirmed the 2026-10-15 Instagram post published normally despite the jsDelivr 500. Keep client details from the inputs table out of this repository: it is public (jsDelivr serves it), so read the inputs from the artifact at run time instead of copying them here.

## How-to series for LinkedIn Mondays and Wednesdays (set by Prad, 2026-10-21)

Prad judged the 2026-10-21 open-weight cost post (news plus a data-risk angle) as weak on engagement and said people want information they can act on. This supersedes the LinkedIn "point of view first, news relay" guidance and the Monday/Wednesday Playbook topic calendar wherever they conflict. The 2026-10-15 "no legislation, compliance or deadline topics" direction stands.

**Scope (confirmed by Prad).**
- **Monday and Wednesday** LinkedIn posts (carousel PDF to Prad's personal profile, Kaizen page reshare, as before) become the how-to series below.
- **Friday stays a case study day.** Thursday stays the Reactive day with no LinkedIn post.
- **Instagram, TikTok and X keep posting daily**, and on Monday and Wednesday they carry the same how-to carousel video, with the blog post as the long-form version.

**Audience.** Assume beginner to intermediate: not AI-savvy, running a small business. Keep the subject simple and tie it to a day-to-day task, as if we were sitting next to them helping. No jargon without a one-line plain explanation.

**Post shape.**
1. Hook is an outcome the reader gets ("Set up one Claude Project and stop re-explaining your business every morning"). Not a statistic, not news.
2. One step per slide, with the exact words to click, type or paste. Every post carries at least one copy-paste prompt and ends on a question.
3. Use real screenshots wherever they make a step easier to follow. Prad supplies them or confirms the ones used. Crop or blur anything private (client names, email addresses, account details) and never use a screenshot of someone else's account.
4. No safety, risk or compliance framing as the main angle. One short "one thing to watch" line at most.
5. Links stay in the first comment. Blog title is the how-to promise in plain words.

**Accuracy rule.** The Claude app cannot be operated from the routine, so steps from third-party guides disagree on plan limits (Projects free or paid, Gmail connector read-only or not). Only publish steps Prad has confirmed on his own account or that were checked against Anthropic's own help pages on the day, and say so when presenting the draft. If a step cannot be verified, ask Prad rather than guess.

**First series (Prad approved the topics 2026-10-21; first post is Projects).**
1. Claude Projects: how to set one up (custom instructions, knowledge files, one project per job) and what you get from it.
2. Connecting tools: the three connections a small business gets most from (Gmail, Calendar, Drive), with something each one can build. Do not cover the safety side.
3. Our own stack: how Kaizen runs its social posting with connected tools. Confirmed by Prad 2026-10-21 as accurate and in use: Claude, Zernio, n8n, Higgsfield, Gemini, GitHub, Google Sheets, Google Business. Show each tool's job, what it produced and where a human approves. Facts only as already confirmed for the 2026-10-16 case study (about £58 a month in tools, over 7 hours a week saved, built in one day).
4. A pack of copy-paste prompts built around real small-business jobs (quotes, follow-ups, product descriptions).
5. Claude for Small Business: what it connects to and how to start. Verify the May 2026 launch details against Anthropic first.

**Measurement.** Track saves, comments and impressions per LinkedIn post via `analytics_get_analytics` and log them in the Run log a few days later. Baseline: LinkedIn impressions of about 10 to 50 and almost no comments. Review after two weeks (about 2026-11-04) and keep, change or drop.

**Open item.** Budget day (28 October, a Wednesday) is still the one dated topic to put to Prad before building.

## Benefits framing: say what it could do for the reader (set by Prad, 2026-10-23)

Prad judged the 2026-10-23 case study as too negative on benefits ("what we are not claiming", "no saving claimed yet") and asked for future posts to give an idea of the potential savings or benefits. He is not asking for made-up results, and said we do not need to cover ourselves too much. So, from the next run:

- Lead with what the reader could gain: potential time or cost saved, fewer surprises, a better outcome. Use sourced figures, ranges and worked examples ("if X costs Y, a Z per cent contingency is about W"), clearly framed as potential or illustrative.
- Keep the guardrails that protect accuracy: never invent a result, client quote or number we cannot source or derive; keep the working visible ("on these assumptions"); cost claims are still tool costs only; no income or earnings promises.
- Drop the defensive habit: no standalone "what we are not claiming" section, no repeating "no saving claimed yet" in the hook or in every caption. One short plain-English qualifier where a figure is an estimate is enough. Case study posts still report confirmed facts only, but frame them by what they make possible.

## Next-day topic request: Claude Duet (set by Prad, 2026-10-26)

Prad asked for Tuesday 27 October's post to be about Claude Duet, to get ahead of a UK arrival even though it may not be available in the UK yet. Use it as the day's topic instead of researching a fresh one. The 2026-10-22 post ("Claude Now Messages You First. What UK Small Businesses Can Do Before It Arrives") already covered the launch, so do not retell it: read that draft and Run log entry first and take a new angle (for example a concrete "get ready now" how-to, what to set up so a proactive assistant is useful on day one, or whatever has changed since). Re-verify on the day, by web search, the current status: availability and any UK or waitlist news, plans, and what it can do. If it is still US-only, say so plainly in the hook or first line and do not imply UK readers can use it today. Tuesday means no LinkedIn post. The posting rules, voice rules and benefits framing above still apply.

## Name the tool in the headline (set by Prad, 2026-10-26)

When a post is about a particular tool, put the tool's name in the headline and make it obvious, followed by the hook for why someone should read it. Pattern: "Claude Duet: what small businesses can do with it" or "Claude Duet: an intro to what is possible". This applies to the blog title, both covers, the video hook and the first line of every caption. It refines the 2026-10-07 plain-English-hook rule rather than replacing it: name first, then the reason to care. Check the exact product name against the vendor's own wording on the day (Prad's example said "Duo", the product is Claude Duet, so use Duet). For 2026-10-27 the headline should be along the lines of "Claude Duet: ..." with the hook after the colon, and say plainly if it is not yet in the UK.

## Cartoon avatar explainer format (trial, requested by Prad 2026-10-28)

Prad asked for a more infographic, UGC-style explainer fronted by a cartoon avatar of himself, drafted on 2026-10-28 for a possible run on 2026-10-29. This is a deliberate change to the presenter rules above: Prad supplied two photos of himself and asked for himself as the reference, so the cartoon is meant to look like him. It is a flat vector cartoon, never a photoreal or voiced likeness, and it presents advice only (no invented testimonials or experience, per the hard limits above). The photos reached the session as chat attachments, which the image tools cannot read, so the first version was built from a written description (late thirties, warm brown skin, dark hair brushed up and swept to one side, thick dark eyebrows, clean-shaven, wide smile, navy blazer over a white crew-neck tee). If Prad wants a closer likeness he should upload the photo to Higgsfield or commit it to the repo.

Assets: cutout poses in `brand/avatar/prad-cartoon-{point,three,thumbs,shrug}.png` (one Gemini-free `gpt_image_2_5` pose sheet, 2 variants, about 2 credits). The `explain` slide type in `engine/carousel_html.py` renders title, an infographic panel (rows with an optional "Asks you first" pill, or one big stat), the avatar and a speech bubble; slides take `dur` seconds. Render with `render_carousel_video.sh` at 1080x1350. Silent, so the type carries the argument. Format test: `drafts/2026-10-28-avatar-format-test-video.json`, `video/2026-10-28-avatar-format-test-r2.mp4` (30s, not published). Voiced and animated test (2026-10-28, Prad approved 100 to 150 credits and chose the preset voice Cillian, `d8ba9f14-8a24-44db-932b-99e16c45bd32`; his ElevenLabs clone cannot be pulled into the session): script in `drafts/2026-10-28-avatar-voiced-base.json`, one `seed_audio` line per slide (about 0.6 credits each; it can rate-limit with a 429, retry one at a time), then one `wan2_7` clip per avatar slide (1:1, 720p, `start_image` = flat-background still from `brand/avatar/src/`, `audio_references` = the voice job id, duration = audio length rounded up, 12 credits per 8s; decline the "IN THE DARK" preset with `declined_preset_id`). Clips come back 960x960 with the voice already in the audio track. Render the base with no `avatar` keys, give each slide a `dur` of clip length plus about 0.4s, then `engine/composite_avatar.py spec.json` colour-keys the flat background and lays clips and audio over the render. Result: `video/2026-10-28-avatar-voiced-test.mp4` (56s). Prad found the first voiced cut too slow, so a 1.25x version (44s) was made with no extra credits: speed each Wan clip and its audio together (`setpts=PTS/1.25` with `atempo=1.25`, trim to the end of speech first) so lip-sync stays matched, then re-time the slide `dur` values and re-composite (`drafts/2026-10-28-avatar-voiced-fast-spec.json`, `video/2026-10-28-avatar-voiced-fast.mp4`). Second version (2026-10-28 evening): Prad chose the new semi-realistic sheet made from his photo (Higgsfield job `448e4222-0ff9-4e00-a347-c3189ae36b22`, stills in `brand/avatar/v2/`), liked the 1.25x speed, and asked for a topic that gives the end client more value: "Claude: write the late payment chaser you keep putting off" (a copy-paste prompt, a 3 step reminder ladder, an illustrative 8 hours a year). Wan clips for the 3:4 stills come back 828x1112; the key colour is `0xA0BACF`, `scale` 0.6 in `engine/composite_avatar.py`. Config `drafts/2026-10-29-avatar-late-payment-video.json` (new `prompt` panel type in `engine/carousel_html.py`), spec `drafts/2026-10-29-avatar-late-payment-spec.json`, result `video/2026-10-29-avatar-late-payment.mp4` (43s). Trim each clip to speech end plus 0.4s BEFORE speeding it up (put `-t` before `-i`). Prad rejected the late-payment topic as underwhelming too ("showcase something that genuinely saves a lot of time/money"); after a research pass he chose missed calls and AI receptionists: draft `2026-10-29-missed-calls-ai-receptionist` (blog, captions, covers, avatar video 46s; BT/Censuswide 67% and £3.7bn, BT AI Receptionist launched 1 Oct, Payscale £19,000, vendor-guide £150 to £500 a month). Topic bar from here: the post must show a big, sourced time or money saving the reader can act on. Status: awaiting Prad's verdict before it replaces a daily build.

## Next-day topic request: choosing a Claude model (set by Prad, 2026-11-11, for Thursday 2026-11-12)

Prad asked for the 2026-11-12 post to be built from Claude's own LinkedIn post of 2026-11-11 14:30 UTC (https://www.linkedin.com/posts/claude_heres-how-to-choose-between-the-available-activity-7526290254320840705-xNtX, shared as https://lnkd.in/p/ekHAUDgw). Use it as the day's topic instead of researching a fresh one. The session cannot open lnkd.in or linkedin.com directly; the post text was pulled through the n8n media-fetch workflow `T89V0h08JMpWkCE5` (body `{ url }`, decode `fileBase64`, read the og:description / ld+json `articleBody`). Its text, verbatim apart from the em dash replaced here:

> Here's how to choose between the available Claude models. In general, use Opus 5.5 as your daily driver for coding and knowledge work. Switch to Sonnet 5.5 if you want faster replies and more runway with your usage. For your most ambitious, open-ended technical and research work, reach for Fable 5.2. If you're building on the API, Haiku 5.5 is our fastest and lightest model for high-volume work behind the scenes. These are rough guidelines, not rules: the best model is the one that fits the way you work.

How to build it: name the tool first ("Claude: which model to use for which job" or similar), and translate Anthropic's guidance into small-business jobs (quotes and emails, a long document or contract read-through, a big research question, bulk work behind an automation), with the trade-off named each time (speed and usage limits vs depth). Credit Claude's post as the source and link it. Do not retread the 2026-10-05 model-tiering post (API token prices); this one is about picking the model in the Claude app day to day. Re-verify on the day, by web search, the current model names, which plans can use which model, and anything about usage limits, before writing a claim about them. Thursday is the Reactive slot: no LinkedIn post. Voice, benefits and cost rules apply as usual (tool costs only, no savings promises).

**Format for 2026-11-12 (Prad, 2026-11-11): a single image, no carousel and no video.** Recreate Claude's graphic in Kaizen's own style. The original is saved at `drafts/reference/2026-11-12-claude-models-original.jpg`: a transit-map infographic titled "Which Claude model should you use?", with four coloured lines (Fable, Opus, Sonnet, Haiku) leaving a station, each ending in a model name and one line ("Fable 5.2, the most capable model for long-horizon work"; "Opus 5.5, a good place to start for everyday work and coding"; "Sonnet 5.5, strong on most tasks, and easy on your usage"; "Haiku 5.5, the fastest model for high-volume work and subagents") and two arrow notes ("If the work is ambitious and open-ended" to Fable; "If Opus is breezing through your work" to Sonnet). Rebuild it as our own design, not a copy: Kaizen palette (navy, electric blue, teal, alert red on the light paper), Space Grotesk and Inter, the K logo, and the small-business framing (which model for which everyday job). Keep the transit-map idea only if it reads as ours. Every word is real typography, so build it in HTML with Playwright (as `render_cover.sh` does), not with Gemini. Credit "Source: Claude on LinkedIn". Render it at 1080x1350 (4:5) for Instagram, X and a TikTok photo post (check Zernio supports a TikTok photo post; if not, say so and ask Prad), and make a 3:2 version or a Gemini 3:2 cover for the blog and Google Business. Show the image to Prad before publishing, like any other draft.

## Next-but-one topic request: "Do you actually need Docker?" (set by Prad, 2026-11-11, for Friday 2026-11-13)

Prad supplied a detailed brief: `drafts/2026-11-13-docker-brief.md` (verbatim). Use it as the topic for Friday 2026-11-13, in place of that Friday's case study. Follow the brief's content order, core message, one-question rule, caveats and accuracy guardrails exactly. Where the brief conflicts with this runbook, the brief wins for this post (Prad wrote it), except the voice rules, which always apply: no em dashes (the brief's own title has one, so write it as "Do you actually need Docker? A vibe coder's guide"), British spelling. Specific calls, made 2026-11-11, which Prad can override in the session:

- **Audience shift:** vibe coders, not general small-business owners. Run it as written; it is a deliberate one-off.
- **LinkedIn** (Friday is a LinkedIn day, personal profile): the brief's 1,200 to 1,800 characters overrides the 600 to 1,100 rule for this post. No links in the body, no hashtags on LinkedIn (the runbook's LinkedIn rule), end on one of the brief's two CTAs as a question.
- **Format:** the brief's carousel option (7 to 9 slides, one idea each, the toy-brick lunchbox as the visual theme): PDF for LinkedIn, the carousel video for Instagram and TikTok, the blog as the long form. Ask Prad at draft time whether he wants the carousel or a text/single-image LinkedIn post, given 2026-11-11 (do not decide silently).
- **LEGO is a trademark:** keep the analogy in the words if Prad wants ("a LEGO castle"), but draw generic toy bricks in any illustration, no LEGO logo or studs pattern that copies the brand.
- **X:** the brief asks for a 6 to 8 post thread. Check whether Zernio supports threads for X before writing one; if it does not, post the single sharpest line (hook plus the one-question rule plus link) and say so.
- **Hashtags:** Instagram and TikTok use 3 to 5, mixing the brief's (#VibeCoding, #AIcoding, #Docker) with the house list; drop #KaizenAI, which tested badly (see the hashtag section).
- **Accuracy:** re-verify on the day that Supabase's local development setup still uses Docker, and that Docker Desktop's memory use is still in the "a few GB" range, before stating either. Service page: `/build/`.

## HyperFrames trial for videos (set by Prad, 2026-11-12)

Prad installed HyperFrames (HeyGen's HTML-to-video framework, the `anthropic-skills:hyperframes` skill plus the `hyperframes` npm CLI) and asked to trial it on two pieces: an animated 9:16 version of the 2026-11-12 Claude models infographic (built that day, not published) and the Friday 2026-11-13 Docker video. It sits alongside the Framer Motion engine in `engine/`, not in place of it yet. If the trial holds up, Prad decides whether it replaces `render_slides.sh` / `render_checklist.sh` / `render_carousel_video.sh`.

**Why it is worth trying:** each video is a project Prad can open and edit himself in the HyperFrames desktop app (copy, colours, timing) instead of asking for a re-render; it has a built-in `check` (lint, layout, contrast, motion and craft rules such as a 28px type floor and no 3s+ dead stretches) and `snapshot` review; it renders fast (30s of 1080x1920 in about 30s in the routine container). The house rules still apply: every word is real typography, Kaizen palette, Space Grotesk and Inter, the K mark, no AI lettering, no Higgsfield credits. HeyGen avatar or presenter features cost money and are not used unless Prad asks.

**Setup each session** (verified 2026-11-12): invoke the `anthropic-skills:hyperframes` skill, which clones `github.com/heygen-com/hyperframes` into `~/hyperframes-src` for its reference files (read `skills/hyperframes/references/types/vertical.md`, `format.md`, `motion.md`). CLI via `npx hyperframes` (0.9.38 on 2026-11-12, works in the container; Chromium's background calls to google.com are refused by the proxy and do not matter). `npx hyperframes usage --json` returns "unknown" here.

**Where projects live:** `hyperframes/<slug>/` in this repo (one folder per video; `hyperframes/.gitignore` keeps `.hyperframes/` and `renders/` out). Create with `npx hyperframes init hyperframes/<slug> --skip-skills --skill=hyperframes`. The reference build to copy from is `hyperframes/claude-which-model/` (root `index.html` with three scene files in `compositions/`: hook, a stacked build, navy outro; voiceover as one `<audio>` per line).

**Gotchas found in the pilot:**
- Fonts: Space Grotesk is not bundled. Copy `engine/fonts/*.woff2` to `assets/fonts/` and declare `@font-face`; declare Inter under its own family name ("Kaizen Inter") so the bundled Inter (400/700/900 only) does not shadow our 600/800 weights.
- Logo: use `engine/brand/logo_small.png` (the K mark). `engine/brand/logo.png` is the KAIZEN wordmark and reads as a smudge at 96px.
- Every voiceover `<audio>` needs `data-duration` (its length), or lint reads each line as running to the end of the video and warns about overlapping audio.
- `npx hyperframes check --json` returns sections `lint`, `runtime`, `layout`, `motion`, `contrast`, `craft`, `audio`; `ok: true` still allows warnings, so read every section. Fixed in the pilot: teal `#0FA47E` text on paper fails contrast (use `#0B8F6C`), white on a `#13A981` pill fails (use `#0E8F6B`), chips and small lines under 28px, and 3s+ holds (bring a card's lines in as the narrator says them).
- 9:16 layout: words only between y=168 and y=1330, nothing readable under the right-hand action rail (keep text left of about x=930); frame 0 must already show the whole hook line (it is the thumbnail).
- Snapshot with `npx hyperframes snapshot --at <t,...>` and look at the contact sheet before rendering. Render with `npx hyperframes render`, copy the MP4 to `video/YYYY-MM-DD-slug.mp4` and serve it from the version-less jsDelivr URL as usual.
- Voiceover: Archer via n8n `GNMQMEEZIAUxGuer` as before; trim leading and trailing silence and apply `atempo=1.15` with ffmpeg, then time each line with `data-start`. No music source is available here (no HeyGen sign-in), so beds stay off. Check loudness after render with ffmpeg `ebur128` (the pilot measured -15.4 LUFS).
- The Studio preview (`npx hyperframes preview`) runs inside the cloud container and Prad cannot reach it. Instead, tell him the project folder is in the repo: he can pull it and open it in the HyperFrames desktop app (`npx hyperframes open hyperframes/<slug>`). If he edits it there, run `npx hyperframes catch-up hyperframes/<slug>` before changing it again.

**Friday 2026-11-13 (Docker post):** build the Instagram and TikTok video in HyperFrames instead of `render_carousel_video.sh`, from the same slides as the carousel, using the pilot project as the template (hook, one scene per idea, the one-question rule as the payoff, navy outro), with the Archer voiceover. The LinkedIn PDF still comes from `render_carousel.sh` if Prad picks the carousel. If HyperFrames fails, fall back to `render_carousel_video.sh` and say so; do not block the post. Show Prad the HyperFrames cut with the drafts and say it is the trial format. Log in the Run log how long the build took and anything that broke.

## Topic request: Claude's new office-style apps (set by Prad, 2026-11-13, for Tuesday 2026-11-17)

Prad asked for Tuesday 17 November's post (not Monday's) to cover Anthropic's new Claude workplace products, which he sees as Claude's answer to the office suite and Google Meet. Use it as the day's topic instead of researching a fresh one. What a 2026-11-13 search turned up (secondary sources only, re-verify every point on the day against Anthropic's own announcement): on 10 November Anthropic put **Claude Sheets** (multi-tab spreadsheets with formulas, Excel export, a Google Workspace plugin) and **Claude Whiteboards** (a canvas that turns ideas into action items) into beta on paid plans across web, desktop and mobile, and made **Claude Data** (formerly Dashboards) generally available. **Claude Meetings** is reported as a live Google Meet agent that turns the discussion into action items before the call ends, but sources disagree on whether it has launched or is still "forthcoming", so confirm its status and UK availability before saying anything about it. Prad called it "Claude videos"; the product name appears to be Claude Meetings, so check the vendor's exact wording (name-the-tool rule). Reported plan defaults: on for Team, off by default on Enterprise for Sheets and Whiteboards.

How to build it: name the tools in the headline ("Claude Sheets, Whiteboards and Meetings: ..." or similar, with the hook after the colon), frame it for a small-business owner (what each one could replace or speed up in a normal week, against Excel or Google Sheets, a whiteboard tool, and meeting notes), name the trade-offs (beta, paid plans only, whether it is in the UK yet, what it does not replace), and keep cost claims to published plan prices. Do not retread the 2026-11-12 "which model for which job" post. Tuesday means no LinkedIn post. Voice, benefits-framing and accuracy rules apply as usual, and the HyperFrames video format can be used again if Prad has not said otherwise.

## Next-day post: reuse the CV website post (set by Prad, 2026-11-18, for Thursday 2026-11-19)

Prad said "in terms of tomorrow's post just use today's post for tomorrow". Do not research or build a new topic on 2026-11-19. Reuse the 2026-11-18 CV website post (`drafts/2026-11-18-cv-website-*`, video `video/2026-11-18-cv-website-r5.mp4`, carousel `doc/2026-11-18-cv-website-r3.pdf`). The blog and Google Business post are already live, so do not run the n8n publisher again. The obvious use is the part that did not go out on 11-18: the LinkedIn document carousel (Prad wanted video and carousel, LinkedIn cannot mix a video and a document in one post, so 11-18 went out as video only). Exact reuse per platform is not settled: at draft time propose the carousel on LinkedIn (personal profile) and ask Prad whether Instagram, TikTok and X should get anything (for example the carousel as a TikTok photo post or the 4:5 cover with a new caption), then wait for his go. Write fresh captions with new openers; Zernio's 24-hour dedup hashes content plus media, so identical captions with the same video would be refused or duplicated.

## Saturday 2026-11-21: post already scheduled (set by Prad, 2026-11-20)

Prad asked on 2026-11-20 for Saturday's post to be a showcase of the Hampden Road land sales site artifact (https://claude.ai/artifact/XAneXwjTka58CWE64gxuVq: a visual sales page, CGIs and 360° room tours for a plot with planning for three houses), built and scheduled the day before so it fires first thing. **Do not research or build a new topic on 2026-11-21.** The video (`video/2026-11-21-hampden-road-sales-site-r2.mp4`, 44.7s, Archer voiceover) is scheduled in Zernio for 08:30 UTC: Instagram `6b005587e4bc053f06860d29`, TikTok `6b00558b606b78c1b502b83c`, X `6b00558d157f1a179e8bfc27`. Saturday has no LinkedIn post, and no blog or Google Business post was requested. The 2026-11-21 run should: wait until after 08:31 UTC, check each of the three posts with `posts_get_post` via `call_tool`, report any failure to Prad straight away, and append a one-line Run log entry. Address, guide price and the agent's name are kept out of the copy and the frames until Prad clears them.

## Friday 2026-11-27 case study: Self Assessment reminder tool (set by Prad, 2026-11-23)

Prad asked for Friday 27 November's case study to be the email reminder program Kaizen built for an accounting firm client: artifact https://claude.ai/artifact/W26wCYDNnnnE7w8tnkfhsX ("Tax return paperwork reminders"). Use it instead of the next case study in the running order. The firm has no clients loaded yet, so Prad asked for **made-up demo accounts** for the video, **company names blurred**, and a **talk-through of the process**. The firm's name appears in the artifact; keep it out of this public repository and out of all copy and frames until Prad confirms it can be named (he named it in the session but did not say it could be public).

What the tool does (read from the artifact on 2026-11-23; re-read it with the Artifact tool on the day):
- A ledger of Self Assessment clients for the 2025/26 tax year, HMRC deadline 31 January 2027. Summary tiles: clients, paperwork received (with a progress bar), still outstanding, days to deadline.
- Each client has a frequency (every 3 days, weekly, fortnightly, every 3 weeks, monthly), a first-reminder date, an optional "paperwork due by" date, a "still waiting for" list (for example P60) that is written into their email, and Received / Paused ticks. Clients can be pasted straight from Excel.
- Reminders tighten automatically as the deadline nears: no more than a week apart from 31 days out, every 2 days from 10 days out, and the wording switches from Standard to Urgent at 21 days and to Overdue after the deadline. The Urgent and Overdue emails mention HMRC's automatic £100 late filing penalty. Weekends are skipped by default, with a catch-up on Monday, and there is an optional cap on the number of reminders.
- A "Due today" tab and one button, "Send today's reminders" (or an automatic daily run at about 9:00). Emails go out through Gmail, Zernio (Outlook, IMAP or Gmail) or an n8n daily run, with optional BCC, a summary email after each run, and a Sent log. Optional open tracking, which carries a PECR consent note.
- Test mode (on by default) sends at most 5 sample emails to a test address and records nothing against clients.

How to capture it without touching real data: the page reads `window.claude.use('db' | 'mcp' | 'user')`. Save the HTML from an Artifact read, serve it locally, and inject a stub `window.claude` before the page script runs: a `db` whose `collection('clients')` and `collection('log')` support `onSnapshot`, `get`, `add`, `doc().update/set/collection()`, seeded with about 8 to 10 fake clients (invented names and `@example.com` addresses, a spread of states: received, due today, waiting, paused, one past its due-by date), and an `mcp` stub that only records calls and never reaches Gmail or Zernio. Fix the page clock to a date that shows the escalation well (for example about 20 days before 31 January, so the Urgent wording is live). Record with Playwright at 2x as for Hampden Road, then blur the client-name and email columns (and the firm name in the header, the Settings sender name and the signature) with a ffmpeg boxblur or by overriding the text in the stub. Label the demo data on screen ("Demo data") so nobody reads it as a real client list. Never press Send against the real artifact.

Talk-through (Archer voiceover, n8n TTS, atempo 1.15, under 20 MB for jsDelivr), suggested beats: the problem (chasing paperwork every January); the ledger and tiles; adding clients from Excel; the escalation rules; the three email wordings with a preview; one press of Send (in the stub) and the Sent log; test mode; close with the Kaizen end card. Format: the video for LinkedIn (personal profile), Instagram and TikTok, a 4:5 cover for X and the reel covers, blog and Google Business as usual. Hard rules from the case-study section apply: no invented results, time savings or client quotes (the firm has no clients on it yet, so say so plainly); benefits framing allowed as clearly labelled illustrative arithmetic; the £100 penalty and 31 January deadline are HMRC facts to source. Service page: `/automate/`.

Answered by Prad, 2026-11-23: (1) **blur the firm's name everywhere** (header, Settings sender name, email signature, and never in copy); (2) **built in 2 hours** (it is a Claude artifact, so "built with Claude in 2 hours"); (3) **LinkedIn gets the video, not a carousel** (personal profile; no carousel PDF needed, though the blog still needs its 3:2 cover). Not yet live with clients, per Prad ("there aren't any clients at the moment"), so no results, usage or savings claims. Still to confirm at draft time: whether to reshare from the Kaizen page.

## Next-day video: clone the "internal AI is a mess" premise (set by Prad, 2026-12-02, for Thursday 2026-12-03)

Prad asked for tomorrow's video to clone the premise of David Zedan's YouTube Short "How Companies Actually Build Internal AI (It's a Mess)" (https://youtube.com/shorts/8YtMkhF-6fM, posted about 30 Nov 2026). Use it as the day's topic instead of researching a fresh one. The session cannot play YouTube (the n8n fetch returned only the oEmbed title), so the premise below comes from search summaries, not the video itself: **wiring a chatbot up is the easy part; making it reliable is a stack of seven layers**, roughly (1) a system prompt that fixes its identity, (2) RAG over your own documents to cut made-up answers, (3) tool calling so it can act, (4) role-based access so people only see what they should, (5) guardrails and personal-data redaction against prompt injection, (6) caching and model routing to control cost, (7) observability and evals to prove it works.

**Clone the premise, not the video.** Write our own script, visuals and wording; never reuse his lines, footage or thumbnail, and do not name or tag him unless Prad asks. His version is aimed at engineers; ours is for a small business owner, so translate every layer into a plain-English job they can do with tools they already have, for example: (1) custom instructions in a Claude Project or ChatGPT custom GPT; (2) upload your price list, FAQs and policies as knowledge files so it stops guessing; (3) connectors to Gmail, Calendar, Drive (Prad confirmed Gmail and Calendar work on his UK Claude plan, 2026-12-01); (4) shared projects and who gets access; (5) keep customer personal data out of public chatbots, check before it sends anything; (6) a cheaper model for routine jobs; (7) test it with ten real customer questions before you trust it. Re-verify every product name and plan detail on the day.

**Hook (READ FIRST rule applies):** lead with the consequence and a payoff, tool named where there is one, along the lines of "Your AI assistant is 10% done. These 7 layers make it actually work" or "Why your AI gives wrong answers, and the 7 fixes". Pick one that passes the scroll test; a claim Kaizen can stand behind ("this is the stack we build for clients") is fine as long as nothing invented is claimed. Payoff figures must be sourced or labelled illustrative.

**Already built (2026-12-02 evening, at Prad's request "Can we make it now"):** `drafts/2026-12-03-ai-assistant-7-layers*` (blog, captions, cover configs), `image/2026-12-03-ai-assistant-7-layers-{3x2,4x5}.jpg`, `video/2026-12-03-ai-assistant-7-layers.mp4` (44.5s, Archer Conversational n8n 55882, HyperFrames project `hyperframes/ai-assistant-7-layers/`), all URLs validated. The 2026-12-03 run must NOT rebuild it: check `posts_list` first (Prad may have had it published or scheduled from the 12-02 session), and if it has not gone out, present these drafts for a live approval and publish them.

**Format:** Thursday is the Reactive day, no LinkedIn post. Build a voiced HyperFrames video (Archer Conversational `Fahco4VZzobUeiPqni1S`, `eleven_v3`, no stretch beyond 1.05x) with seven quick beats, one per layer, plus hook and end card, for Instagram, TikTok and X (X gets the 4:5 cover); blog (the seven layers as H2s) and Google Business as usual; service `/build/`. Present for approval as normal before anything publishes.

## Thursday 2026-12-24: Christmas message instead of a topic post (set by Prad, 2026-12-23)

Prad asked for a Christmas message, "something fun and lively that really exudes Christmas" that "still kind of has our branding and keeps us front of mind", and moved it from the 25th to the 24th "because it's the last working day for most people". **Do not research or build a normal topic on 2026-12-24.** It is being built in the 2026-12-23 session (`*2026-12-24-christmas-message*`): a rhyming "'Twas the day before Christmas" video starring Kai in a Santa hat (the hat is an overlay, Kai himself is unchanged). The 2026-12-24 run should first check `posts_list`, because it may already be scheduled or published from the 12-23 session. If it is, verify it and log it; if not, present it for a live approval. No how-to angle, prompt or sales pitch in it.

## Business details

Kaizen AI Consulting, 85 Great Portland Street, London. Phone 020 3432 0345,
info@kaizenaiconsulting.com, kaizenaiconsulting.com. UK AI consultancy working
with founders, small businesses and trades on AI builds and automations.
Standing offers: a free 30 minute strategy call, and a free 30 minute AI audit
for the automations audience.

## Known constraints

The session can reach GitHub, npm, PyPI and the open web. It cannot reach
kaizenaiconsulting.com, n8n cloud, calendly.com, jsDelivr, the Higgsfield CDN,
the Higgsfield upload host or the Zernio upload host. Note that Zernio's own
servers can reach jsDelivr even though the session cannot, which is why the
video URL works. Every design decision above follows from these limits. MCP
connector traffic routes through Anthropic's servers rather than the session
network, so the n8n, Zernio, Google Drive and Higgsfield connectors work
regardless of the environment's allowlist. `WebFetch` on arbitrary article
URLs is blocked by the egress proxy even though plain web search works; use
`WebSearch` for research and accept its synthesized snippets with citations
rather than trying to fetch the source pages directly.

The Claude Code routine's container does not ship `ffmpeg`, `ffprobe` or
ImageMagick's `convert` by default, all of which the render engine needs.
`apt-get install ffmpeg` can fail on unrelated broken mirror packages (run
`apt-get update` first, which usually fixes it); if it still fails, `pip3
install imageio-ffmpeg` gets a static ffmpeg binary
(`python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"`)
that can be symlinked to `/usr/local/bin/ffmpeg`. `pick_text_style.py` needs
real `ffprobe` far less than it needs `convert` (ImageMagick); `apt-get
install imagemagick` after `apt-get update` is the reliable path. Check for
all three with `which` at the start of the render steps so this is not
rediscovered mid-run.

Media the session cannot fetch directly (Gemini images, Higgsfield clips)
comes in through n8n as base64: the image generator returns its own output,
and the media fetch workflow `T89V0h08JMpWkCE5` downloads any public URL and
hands it over.

## Run log

- 2026-07-28 — pipeline built. Engine, publisher workflow and scheduled task
  in place. Old n8n workflow `FqST9Ii9A9JWEOGB` retired.
- 2026-07-28 — dry run, sheet row 290. Draft stage completed end to end; held
  at approval. Two fixes came out of it: jsDelivr for video URLs, and the
  end-card tagline now auto-fits.
- 2026-07-29 — video reworked twice after Prad rejected first a
  motion-graphics-only treatment and then a cinematic b-roll treatment. Built
  `engine/src/app_info.jsx` and `engine/render_info.sh`, the animated flat
  vector infographic build.
- 2026-07-30 — stills and audio corrected. Built `engine/src/app_card.jsx` and
  `engine/render_card.sh`. `render_info.sh` now encodes silent by default.
- 2026-07-31 — first live run, sheet row 290, "Microsoft's In-House AI Models:
  What MAI-Code-1-Flash Means for Copilot Users". Blog post 6784, Google
  Business post, X `6a6c516b379ef89664583f3f`, LinkedIn
  `6a6c6c5d50e85d6c5e5f6ace`, Instagram `6a6c8d64cd0acf155495a508`, TikTok
  `6a6c8d6d9cdd624ce47af138`. Three findings baked into this runbook: the `@`
  in jsDelivr URLs breaks platform fetchers, `posts_create` 409s can be false
  and still publish, and always verify after publishing. Row 290 Complete.
- 2026-08-01 — second live run, sheet row 291, "Claude for Small Business:
  Ready-to-Run AI Workflows for Owners Who Don't Code". Clean run. Blog post
  6787, LinkedIn `6a6da87e76437f2b7a0daa13`, Instagram
  `6a6da88c76437f2b7a0dae1d`, TikTok `6a6da89072779ff6690f053a`, X
  `6a6da89672779ff6690f0612`. Row 291 Complete.
- 2026-08-02 — third live run, sheet row 292, "Google Gemini Spark". Blog post
  6790, LinkedIn `6a6f0fbb5e4c84a1c92b9c5b`, Instagram
  `6a6f0fedb3812118567386f4`, TikTok `6a6f0ff7ee008aabcf322ba6`, X
  `6a6f1000b3812118567389ac`. One false 409, no duplicate. Row 292 Complete.
- 2026-08-03 — fourth live run, sheet row 293, "Zapier vs Make vs N8N in 2026".
  Blog post 6793, LinkedIn `6a704dc2ba9ce5bdce177670`, Instagram
  `6a704de3e473b5525143d94d`, TikTok `6a704de8e473b5525143da43`, X
  `6a704dede473b5525143db00`. Row 293 Complete.
- 2026-08-03 (evening) — pipeline upgraded: Gemini illustrations with
  composited typography, 3:2 blog cover, 4:5 for X and reel covers, required
  source links, scene-varied vector engine.
- 2026-08-03 (late) — video upgraded to the hybrid build. Higgsfield i2v,
  media fetch workflow `T89V0h08JMpWkCE5`, `render_hybrid.sh` and
  `pick_text_style.py`.
- 2026-08-04 — fifth live run, sheet row 294, "Why 40% of AI Agent Projects
  Fail". First live hybrid + Gemini-cover run. Blog post 6796, LinkedIn
  `6a719b8cb39aa446e4e84916`, Instagram `6a719ba895845992bf3aa3c0`, TikTok
  `6a719bb2f24fd2c0020dfe74`, X `6a719be069251eadec0c4a94`. Instagram reel
  cover and TikTok cover both verified working. Row 294 Complete.
- 2026-08-05 to 2026-08-08 — four days blocked. The pipeline was running as a
  Cowork scheduled task, which cannot have a repository attached, so the git
  proxy refused every push with "not in this session's authorized repository
  set". Nothing published on 5, 6, 7 or 8 August. The approved Canva AI 2.0
  content is held in `PENDING-PUBLISH.md`. Resolved on 2026-08-08 by moving
  the pipeline to a Claude Code routine with this repository attached, and by
  moving this runbook out of the Claude project and into the repository so the
  routine session can read it. Lesson recorded as step 0 of the daily
  sequence: check push access before spending credits.
- 2026-08-09 — cleared the blocked backlog, sheet row 295, "Canva AI 2.0: The
  Biggest Canva Change in a Decade and What It Means for Your Marketing".
  Push access verified working first. Rebuilt all assets from the durable
  sources in `PENDING-PUBLISH.md`; the 9:16 illustration needed three
  regenerations to leave the rail enough clearance, and Prad asked for the
  `labelFontSize` config fallback (see the render engine section) so that
  does not take as long again. Blog post 6800, Google Business post,
  LinkedIn `6a78f2152b1c759cef3b1cce`, Instagram `6a78f27d9c10bde49d381e65`,
  TikTok `6a78f289a617b08ccfb42bfd`, X `6a78f2b59c10bde49d382f1c`. Three
  false 409s on LinkedIn, Instagram and TikTok, all confirmed actually
  published per the known false-409 behaviour. `PENDING-PUBLISH.md` deleted.
  Row 295 Complete. No new topic drafted today; the backlog took the full
  session.
- 2026-08-10 — sixth live run, sheet row 296, "Cursor 3.9 Automations:
  Turning Vibe Coding Into Always-On Business Agents". Draft stage flagged a
  real layout bug: the still cover's top-left headline and a video point
  label were both overlapping the illustration. Fixed at the engine level
  rather than per-day: `render_cover.sh` and `app_info.jsx` now put the
  kicker/headline and the point-label column on the right, right-aligned,
  with illustrations generated subject-left instead. Also fixed two
  illustration-generation regressions hit while iterating: a vertical
  background seam where the "confined" and "clear" zones met (fixed by
  describing one flat canvas with a vignette added on top, not two zones in
  the prompt), and the model overshooting the requested left-confinement
  percentage by ~20 points (now generate a tight ask and verify with actual
  pixel measurement before animating). Also dropped the "gentlest push in"
  camera instruction for hybrid video generation: the slow zoom drifted the
  frame enough over 10 seconds to walk the subject into the text column by
  mid-clip; camera is locked static now. Cost about 45 Higgsfield credits
  across five image regenerations and two video regenerations to land the
  fix; balance finished at 8.69, below the ~35 floor, flagged to Prad.
  Blog post 6803, Google Business post, LinkedIn `6a7a482da05f4d65770459ff`,
  Instagram `6a7a4876b6494c5ddf38bf28`, TikTok `6a7a488079e68e76a8f511c7`,
  X `6a7a48b479e68e76a8f51d43`. Two false 409s, LinkedIn and TikTok, both
  confirmed actually published per the known false-409 behaviour. Row 296
  Complete.
- 2026-08-14 — seventh live run, sheet row 298, "Lovable 2.0 for Small Teams:
  What the Latest Update Actually Lets You Build". Found an orphaned
  2026-08-13 draft (covers and a static-fallback hybrid video, built under
  the credit-blocked fallback) that had been rendered and pushed to main but
  never logged, never published, and never recorded in `PENDING-PUBLISH.md`.
  Confirmed via Zernio that nothing had gone live, reused the existing
  covers, and rewrote the blog post and captions from scratch since the
  original text was not persisted anywhere. Presented the draft for approval
  before touching the publish stage, per the same live-consent rule that
  applies to `PENDING-PUBLISH.md`. Once Higgsfield balance had recovered to
  508 credits, replaced the static-stills fallback with a real
  `kling3_0_turbo` animation (camera locked static per the 2026-08-10 fix)
  before publishing, pushed as `-r2` to avoid touching the original filename.
  Blog post 6806, Google Business post, LinkedIn `6a7ecbd0ef1f05c31ea059a9`,
  Instagram `6a7ecbf48a69875cd455e62e`, TikTok `6a7ecbf8e959c796b1076979`,
  X `6a7ecbf08a69875cd455e49e`. Two false 409s, LinkedIn and TikTok, both
  confirmed actually published per the known false-409 behaviour. Row 298
  Complete.
- 2026-08-18 — eighth live run, sheet row 298, "Sora Is Gone: What the AI
  Video Shake-Up Means for Small Business Marketing in 2026". Found a second
  orphaned draft on the same topic from 2026-08-15/16 (covers, a 9:16 base
  illustration, and two video iterations) that had been rendered and pushed
  to main but never logged, published, or recorded in `PENDING-PUBLISH.md`,
  same pattern as the 8/13 incident. Confirmed via Zernio (`posts_list`,
  nothing published) and the sheet (row still Pending) that nothing had gone
  live, then reused the existing 08-15 covers and 9:16 illustration rather
  than regenerating art. Did not reuse the 08-16 video: its stat card claimed
  Sora cost "$15M a day", a figure that could not be sourced cleanly, so
  `engine/config.json` was corrected to the $1M/day net burn rate reported by
  the WSJ and TechXplore (matching $2.1M total lifetime revenue and the
  <500K user figure), and the animation was rebuilt with `kling3_0_turbo`
  from the existing illustration. Blog post, captions and summary were
  written fresh this run using the corrected figure throughout, then
  presented for approval before touching the publish stage. `ffmpeg`,
  `ffprobe` and `imagemagick` needed reinstalling on this container; also hit
  a persistent `SignatureDoesNotMatch` on Higgsfield's `media_import_url` for
  the 9:16 illustration (three attempts, not transient), worked around by
  routing a heavily downsized copy through `media_upload` + the generic PUT
  workflow `BsFqwIIUIQbtn735` + `media_confirm` instead. Blog post 6809,
  https://kaizenaiconsulting.com/sora-shutdown-ai-video-small-business-marketing/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a840d2273ed1df9a0322ce5`, Instagram `6a840d4890b5768b3760377e`, TikTok
  `6a840d4c90b5768b3760387b`, X `6a840d43d18501cd6dd1500a`. Two false 409s,
  LinkedIn and TikTok, both confirmed actually published per the known
  false-409 behaviour; TikTok's `platformPostUrl` also came back empty on
  `posts_get`, which is the known non-failure case. Row 298 Complete.
- 2026-08-19 — ninth live run, sheet row 299, "Google Gemini Omni: How to
  Make and Edit Marketing Videos Just by Talking". Found a third orphaned
  draft (covers, 9:16 illustration, and a static-fallback video, all dated
  2026-08-15) rendered and pushed to main but never logged or published,
  same pattern as 8/13 and 8/15-16. Confirmed via Zernio (`posts_list`,
  nothing published) and the sheet (row still Pending) that nothing had
  gone live, reused the existing covers and 9:16 illustration, and rewrote
  the blog post and captions from scratch. Caught a bad stat in the
  orphaned draft's video: the stat card claimed "58% of UK firms use AI",
  which did not match any sourced figure; corrected to 54%, the BCC/Atos
  2026 figure, in `engine/config.json` before rebuilding. Attempted a real
  `kling3_0_turbo` animation since Higgsfield balance was healthy (433
  credits): `media_import_url` hit the same persistent
  `SignatureDoesNotMatch` from 8/18 (confirmed non-transient again), and
  the `media_upload` + PUT workaround got the image uploaded but
  `media_confirm` then failed three times running ("Something went wrong",
  no further detail). Fell back to the static-clip build per the runbook's
  2a fallback rather than keep burning attempts; QC passed cleanly. Blog
  post 6812, https://kaizenaiconsulting.com/gemini-omni-video-editing/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a855d17deea8e545e6e0e9a`, Instagram `6a855d3b0b2c2a2e424e7de3`, TikTok
  `6a855d3ea1d94c25288f901c`, X `6a855d370b2c2a2e424e7cf5`. One false 409
  on LinkedIn, confirmed actually published per the known false-409
  behaviour; TikTok's `platformPostUrl` also came back empty on
  `posts_get`, the known non-failure case, confirmed published via the raw
  `posts_get_post` status field instead. Row 299 Complete.
- 2026-08-20 — tenth live run, sheet row 300, "Is Higgsfield Reliable Enough
  for Your Business? The New Production Stack Reviewed." First run to review
  Higgsfield itself, written from the pipeline's own experience: hit a real
  `SignatureDoesNotMatch` on `media_import_url` and a `media_confirm` failure
  streak on 18/19 August, both already in this log. Push access verified
  first; `ffmpeg`, `ffprobe` and `imagemagick` needed reinstalling on this
  container. Illustration prompt used the post-08-10 subject-left,
  clear-right convention throughout (3:2, 4:5, 9:16); the first 9:16 came
  back with a visible top/middle/bottom seam, the same failure mode as
  2026-08-04, fixed in one regeneration with stronger uniform-background
  wording. Balance was healthy (433 credits) so a real `kling3_0_turbo`
  animation ran; the first `generate_video` call was submitted without a
  `medias` array by mistake (a plain text-to-video job with no reference
  image), caught immediately via `job_status` before wasting the render, and
  resubmitted correctly. Generation itself took close to 6 minutes, well
  above the documented 60-180s range, but completed cleanly with no other
  issues. QC passed on the first render, no fallback needed. Blog post 6815,
  https://kaizenaiconsulting.com/higgsfield-reliability-review/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6a86b4d49e62dad398e87500`, X `6a86b4ea31436be3d6d86892`, Instagram
  `6a86b50b7c3744eb8f595441`, all confirmed published clean, no false 409s.
  TikTok failed twice (initial attempt plus one retry) with "Daily active
  user quota reached," a platform-side cap on the connected TikTok app, not
  a content or credential problem; post `6a86b50f31436be3d6d86b86` is left
  in `failed` state in Zernio for a manual `posts_retry` once the quota
  resets. Row 300 was still set to Complete rather than left Pending,
  because five of six destinations were confirmed live and leaving the row
  Pending would have queued this exact topic for a full re-draft on the next
  run, duplicating the blog post and three social posts already published
  (the failure mode hit on 2026-08-13, 08-15/16 and 08-18/19). Flagged to
  Prad as a partial completion needing a manual TikTok retry.
- 2026-08-21 — eleventh live run, sheet row 301, "Kling 3.0 vs Seedance 2.0:
  Cheaper, Audio-Native AI Video for UK Small Businesses." Push access
  verified first (a stale local `main` ref briefly looked like a
  non-fast-forward problem; a fresh `git fetch origin main` showed local
  HEAD and `origin/main` already matched, so it was a caching artefact, not
  a real access issue). `ffmpeg` and `imagemagick` needed reinstalling on
  this container. Illustration prompt used the subject-left,
  clear-right/clear-column convention; the first 9:16 generation left the
  hand and arm reaching too far into the right-hand label column, fixed in
  one regeneration with an explicit "confine the whole scene to the left
  35% of the frame" instruction. Higgsfield balance was healthy (403
  credits) so a real `kling3_0_turbo` animation ran cleanly on the first
  attempt, no `SignatureDoesNotMatch` this time. First hybrid render caught
  a genuine layout bug: two of the three point labels overlapped on screen
  because the label text wrapped to 4 lines each, taller than the fixed row
  spacing. Fixed by shortening the point text and dropping `labelFontSize`
  to 44 per the existing runbook fallback, then rebuilt from the same
  footage (no extra Higgsfield spend) and re-QC'd clean. Draft presented
  and approved by Prad in-session before any publish call. Blog post 6818,
  https://kaizenaiconsulting.com/kling-seedance-ai-video-uk-small-business/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a880060ef2054625e53a994`, X `6a88006dd056b371d3b591ee`, Instagram
  `6a8800790febbe6ad5e2f6cc`, all published clean with no false 409s.
  TikTok returned the known false 409 on `posts_create_post` but had
  actually been created (`6a88007dd056b371d3b596cb`, confirmed via
  `posts_list`); it then sat in `publishing` for close to 5 minutes,
  longer than any prior run, likely genuine TikTok-side video processing
  plus the server-side cover-image stitch, and confirmed published on
  a later poll rather than being retried. Row 301 Complete.
- 2026-08-22 — twelfth live run, sheet row 302, "68% of Google Searches Now
  End Without a Click: What UK Trades Should Do About It". Push access
  verified first (a stale local `main` ref was behind `origin/main`, same
  caching artefact as 2026-08-21, fixed with `git branch -f main
  origin/main`). `ffmpeg` and `imagemagick` needed reinstalling on this
  container. No `PENDING-PUBLISH.md` backlog to clear. Illustration used
  the subject-left, clear-right convention throughout (3:2, 4:5, 9:16): a
  UK tradesperson checking a glowing map-pin/star result on their phone
  outside a job. All three illustrations, both covers and the hybrid
  video QC'd clean on the first generation, no regenerations needed.
  Higgsfield balance was healthy (388 credits) so a real `kling3_0_turbo`
  animation ran; `media_import_url` worked cleanly this time, no
  `SignatureDoesNotMatch`. Draft presented and approved by Prad in-session
  before any publish call. Blog post 6821,
  https://kaizenaiconsulting.com/zero-click-search-uk-trades/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6a894fa5847c49f94972fdad`, Instagram `6a894fb9407e16b5aa42c438`
  (reel confirmed at instagram.com/reel/DcVYLeTEVzS), X
  `6a894fee07d2bd4487538785`, all published clean. TikTok returned the
  known false 409 on `posts_create_post` but had actually been created
  (`6a894fc2847c49f94972fefc`), confirmed via `posts_list` and then via
  `posts_get_post` (status published, cover image applied, empty
  `platformPostUrl` the known non-failure case). Row 302 Complete.
- 2026-08-23 — thirteenth live run, sheet row 303, "Google AI Mode Passed 1
  Billion Users: Is Your Business Showing Up in It?". No `PENDING-PUBLISH.md`
  backlog to clear. Push access verified first via `git push --dry-run origin
  main`; `ffmpeg` and `imagemagick` needed reinstalling on this container.
  Illustration used the subject-left, clear-right convention throughout (3:2,
  4:5, 9:16): a UK small business owner checking a glowing AI chat interface
  on their phone. The first 9:16 generation came back with a visible
  contrasting panel/box behind the figure, the same background-seam failure
  mode as 2026-08-04 and 2026-08-20, fixed in one regeneration by explicitly
  ruling out any doorway, frame or panel and keeping the whole background one
  flat colour with no shading changes even behind the subject. 3:2 and 4:5
  covers needed no regeneration. Higgsfield balance was healthy (373.69
  credits) so a real `kling3_0_turbo` animation ran; `media_import_url`
  worked cleanly on the first attempt, no `SignatureDoesNotMatch`. Hybrid
  video QC'd clean on the first render, no fallback needed. Draft presented
  and approved by Prad in-session before any publish call. Blog post 6824,
  https://kaizenaiconsulting.com/google-ai-mode-visibility/, Google Business
  post (accepted, PROCESSING at submission), LinkedIn
  `6a8aa0c6ab277af01f8e634e`, X `6a8aa0d7641b2834abb64b85`, Instagram
  `6a8aa0ed641b2834abb650bf`, TikTok `6a8aa0f6ab277af01f8e6775`, all
  published clean with no false 409s this run. Row 303 Complete.
  Separately, this session's harness-level git branch policy defaulted to a
  feature branch (never push to a different branch without permission),
  which conflicts with this pipeline's requirement that every asset lands on
  `main` (jsDelivr and raw.githubusercontent both resolve from the default
  branch). Followed this runbook and pushed straight to `main` as every
  prior run has, all fast-forward merges, and flagged the conflict to Prad
  for future sessions.
- 2026-08-24 — fourteenth run. No fresh queue topic drafted; found a second
  orphaned draft (fourth time this pattern has hit: 08-13, 08-15/16, 08-19,
  now 08-23), a same-day second run on 2026-08-23 via the dynamic-topic step
  ("ChatGPT Ads Europe") that built and pushed full assets to `main` but was
  never logged or published. Confirmed via `posts_list` (published, draft,
  scheduled, failed) and the sheet that nothing had gone live, then cleared
  it per the backlog-first rule instead of drafting the next Pending row
  (confirmed as "Selling Inside ChatGPT: What Agentic Commerce Means for
  Small UK Retailers" for a future run). The original assets were written a
  day early and said the EU rollout "changes tomorrow" with a "10 weeks" UK
  head start; since this recovery run itself fell on the actual expansion
  date, corrected to present-tense copy and the precise ~11-week gap (6 June
  to 24 Aug) across both covers and the video. Re-fetched the original
  Higgsfield footage via `T89V0h08JMpWkCE5` and regenerated fresh 3:2/4:5
  Gemini illustrations rather than reusing the stale-copy ones, so no new
  Higgsfield credits were spent, only Gemini. Pushed corrected assets as
  `-r2`, originals left untouched. Draft presented and approved by Prad
  in-session before any publish call. Blog post 6827,
  https://kaizenaiconsulting.com/chatgpt-ads-europe-uk-head-start/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6a8bf45e0a23f3bf451af642`, X `6a8bf46fe8e81a09eb22987b`, Instagram
  `6a8bf4730a23f3bf451af94e`, TikTok `6a8bf477ece2b4c42b46b3f7`. TikTok
  returned the known false 409 on `posts_create_post` but had actually been
  created, confirmed via `posts_list`. No sheet row updated since this was a
  dynamic topic outside the queue, consistent with the runbook's dynamic-
  topic handling.
- 2026-08-25 — fifteenth live run, sheet row 304, "Selling Inside ChatGPT:
  What Agentic Commerce Means for Small UK Retailers". No `PENDING-PUBLISH.md`
  backlog to clear. Push access verified first; `ffmpeg` and `imagemagick`
  needed reinstalling on this container. No fresher breaking story surfaced in
  the timeliness check, so took the next Pending row as normal. Both the 4:5
  and 9:16 illustrations came back on the first pass with the known top/bottom
  background seam (2026-08-04/08-20/08-23 failure mode); the 3:2 was clean.
  Fixed both in one regeneration each with stronger single-flat-colour wording
  ("zero gradient, zero banding, do not render two shades stacked
  vertically"). Higgsfield balance was healthy (343.69 credits) so a real
  `kling3_0_turbo` animation ran; `media_import_url` worked cleanly, no
  `SignatureDoesNotMatch`. Hybrid video QC'd clean on the first render across
  all checked frames (2.5s/6s/12.5s/15.5s/17.3s/17.6s/20s), no fallback
  needed. Draft presented and approved by Prad in-session before any publish
  call. This session's harness-level branch policy again defaulted to a
  feature branch (same conflict logged 2026-08-23); pushed straight to `main`
  as every prior run has, all fast-forward merges, then also pushed the
  feature branch itself to satisfy the harness's own unpushed-commit check.
  Blog post 6830, https://kaizenaiconsulting.com/chatgpt-agentic-commerce-uk-retailers/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a8d485c52f0d215f66ecdb5`, X `6a8d486952f0d215f66ed0c8`, both published
  clean with no false 409s. Instagram `6a8d4889eddd3dc78492b452` published
  clean. TikTok `6a8d488c05545ffd86bf476d` returned the known false 409 on
  `posts_create_post` but had actually been created, confirmed via
  `posts_list`; it then sat in `publishing` for several minutes (server-side
  cover-image stitch, same pattern as 2026-08-21) before confirming published.
  Row 304 Complete.
- 2026-08-26 — sixteenth live run, sheet row 305, "The Amazon v Perplexity
  Ruling: What the First Agentic Shopping Case Means for You". No
  `PENDING-PUBLISH.md` backlog to clear. Push access verified first (local
  `main` ref was stale again, same recurring caching artefact, fixed with
  `git branch -f main origin/main`). `ffmpeg` and `imagemagick` needed
  reinstalling on this container. Timeliness check found nothing fresher than
  the queued topic, so took the next Pending row as normal; the row number
  the sheet updater returned (305) did not match the row this session counted
  by hand from the sheet dump (306), an off-by-one in counting markdown table
  lines rather than a sheet problem — the updater matches by Topic text, so
  the correct row was set regardless. Illustration used the subject-left,
  clear-right convention throughout (3:2, 4:5, 9:16): a small business owner
  watching a friendly AI robot place items in a basket, with scales of
  justice nearby for the ruling. The 4:5 came back on the first pass with the
  known top/bottom background seam (2026-08-04/08-20/08-23/08-25 failure
  mode); fixed in one regeneration with stronger single-flat-colour wording.
  Higgsfield balance was healthy (328.69 credits) so a real `kling3_0_turbo`
  animation ran; `media_import_url` worked cleanly, no `SignatureDoesNotMatch`.
  Generation took close to 4 minutes. Hybrid video QC'd clean on the first
  render across all checked frames (2.5s/6s/12.5s/15.5s/17.3s/17.6s/20s), no
  fallback needed. This session's git identity, harness-level branch policy
  and unpushed-commit check were handled the same way as 2026-08-23/08-25:
  committed and pushed straight to `main` per this runbook, then synced and
  pushed the feature branch too. Draft presented and approved by Prad
  in-session before any publish call. Blog post 6833,
  https://kaizenaiconsulting.com/amazon-perplexity-ruling-ai-shopping-agents/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a8e98f7cf3df689083e459a`, X `6a8e9906cf3df689083e4a12`, both published
  clean with no false 409s. Instagram `6a8e9940ff7011f0668618eb` published
  clean. TikTok `6a8e994eff7011f066861dd6` returned the known false 409 on
  `posts_create_post` but had actually been created, confirmed via
  `posts_list`; it sat in `publishing` for a few minutes (server-side
  cover-image stitch, same pattern as prior runs) before confirming
  published. Row 305 Complete.
- 2026-08-28 — seventeenth live run, sheet row 306, "New UK Rules on AI
  Decisions Are Live: The Data (Use and Access) Act Explained for SMEs". No
  `PENDING-PUBLISH.md` backlog to clear. Push access verified first (local
  `main` was already in sync with `origin/main`, no stale-ref issue this
  run). `ffmpeg` and `imagemagick` needed reinstalling on this container.
  Timeliness check found nothing fresher than the queued topic, so took the
  next Pending row as normal. Illustration used the subject-left, clear-right
  convention throughout (3:2, 4:5, 9:16): a UK small business owner reviewing
  a printed decision report with a magnifying glass beside a tablet showing a
  paused AI icon and warning triangle. The first 9:16 generation came back
  with a broken face, a blank outline circle instead of the filled
  flat-shaded head used in the other two ratios, a new failure mode not
  previously logged; fixed in one regeneration with an explicit instruction
  against outline-only shapes. The first 4:5 generation had the known
  background seam; a first regeneration with stronger flat-colour wording
  alone was not enough (confirmed by sampling pixels either side of the
  seam), fixed on a second regeneration using the "single canvas with a
  vignette, not two zones" technique recorded from 2026-08-10. Higgsfield
  balance was healthy (313.69 credits) so a real `kling3_0_turbo` animation
  ran; `media_import_url` worked cleanly, no `SignatureDoesNotMatch`. First
  hybrid render caught a genuine layout bug: all three point labels
  overlapped and were unreadable at the 12.5s mark. Root cause traced to a
  mistaken `labelFontSize` increase: the runbook's render-engine section
  said the default was 54 and to "try 44" to shrink crowded labels, but the
  actual code default (`engine/src/app_info.jsx`, `LABEL_FONT`) is 40, so
  the 44 override made the text bigger and the overlap worse, not better.
  Fixed by removing the override and cutting point text to three or four
  words each so it wraps to at most two lines within the 168px row box (165px
  row gap), then rebuilt from the same footage at no extra Higgsfield spend;
  QC passed clean on the rebuild across all checked frames. Corrected the
  runbook's render-engine section with the true default and the row-box/
  row-gap math so this is not mis-fixed again. Draft presented and approved
  by Prad in-session before any publish call. Blog post 6836,
  https://kaizenaiconsulting.com/duaa-ai-decisions-sme-rules/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6a913ccc0d8b1996ffcf42c0`, X `6a913cdc0d8b1996ffcf489e`, both published
  clean with no false 409s. Instagram `6a913ce72245fecf4cb52ff3` published
  clean. TikTok `6a913cf10d8b1996ffcf4e40` returned the known false 409 on
  `posts_create_post` but had actually been created, confirmed via
  `posts_list`. Row 306 Complete.
- 2026-08-29 — eighteenth live run, sheet row 307, "There's Still No UK AI
  Act: Here's the Regulation That Actually Applies to Your Business". No
  `PENDING-PUBLISH.md` backlog to clear. Push access failed on the first
  `git push --dry-run origin main` with a non-fast-forward rejection; a
  `git fetch origin main` showed local `main` two commits behind
  `origin/main`, the same stale-ref caching artefact logged on 2026-08-21/
  08-22/08-26, fixed with `git branch -f main origin/main`. `ffmpeg`,
  `ffprobe` and `imagemagick` were already present on this container, no
  reinstall needed. Timeliness check found nothing fresher than the queued
  topic, so took the next Pending row as normal. Illustration used the
  subject-left, clear-right convention throughout (3:2, 4:5, 9:16): a UK
  small business owner examining an open ledger with a magnifying glass
  beside a glowing circuit-pattern AI orb. All three illustrations, both
  covers and the hybrid video QC'd clean on the first generation and first
  render, no regenerations needed. Higgsfield balance was healthy (298.69
  credits) so a real `kling3_0_turbo` animation ran; `media_import_url`
  worked cleanly, no `SignatureDoesNotMatch`. Generation took a little over
  4 minutes. Draft presented and approved by Prad in-session before any
  publish call. Blog post 6839,
  https://kaizenaiconsulting.com/uk-ai-regulation-no-ai-act-what-applies/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a92903e68cedd96535573eb`, X `6a92904aa225b15929e36767`, Instagram
  `6a929061980343a2bf0a7f2d`, all published clean with no false 409s.
  TikTok `6a929065a19e30d32ed9207b` returned the known false 409 on
  `posts_create_post` but had actually been created, confirmed via
  `posts_list` and then via `posts_get`. Row 307 Complete.
- 2026-08-30 — nineteenth run, sheet row 308, "The EU AI Act Delay: What the
  Digital Omnibus Means for UK Firms Selling Into Europe". Push access
  verified first (same recurring stale-local-`main` caching artefact as
  2026-08-21/22/26/29, fixed with `git branch -f main origin/main`). No
  `PENDING-PUBLISH.md` backlog, no orphaned prior-day assets. `ffmpeg` and
  `imagemagick` needed reinstalling on this container. Timeliness check found
  nothing fresher than the queued topic. Illustration used the subject-left,
  clear-right convention throughout (3:2, 4:5, 9:16): a UK business owner
  examining a stamped compliance document beside a paused hourglass, with
  shipping crates and a cargo ship visible through a window. The first 9:16
  generation had the known top/bottom/top background seam (recurring since
  2026-08-04), confirmed by pixel sampling and fixed in one regeneration with
  the "one continuous sheet of paper" single-canvas wording. Higgsfield
  balance was healthy (283.69 credits) so a real `kling3_0_turbo` animation
  ran; `media_import_url` worked cleanly, no `SignatureDoesNotMatch`. Hybrid
  video QC'd clean on the first render across all checked frames. Full draft
  (blog post, captions, both covers, video) built, pushed to `main`, and
  presented for approval in-session. **Prad then asked to skip this topic
  instead of publishing it and move straight to the next one.** Sheet row 308
  was set to Complete via the sheet updater per that explicit instruction,
  without any publish step run: no WordPress/Google Business post, no Zernio
  posts, for this topic. The covers, 9:16 illustration and hybrid video for
  this topic remain committed on `main` at `image/2026-08-30-eu-ai-act-delay-
  {3x2,4x5,9x16}.jpg` and `video/2026-08-30-eu-ai-act-delay.mp4`, built but
  intentionally never published. Noting this explicitly so a future run does
  not mistake these for an orphaned draft in the pattern hit repeatedly on
  2026-08-13, 08-15/16, 08-19 and 08-23/24: this one was seen and deliberately
  skipped, not missed.
- 2026-08-31 — twentieth run. Push access verified first (local `main` was
  badly stale, well behind `origin/main`; fixed with `git fetch origin main`
  and `git branch -f main origin/main`). `ffmpeg` and `imagemagick` needed
  reinstalling on this container. Found a new instance of the orphaned-draft
  pattern (previously hit 08-13, 08-15/16, 08-19, 08-23/24): after the
  2026-08-30 EU AI Act Delay topic was logged as skipped, the same session
  went on to build two more full asset sets ("BigChange Lightning/Cooper AI
  launch" and "OpenAI Astra math breakthrough," both covers + 9:16 + hybrid
  video) that were pushed to `main` but never logged, never presented, and
  never published, the first time two orphaned topics landed in one day.
  Confirmed via `posts_list` that neither had gone live, then rebuilt text
  for both from scratch and presented both drafts for approval before
  touching the topic queue, per the backlog-first rule; no new topic drafted,
  consistent with the 2026-08-09 precedent. QC on the pre-built videos
  surfaced a real accuracy question: their stat cards carried specific claims
  ("fix rate 75% to 90%," "renewal price up 25%, up from a 15% launch rate,"
  "reviews so far: mixed," "verified by a Fields Medalist," "same lab was
  wrong before") that had not been sourced in this session. Verified all of
  them against fresh web search rather than trusting or discarding them
  blind: every one checked out, and the OpenAI search surfaced a materially
  important fact the original blog draft had missed entirely, that the
  August 2026 Astra release has already drawn research-misconduct allegations
  from mathematicians (an uncredited-reuse claim from a Yeshiva University
  professor) on top of a genuine prior incident (an October 2025 false GPT-5
  Erdős-problem claim that OpenAI retracted). Rewrote both blog posts and all
  captions to lead with the better-sourced numbers and fold in that
  credibility caveat, replacing weaker or unsupported figures used in the
  first draft pass. Both drafts approved by Prad in-session, with an explicit
  instruction to publish both, staggered six hours apart, in either order.
  Zernio's `posts_create`/`posts_create_post` support native per-post
  scheduling (`schedule_minutes` / `scheduled_for`), which is robust
  regardless of session lifetime; the WP + GMB publisher workflow has no
  scheduling field and publishes immediately on call, and a session-side
  multi-hour delay was judged unreliable in this environment given container
  reclaim on inactivity. Published BigChange/Cooper's blog, Google Business
  post and all four social posts immediately; published OpenAI Astra's blog
  and Google Business post immediately too (no reliable way to delay those)
  but scheduled all four of its social posts for 2026-08-31 14:03 UTC, six
  hours out. Flagged this asymmetry to Prad. BigChange/Cooper: blog post
  6842, https://kaizenaiconsulting.com/bigchange-cooper-ai-cost/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6a9534bc85d057650eef5f80`, X `6a9534ce743d63692081ca03`, Instagram
  `6a9534e9e137981c80476948`, all published clean with no false 409s. TikTok
  `6a9534f61845afb2403f8691` returned the known false 409 on
  `posts_create_post` but had actually been created, confirmed via
  `posts_list`. OpenAI Astra: blog post 6845,
  https://kaizenaiconsulting.com/openai-astra-math-breakthroughs/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6a95355e22b2a41418ab8b76`, X `6a95356390f12d116af2271b`, Instagram
  `6a95356c5eb6762c9b4dd114`, TikTok `6a95356f90f12d116af22b0e`, all
  scheduled cleanly for 14:03 UTC. No sheet row updated for either topic,
  both dynamic/backlog topics outside the queue, consistent with prior
  dynamic-topic handling. The queue's next Pending row remains untouched for
  a future run.
- 2026-09-01 — twenty-first live run, sheet row 310, "Checkatrade's Free
  TradeMore App: Free AI Job Management for Every UK Tradesperson". No
  `PENDING-PUBLISH.md` backlog, but a related bookkeeping issue turned up: the
  queue's first Pending row (309, "BigChange Lightning and Cooper") was still
  marked Pending even though that exact content was already researched,
  drafted and published the previous day (2026-08-31) as a dynamic/backlog
  topic. Set that row to Complete via the sheet updater before drafting
  anything, to avoid duplicating a post that had already gone live, then took
  the following Pending row (310) as today's topic. Push access verified
  first; `ffmpeg`, `ffprobe` and `imagemagick` needed reinstalling on this
  container. Timeliness check (DeepSeek funding, an Anthropic account
  security incident, an OpenAI internal-agent reward-hacking report,
  California AI legislation, a ransomware group's misuse of Cursor Agent)
  found nothing clearly stronger than the queue topic for a UK small-business
  audience, so proceeded with the queue as normal. Illustration used the
  subject-left, clear-right convention throughout (3:2, 4:5, 9:16): a UK
  electrician beside his van and toolbox, checking a phone showing a chat
  bubble and quote/invoice icon. All three illustrations, both covers and the
  hybrid video QC'd clean on the first generation and first render, no
  regenerations needed. Higgsfield balance was healthy (238.69 credits) so a
  real `kling3_0_turbo` animation ran; `media_import_url` worked cleanly, no
  `SignatureDoesNotMatch`. Draft presented and approved by Prad in-session
  before any publish call. Blog post 6848,
  https://kaizenaiconsulting.com/checkatrade-trademore-free-ai-job-management/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a96828b6306791a13042a8a`, X `6a968299a7daed7813907cb3`, Instagram
  `6a9682c0d5e1aa5d411b7bd1`, all published clean with no false 409s. TikTok
  `6a9682ca04e784fa465495a7` returned the known false 409 on
  `posts_create_post` but had actually been created, confirmed via
  `posts_list` and then via `posts_get`. Row 310 Complete.
- 2026-09-02 — twenty-second live run, sheet row 311, "How One AI Voice Agent
  Booked $74,000 of Work From 1,300 Calls". Push access verified first (local
  `main` was two commits behind `origin/main`, a plain fast-forward, not the
  proxy-auth failure the check guards against). No `PENDING-PUBLISH.md`
  backlog. `ffmpeg`, `ffprobe` and
  `imagemagick` needed reinstalling on this container. The queue topic's
  headline figure, "$74,000 of Work From 1,300 Calls," could not be sourced
  to anything real after several searches, the same failure mode as the Sora
  "$15M a day" figure on 2026-08-18 and the "58% of UK firms" figure on
  2026-08-19, so the post was built instead around well-corroborated UK
  missed-call figures: an average £24,000 a year lost per trades business
  (Digital X Marketing), rising to £33,000 for electricians specifically
  (ClearCall), 62% of inbound calls going unanswered, 85% of callers who hit
  voicemail not leaving a message, and a lead contacted within five minutes
  being 21 times more likely to convert (RadiusBoost). Illustration used the
  subject-left, clear-right convention throughout (3:2, 4:5, 9:16): a UK
  plumber working under a kitchen sink beside a smartphone showing an AI
  agent answering the call automatically. All three illustrations, both
  covers and the hybrid video QC'd clean on the first generation and first
  render, no regenerations needed; the 9:16 measured ~30% clear top and ~27%
  clear bottom by pixel bounding box, comfortably inside spec. Higgsfield
  balance was healthy (219.69 credits) so a real `kling3_0_turbo` animation
  ran; `media_import_url` worked cleanly, no `SignatureDoesNotMatch`. Draft
  presented and approved by Prad in-session before any publish call. Blog
  post 6851, https://kaizenaiconsulting.com/ai-phone-agents-missed-calls-uk-trades/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a97d1fd50bd9194dbaabed7`, X `6a97d20e9eb5feeccc23f8e1`, Instagram
  `6a97d231938c46d7b5738b77`, all published clean with no false 409s. TikTok
  `6a97d2355fc7cc8411099539` returned the known false 409 on
  `posts_create_post` but had actually been created, confirmed via
  `posts_list` and then via `posts_get`. Row 311 Complete.
- 2026-09-03 — twenty-third live run, sheet row 312, "46% of UK Construction
  Pros Now Use AI: Inside the £23,000 Productivity Gap". Push access verified
  first (local `main` was 7 commits behind `origin/main`, the same recurring
  stale-ref caching artefact logged repeatedly since 2026-08-21, fixed with
  `git branch -f main origin/main`). No `PENDING-PUBLISH.md` backlog and
  nothing built past 2026-09-02 (already confirmed live in the previous
  entry), so no orphaned drafts to clear. `ffmpeg`, `ffprobe` and
  `imagemagick` needed reinstalling on this container. Timeliness check found
  nothing from the prior 24-48h clearly stronger for this audience than the
  queued topic (checked Astra's cybersecurity benchmark, Gemini video
  updates, and the Anthropic/Sony-Warner Chappell suit; none UK-small-
  business-actionable), so took the next Pending row as normal. Illustration
  used the subject-left, clear-right convention throughout (3:2, 4:5, 9:16):
  a UK construction site supervisor checking a glowing AI assistant icon on
  a tablet beside a timber-frame house under scaffolding. All three
  illustrations were clean on the first generation, no regenerations needed.
  The first 3:2 cover render caught a genuine layout bug: the second
  headline line ("£23k saved a year.") ran into the roofline artwork on the
  right-cropped 3:2 composite, the same "long line runs into artwork"
  failure mode logged on 2026-08-04/08-05; fixed by shortening the line to
  "£23k a year." and re-rendering, clean on the rebuild. Higgsfield balance
  was healthy (204.69 credits pre-generation, 189.69 after) so a real
  `kling3_0_turbo` animation ran; `media_import_url` worked cleanly, no
  `SignatureDoesNotMatch`. Hybrid video QC'd clean on the first render across
  all checked frames (2.5s/6s/12.5s/17.3s/17.6s/20s). Draft presented and
  approved by Prad in-session before any publish call. This session's
  harness-level branch policy again defaulted to a feature branch (same
  conflict logged 2026-08-23 onward); pushed straight to `main` as every
  prior run has, all fast-forward, then also synced the feature branch to
  satisfy the harness's own unpushed-commit check. Blog post 6854,
  https://kaizenaiconsulting.com/uk-construction-ai-productivity-gap/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a99261a54fe6944941744fd`, X `6a99262906a98eddbd93de7e`, Instagram
  `6a992646ab8f26aa642e02cc`, all published clean with no false 409s. TikTok
  `6a99264a7b8c53715d7a1089` returned the known false 409 on
  `posts_create_post` but had actually been created, confirmed via
  `posts_list` and then via `posts_get`. Row 312 Complete.
- 2026-09-04 — twenty-fourth live run, sheet row 313, "Deepfake Scams Are Now
  a Top Fraud Threat: How to Protect Your Trades Business". No
  `PENDING-PUBLISH.md` backlog and nothing orphaned since the 2026-09-03 run
  (confirmed already live). Push access failed on the first `git push
  --dry-run origin main` with a non-fast-forward rejection; local `main` was
  one commit behind `origin/main`, the same recurring stale-ref caching
  artefact logged repeatedly since 2026-08-21, fixed with `git branch -f main
  origin/main`. `ffmpeg`, `ffprobe` and `imagemagick` needed installing on
  this container. Timeliness check (Fable 5.1/Mythos 5.1 launch, OpenAI
  GPT-Live, a Danish competition-authority AI statement) found nothing
  clearly stronger for a UK small-business audience than the queued topic, so
  took the next Pending row as normal. Sourced the piece around UK Finance's
  Annual Fraud Report 2026 rather than the weaker vendor-blog stats that
  first surfaced in search: £1.28bn total UK payment fraud losses in 2025 (up
  4%), APP/impersonation fraud up 19% to £576.4m, and invoice/mandate fraud
  specifically at £41.3m across 2,305 cases, averaging almost £18,000 a hit.
  Illustration used the subject-left, clear-right convention throughout (3:2,
  4:5, 9:16): a UK tradesperson beside his van, warily eyeing a phone with a
  pulsing incoming-call ripple and a warning-triangle icon. All three
  illustrations, both covers and the hybrid video QC'd clean on the first
  generation and first render, no regenerations needed. Higgsfield balance
  was healthy (189.69 credits) so a real `kling3_0_turbo` animation ran;
  `media_import_url` worked cleanly, no `SignatureDoesNotMatch`. Draft
  presented and approved by Prad in-session before any publish call. Blog
  post 6857, https://kaizenaiconsulting.com/deepfake-scams-uk-trades-protection/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6a9a76e158012b405d85d9f8`, X `6a9a76f0b70edd0947d1392c`, both published
  clean with no false 409s. Instagram `6a9a7718068f4118c8df7564` published
  clean but took roughly 11 minutes to leave `publishing`/`processing`
  status, well beyond the usual few minutes for a cover-image stitch;
  confirmed via `posts_get_post` throughout that it was still in-flight
  (`publishAttempts: 0`, no `errorMessage`) rather than stuck, so waited it
  out rather than retrying. TikTok `6a9a771c068f4118c8df7670` returned the
  known false 409 on `posts_create_post` but had actually been created,
  confirmed via `posts_list` and then via `posts_get`. Row 313 Complete.
- 2026-09-05 — twenty-fifth live run, sheet row 314, "54% of UK Firms Use AI
  But Only 12% Earn More: Closing the Productivity-Profit Gap". No
  `PENDING-PUBLISH.md` backlog and nothing orphaned since the 2026-09-04 run
  (confirmed already live). Push access verified first, clean, no stale-ref
  issue today. `ffmpeg` and `imagemagick` needed installing on this container.
  Timeliness check found nothing clearly stronger for a UK small-business
  audience than the queued topic, so took the next Pending row as normal.
  Sourced the piece around the BCC/Atos "Future of Work" report (March 2026):
  54% of UK firms now use AI (up from 35%), 75% report a productivity gain,
  but only 12% see any revenue increase, with marketing and admin (72% each)
  the two most common uses. Illustration used the subject-left, clear-right
  convention throughout (3:2, 4:5, 9:16): a UK small business owner working
  quickly at a laptop surrounded by productivity checkmarks while a small
  stack of coins stays flat and stationary. The first 4:5 generation came
  back with the known top/bottom background seam plus a stray doodle mark
  near the figure's hand, fixed in one regeneration with the stronger
  single-canvas wording; the 3:2 and 9:16 were clean on the first pass.
  Higgsfield balance was healthy (174.69 credits) so a real `kling3_0_turbo`
  animation ran; `media_import_url` worked cleanly, no `SignatureDoesNotMatch`.
  Hybrid video QC'd clean on the first render across all checked frames. Hit
  the harness's feature-branch default again (same conflict logged repeatedly
  since 08-23): pushed straight to `main` as the runbook requires for both the
  covers/9:16 commit and the video commit, then synced the feature branch
  each time. Draft presented and approved by Prad in-session before any
  publish call. Blog post 6860,
  https://kaizenaiconsulting.com/ai-productivity-profit-gap/, Google Business
  post (accepted, PROCESSING at submission), LinkedIn
  `6a9bc96c53e41f024a45de9b`, X `6a9bc9790e57b4a521fb7110`, Instagram
  `6a9bc9863cffc18395464d49`, all published clean with no false 409s. TikTok's
  `posts_create_post` call itself timed out client-side after 60s; checked
  `posts_list` before retrying per the runbook's guidance and found the post
  had actually been created (`6a9bc98a3cffc18395464e8b`), confirmed published
  via `posts_get`, so no duplicate was sent. Row 314 Complete.
- 2026-09-06 — twenty-sixth run, stopped before drafting. Push access verified
  first (local `main` was 4 commits behind `origin/main`, the same recurring
  stale-ref caching artefact logged repeatedly since 2026-08-21, fixed with
  `git branch -f main origin/main`). `ffmpeg` and `imagemagick` needed
  installing on this container. No `PENDING-PUBLISH.md` backlog, and nothing
  orphaned since the 2026-09-05 run: `origin/main` HEAD matched that run's own
  logged commit exactly, no unlogged pushes in between. Read the full topic
  queue and found every row marked Complete, first time the queue has been
  exhausted rather than holding at least one Pending row. Ran the timeliness
  check anyway before concluding: nothing from the prior 24-48h (GPT-6 Astra's
  September 3 release, Fable 5.1 reaching general availability, routine
  regulatory-consultation news) was a clearly UK-small-business-actionable
  story on the bar set by past dynamic-topic picks (2026-08-24, 2026-08-31),
  and Astra-branded content was already covered as a dynamic topic on
  2026-08-31, so nothing justified building fresh assets without a queue row
  to ground the choice. Stopped per the runbook's explicit instruction rather
  than inventing a topic with no grounding. No Gemini or Higgsfield credits
  spent. Flagged to Prad: the "Kaizen AI Blog Automation" sheet needs new
  Pending rows added before the next run can draft anything.
- 2026-09-06 (same session, after Prad replied) — Prad set two changes live.
  First, an empty queue must no longer stop the run: generate a topic every
  day instead (recorded in the daily sequence and the topic queue section).
  Under that new rule the session drafted "Google and Screwfix Are Bringing
  Free AI Training to UK Trades" and built full assets: covers, 9:16 base and
  a `kling3_0_turbo` hybrid video, all QC'd clean and pushed to `main` at
  `image/2026-09-06-google-screwfix-ai-training-{3x2,4x5,9x16}.jpg` and
  `video/2026-09-06-google-screwfix-ai-training.mp4`. **Prad then redirected
  away from trades before approving it, so that topic was never published.**
  Those files are built-but-skipped, exactly like the 2026-08-30 EU AI Act
  set: noting it explicitly so a future run does not mistake them for an
  orphaned draft in the pattern hit on 08-13, 08-15/16, 08-19 and 08-23/24.
  Second, Prad set the new content direction now recorded in its own section:
  general small business rather than trades, hook-first openings, a mix of
  styles, and a voiced on-camera presenter built from a reference photo he
  supplied and authorised. The character reference was imported to Higgsfield
  as `331c3e04-d30d-4a9e-8202-063aaf95a0cb` (pushed to the repo briefly for
  the import, then removed; the commit remains in git history). Redrafted the
  day around that direction as "AI Just Changed the Game for Small Business:
  What You Can Actually Hand Over Now", sourced to the 3 September GPT-6 Astra
  release and the 76%-use / 14%-embedded adoption gap. Dropped an earlier
  21%/6% version of that gap when it would not verify, the same discipline
  applied on 08-18, 08-19 and 09-02. Video is the first mixed-style build: a
  15s voiced Seedance 2.5 presenter opener cut to the vector stat and end
  card, 22.6s total. Two build notes worth keeping: Google VEO is not in the
  Higgsfield catalogue at all, and a 15s 1080p Seedance clip is too big to
  come back through the media-fetch workflow (the MCP session expired twice),
  so presenter clips are generated at 720p. Assets pushed as
  `image/2026-09-06-ai-hand-over-jobs-{3x2,4x5}.jpg` and
  `video/2026-09-06-ai-hand-over-jobs.mp4`. Held at approval, nothing
  published for either topic today.
- 2026-09-08 — cleared the 2026-09-06 backlog, "AI Just Changed the Game for
  Small Business: What You Can Actually Hand Over Now". No `PENDING-PUBLISH.md`
  file existed, but the 09-06 run log entry showed the topic held at approval
  with no publish recorded, so treated it as the backlog to clear per the
  runbook's orphaned-draft handling rather than drafting a fresh topic.
  Confirmed via `posts_list` that nothing about it had gone live (latest
  published posts were all from 09-05). Push access verified first (local
  `main` was stale, fixed with `git branch -f main origin/main`). `npm install`
  run fresh in `engine/`. Reused the existing covers and the final `-r3` video
  (the demographic-matched generated presenter cut) rather than re-spending
  Higgsfield credits; the blog post and captions were never persisted from
  09-06, so rewrote both from scratch, re-verifying the 76%/14% Goldman Sachs
  figure, the DSIT 7%-agentic-AI figure, and the GPT-6 Astra 3 September launch
  facts against fresh web search before reusing them. Draft (video, both
  covers, blog post, all captions) presented and approved by Prad in-session
  before any publish call. Blog post 6863,
  https://kaizenaiconsulting.com/ai-hand-over-jobs/, Google Business post
  (accepted, PROCESSING at submission), LinkedIn `6a9fbb4d3d51519832943a27`,
  X `6a9fbb5a106fa1dbda998b59`, Instagram `6a9fbb5e2c45564c241e42ed`, TikTok
  `6a9fbb61b0c48b72b7942893`, all confirmed published clean via `posts_get`,
  no false 409s this run. This was a backlog/
  dynamic topic outside the queue, so no sheet row was updated; the queue's
  next Pending row remains untouched for a future run.
- 2026-09-08 (same session, second topic) — read the full topic queue after
  clearing the backlog above: all 313 rows are Complete, zero Pending, same
  state as 2026-09-06. Per the standing daily-topic-generation policy,
  researched the day's landscape rather than stopping. A timeliness/topic
  search surfaced the FSB's Small Business Index: only 18% of small firms now
  expect to grow (lowest since the index began in 2014), a net confidence
  balance of -14%, the first time more expect to shrink than grow. Paired it
  with the uncomfortable counter-figure (IONOS/YouGov: 29% of UK SMBs plan
  zero AI spend in 2026, 63% think they can stay competitive without it) and
  a productivity figure (IBTimes UK/Lloyds: 82% of AI-using businesses report
  real productivity gains) to write "UK Small Business Confidence Just Hit a
  Record Low. Here's the One Lever Still Working," framed around cost control
  rather than growth, consistent with the no-income-promises rule. Illustration
  used the subject-left, clear-right convention throughout (3:2, 4:5, 9:16): a
  UK small business owner at a desk studying a downward-sloping chart beside a
  quietly automated task (glowing checkmark). The first 9:16 generation hit the
  known top/bottom background-seam bug (confirmed by pixel sampling, RGB
  219/229/239 in the bands vs 229/238/245 in the middle); the first
  regeneration fixed the banding but drifted the whole background to dark navy
  instead of the light paper tone used in the other two ratios; a second,
  more explicit regeneration (naming the light hex value directly) landed
  clean and consistent. `ffmpeg` and `imagemagick` needed installing on this
  container. Higgsfield balance was healthy (616.83 credits) so a real
  `kling3_0_turbo` animation ran; `media_import_url` worked cleanly, no
  `SignatureDoesNotMatch`. The media-fetch workflow's MCP call hit the
  documented session-expiry issue on the first attempt at full includeData;
  retrying with the specific node name (`Media to Base64`) instead of the
  full payload got it through on the next call, even though this clip (10s,
  9:16, well under the known large-Seedance-clip size problem) was nowhere
  near the size that usually causes it, so treat that fetch as worth a retry
  on transient failure regardless of clip size. Hybrid video QC'd clean on
  the first render across all checked frames (2.5s/6s/12.5s/15.5s/17.3s/
  17.6s/20s). Draft presented for approval; Prad initially asked to schedule
  everything for 1pm BST, but since the WP+GMB publisher workflow has no
  scheduling field and a multi-hour session-side wait was already flagged as
  unreliable in this environment (2026-08-31 entry, container reclaim on
  inactivity), that tradeoff was surfaced back to Prad rather than assumed;
  he then said to publish everything immediately, so no scheduling was used.
  Blog post 6866, https://kaizenaiconsulting.com/small-business-confidence-record-low/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6aa0682786baed19caf6c1bc`, X `6aa0683686baed19caf6c844`, Instagram
  `6aa0684177293f3d0b15c698`, TikTok `6aa0684377293f3d0b15c761`, all confirmed
  published clean via `posts_get` (Instagram and TikTok took a short moment
  to clear `publishing` status, the usual cover-image-stitch delay), no false
  409s this run. This was a dynamic topic outside the queue (queue still
  fully Complete), so no sheet row was updated.
- 2026-09-09 — twenty-seventh run, dynamic topic ("UK Small Business AI Use
  Just Doubled. Confidence Didn't Follow."), queue still fully exhausted (318
  rows Complete). No `PENDING-PUBLISH.md` backlog and nothing orphaned since
  2026-09-08 (confirmed already live). Push access verified first, clean,
  local `main` already in sync. `npm install` run fresh in `engine/`;
  `ffmpeg`, `ffprobe` and `imagemagick` needed installing on this container.
  Timeliness check (Navier-Stokes/DeepMind DNA-variant claims, China's AI
  compute plan, Meta's unreleased Hatch agent, ASML/TSMC lithography deal)
  found nothing UK-small-business-actionable, so used Simply Business's 2026
  SME Insights Report (1,842 UK firms) instead: AI adoption doubled to 47%
  (from 22%), but only 19% feel "very confident" using it, 33% are stuck on
  routine admin, and 44% cite security/privacy fears as the top barrier.
  Illustration used the subject-left, clear-right convention: a UK small
  business owner at a desk, thoughtfully considering an AI spark icon and a
  security shield icon beside a laptop. The 3:2 and 4:5 illustrations were
  clean on the first pass (confined to ~50% width). The 9:16 needed three
  regenerations: the first badly overshot the requested 40% left-confinement
  (content reached 76% width), directly overlapping the video's fixed
  point-label column (which sits at a fixed 58-86% of frame width regardless
  of text length, per `app_info.jsx`'s `RAIL`/`LABEL_COL` constants, so
  shortening label text alone cannot fix a confinement failure); the second
  fixed confinement but reintroduced the top/middle/bottom background-seam
  bug (confirmed by pixel sampling, #E1E9F6 bands vs #E9F2FB middle); the
  third fixed the seam but the model painted literal "AI" text into the spark
  icon, caught before animating and fixed with an explicit anti-lettering
  instruction on the icons themselves, not just the frame. Higgsfield balance
  was healthy throughout (601.83 credits pre-generation); the first
  `kling3_0_turbo` animation ran against the flawed 9:16 and took an
  unusually long ~14 minutes (vs the documented 60-180s), confirmed genuine
  rather than stuck by the balance dropping exactly 15 credits; discarded
  once the layout bug surfaced. The corrected 9:16 was pushed as `-r2` rather
  than overwriting the flawed original (matching the never-overwrite
  convention used for same-day corrections since 2026-08-23), re-imported to
  Higgsfield cleanly (no `SignatureDoesNotMatch`), and animated a second time
  in under 3 minutes. Point text was also shortened (e.g. "47% of UK small
  firms use AI now." to "47% of UK firms use AI.") per the runbook's existing
  fallback, as a second safety margin against the label column. Hybrid video
  QC'd clean on the rebuild across all checked frames. Draft (video, both
  covers, blog post, all captions) presented for approval; approved by Prad
  in-session before any publish call. Blog post 6869,
  https://kaizenaiconsulting.com/ai-confidence-gap/, Google Business post
  (accepted, PROCESSING at submission), LinkedIn `6aa1334beedbf49d1dcc4e74`,
  X `6aa1335beedbf49d1dcc53c9`, both published clean with no false 409s.
  Instagram `6aa13371152501a677b7757b` published clean. The TikTok
  `posts_create_post` call itself returned an "MCP server connection lost"
  error client-side; checked `posts_list` before retrying per the runbook's
  guidance and found the post had actually been created and published
  (`6aa1337d152501a677b77a11`), so no duplicate was sent. This was a dynamic
  topic outside the queue (queue still fully Complete), so no sheet row was
  updated.
- 2026-09-10 — twenty-eighth run, dynamic topic ("HMRC's AI Just Recovered
  £10 Billion. Small Business Is 62% of Why"), queue still fully exhausted
  (318 rows Complete, no fresh Pending rows found on re-check). No
  `PENDING-PUBLISH.md` backlog and nothing orphaned since 2026-09-09
  (`origin/main` HEAD matched that run's own logged commit exactly). Push
  access verified first (local `main` was one commit behind `origin/main`,
  a plain fast-forward, fixed with `git branch -f main origin/main`).
  `ffmpeg` and `imagemagick` needed installing on this container; `npm
  install` run fresh in `engine/`. Timeliness check (Simply Business's
  47%/19% AI-adoption story, QuickBooks' Early Fall 2026 ChatGPT/Claude
  integration, DeepSeek distillation advisory, Meta ad-review and OpenAI
  litigation stories) found nothing both fresh and UK-small-business-
  actionable enough to lead with, so researched a grounded angle instead:
  HMRC's July 2026 Transformation Roadmap and its AI-supported £10bn
  recovery in 2025/26, paired with the GOV.UK-sourced finding that small
  business is 62% (£36.7bn) of the UK's £59.2bn 2024/25 tax gap, and
  Making Tax Digital for Income Tax's live 6 April 2026 start. Framed as
  a cost/risk piece, not growth, per the no-income-promises rule.
  Illustration used the subject-left, clear-right convention throughout
  (3:2, 4:5, 9:16): a UK small business owner at a desk organising digital
  folders and a ticked checklist beside a glowing shield icon. All three
  illustrations, both covers and the hybrid video QC'd clean on the first
  generation and first render, no regenerations needed; 9:16 background
  pixel-sampled clean top to bottom (no seam). Higgsfield balance was
  healthy (571.83 credits) so a real `kling3_0_turbo` animation ran;
  `media_import_url` worked cleanly, no `SignatureDoesNotMatch`. Draft
  presented and approved by Prad in-session before any publish call. Blog
  post 6872, https://kaizenaiconsulting.com/hmrc-ai-tax-gap-small-business/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6aa25f3eb83ca4d531ef1ac8`, X `6aa25f4c057f6d7728c2efa6`, Instagram
  `6aa25f5159a9768398cbf3e1`, TikTok `6aa25f548d807284b40c93a6`, all
  confirmed published clean via `posts_get`, no false 409s this run. This
  was a dynamic topic outside the queue (queue still fully Complete), so no
  sheet row was updated.
- 2026-09-11 — twenty-ninth run, dynamic topic ("38 UK Small Businesses Close
  Every Day Over Late Payments. Here's the AI Fix."), queue still fully
  exhausted (zero Pending rows on re-check). No `PENDING-PUBLISH.md` backlog
  and nothing orphaned since 2026-09-10 (`origin/main` HEAD matched that run's
  own logged commit exactly). Push access verified first; local `main` was
  stale behind `origin/main`, the recurring caching artefact logged since
  2026-08-21, fixed with `git branch -f main origin/main`. `npm install` run
  fresh in `engine/`; `ffmpeg`, `ffprobe` and `imagemagick` needed installing
  on this container. Timeliness research (OpenAI's Agents API beta, Microsoft
  data-centre expansion, Anthropic's threat-intelligence report, Xero's JAX
  platform, WhatsApp Business agents) found nothing both fresh and
  UK-small-business-actionable enough to lead with, so built a grounded angle
  instead. Dropped the widely recycled "£50bn owed / 50,000 closures" figures
  once search showed they trace to 2020 Tide research and an undated FSB
  report, the same discipline applied on 08-18, 08-19 and 09-02, and used the
  DBT/Small Business Commissioner research (London Economics, July 2025)
  instead: £26bn owed at any time, £17,000 average per affected business, 1.5m
  businesses (28%) hit a year, ~£11bn annual cost to the economy, 14,000
  closures a year (38 a day), 86 hours a year spent chasing. Paired with the
  Small Business Protections Bill (introduced to the Lords 19 May 2026,
  committee stage, not expected in force before 2027) and the AI credit-control
  tools available now. Framed as cost/cash-flow protection, not growth, per the
  no-income-promises rule. Illustration used the subject-left, clear-right
  convention throughout. Art needed several regenerations: the 3:2 and the
  first 4:5 both came back with the background-panel seam (recurring since
  2026-08-04), fixed with the single-canvas wording; the next 4:5 and 9:16 both
  painted literal "AI" lettering into the spark icon (same failure as
  2026-09-09) plus a glyph-like mark where a checkmark was asked for, fixed by
  banning checkmarks and tick shapes outright and naming the 'AI' letters
  explicitly; the following 9:16 then overshot confinement to 99% frame width
  and was fixed with a hard "right 65% completely empty" instruction, landing
  at 55%. Higgsfield balance was healthy (556.83 credits) so a real
  `kling3_0_turbo` animation ran; `media_import_url` worked cleanly, no
  `SignatureDoesNotMatch`. **First render caught a new failure mode worth
  keeping: the i2v generation warped a glyph-like artefact into the calendar
  icon that was not in the source illustration**, caught by cropping and
  zooming the QC frame rather than eyeballing it at full size; regenerated once
  per the runbook's warp rule and clean on the rebuild across all checked
  frames (2.5/6/8/10/12.5/15.5/17.3/17.6/18.5/20/21s). Draft presented and
  approved by Prad in-session before any publish call. Blog post 6875,
  https://kaizenaiconsulting.com/late-payment-ai-fix/, Google Business post
  (accepted, PROCESSING at submission), LinkedIn `6aa3b5accda23fa1a580f43c`,
  X `6aa3b5c04d0e6f2d2e7acf62`, Instagram `6aa3b5ddcda23fa1a581047d`, all
  published clean with no false 409s. The TikTok `posts_create_post` call
  returned "MCP server connection lost" client-side, the same error as
  2026-09-09; checked `posts_list` before retrying per the runbook and found
  the post had actually been created (`6aa3b5e7cda23fa1a5810771`), so no
  duplicate was sent, and it confirmed published on the next `posts_get`.
  Dynamic topic outside the queue, so no sheet row was updated. Prad then set
  a new content direction in the same session, now recorded in its own
  2026-09-11 section: ~60s videos, generated footage mixed with b-roll, the
  video as a summary of the blog post, trending topics leading topic choice,
  and a social-media-manager standard for the captions. Four questions about
  that direction (60s timeline structure, b-roll source, voiceover, credit
  budget) were put to him and are still open at the end of this run.
- 2026-09-12 — thirtieth run, dynamic topic ("43% of UK Businesses Were
  Breached This Year. Almost None Have an AI Policy For It."), queue still
  fully exhausted (zero Pending rows on re-check). No `PENDING-PUBLISH.md`
  backlog and nothing orphaned since 2026-09-11 (`origin/main` HEAD matched
  that run's own logged commit exactly). Push access verified first; local
  `main` was stale behind `origin/main`, the recurring caching artefact
  logged since 2026-08-21, fixed with `git branch -f main origin/main`.
  `npm install` run fresh in `engine/`; `ffmpeg` and `imagemagick` needed
  installing on this container. Timeliness research (Meta's Stilla
  acquisition, personal AI agents, Anthropic's threat-intelligence report
  and researcher resignation, OpenAI's optical-manufacturing expansion, the
  47%/19% AI-adoption story already covered 09-09) found nothing both fresh
  and UK-small-business-actionable enough to lead with, so built around the
  UK government's Cyber Security Breaches Survey 2025/2026 (DSIT/Home
  Office, Ipsos, 2,112 businesses, published April 2026) instead, not
  previously used in this pipeline: 43% of UK businesses breached in the
  last 12 months (~612,000 businesses), only around a quarter of businesses
  using/adopting AI have any security practices for it, phishing behind 85%
  of breaches, and patchy basics (30% risk assessment, 47% cyber insurance,
  47% 2FA, 36% VPN). Framed as a cost/risk piece naming shadow AI as the
  mechanism, not growth, per the no-income-promises rule. Illustration used
  the subject-left, clear-right convention throughout (3:2, 4:5, 9:16): a UK
  small business owner at a laptop beside an open, unlatched padlock and a
  small AI chat-bubble icon. All three illustrations, both covers and the
  hybrid video QC'd clean on the first generation and first render, no
  regenerations needed; 9:16 background pixel-sampled uniform top to bottom
  (231,236,242), no seam. The four open questions from the 2026-09-11
  direction (60s timeline structure, b-roll source, voiceover, credit
  budget) were still unanswered at the start of this run, so rather than
  invent those specifics the video was built in the existing proven ~22s
  hybrid format (same as 09-11's actual output) and the questions were put
  to Prad again alongside the draft; he approved proceeding without
  answering them, so today's video stayed in the established format and the
  four questions remain open for a future run to resolve. Higgsfield balance
  was healthy (526.83 credits) so a real `kling3_0_turbo` animation ran;
  `media_import_url` worked cleanly, no `SignatureDoesNotMatch`. Draft
  presented and approved by Prad in-session before any publish call. Blog
  post 6878, https://kaizenaiconsulting.com/ai-security-policy-gap/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6aa51022c90d7f4bc4567fcf`, X `6aa51032c90d7f4bc456856e`, Instagram
  `6aa5103bf0269eb3b998fac3`, TikTok `6aa51044c90d7f4bc4568b3f` (sat in
  `publishing` for the usual cover-image-stitch delay before confirming),
  all confirmed published clean via `posts_get`, no false 409s this run.
  Dynamic topic outside the queue, so no sheet row was updated.
- 2026-09-14 — cleared the 2026-09-13 backlog, "Google Just Made Its Windows
  AI Free. Microsoft Still Wants £30 a Month for Copilot." No
  `PENDING-PUBLISH.md` file existed, but a full asset set (3:2/4:5/9:16
  illustrations and a hybrid video) had been pushed to `main` on 2026-09-13
  with no matching Run log entry, the same orphaned-draft pattern hit
  repeatedly since 08-13. Git history showed Prad had already reviewed it and
  caught one error ("Windows Gemini" instead of "Google's Gemini" in a video
  point label), which was fixed and rebuilt into `-r2` before the session
  ended without a final approval or publish call. Confirmed via `posts_list`
  that nothing had gone live (last published post was 2026-09-12). Push
  access verified first (local `main` was one commit behind `origin/main`,
  the recurring stale-ref caching artefact logged repeatedly since 2026-08-21,
  fixed with `git fetch origin main && git branch -f main origin/main`).
  `npm install` run fresh in `engine/`. The blog post and captions were never
  persisted (as usual for this failure pattern), so rewrote both from
  scratch, re-verifying the core claim against fresh web search rather than
  trusting the old config text blind: Google shipped a native Gemini desktop
  app for Windows on 10 September 2026, free, competing directly with
  Microsoft 365 Copilot's £30/user/month UK add-on price; Google's own AI Pro
  tier is £18.99/month for higher usage; and Google's more autonomous Spark
  agent is not available in the UK, a genuine caveat against treating this as
  a clean swap. Reused the existing covers, 9:16 base and the corrected `-r2`
  video at no extra Gemini or Higgsfield spend. Draft (video, both covers,
  blog post, all captions) presented for approval and approved by Prad
  in-session before any publish call. Blog post 6881,
  https://kaizenaiconsulting.com/gemini-windows-free-copilot/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6aa7a0c181e0939c50a9cf92`, X `6aa7a0d0336585f0c63792f0`, Instagram
  `6aa7a0ee7eab6c277e65e5cc`, TikTok `6aa7a0f1bac3a0c33c9335d2` (sat in
  `publishing` for the usual cover-image-stitch delay before confirming),
  all confirmed published clean via `posts_get`, no false 409s this run.
  This was a backlog/dynamic topic outside the queue, so no sheet row was
  updated; the queue's next Pending row (still fully exhausted as of
  2026-09-12) remains untouched for a future run.
- 2026-09-15 — thirty-third run, dynamic topic ("A Third of UK Firms Already
  Use 'Bossware'. The Government Just Opened a Consultation on It."), queue
  still fully exhausted (zero Pending rows on re-check). No
  `PENDING-PUBLISH.md` backlog and nothing orphaned since 2026-09-14
  (`origin/main` HEAD matched that run's own logged commit exactly, no local
  stale-ref issue this time). Push access verified first, clean. `npm
  install` run fresh in `engine/`; `ffmpeg` and `imagemagick` needed
  installing on this container. Timeliness research (47%/19% AI-adoption
  story already covered 09-09, September AI product-launch roundups, Autumn
  Budget 2026 predictions with no AI-tax specifics yet) found nothing both
  fresh and UK-small-business-actionable enough to lead with, so built
  around the DBT's live consultation on "workplace monitoring technologies"
  instead (opened 8 July 2026, closes 30 September 2026, part of the
  Employment Rights Act 2025 reform programme), paired with the Chartered
  Management Institute's survey of 900+ UK managers finding a third of UK
  organisations already use some form of "bossware" (login tracking 39%,
  browser history 36%, email monitoring 35%), and the ICO's existing 2023
  guidance that monitoring already has to be lawful, necessary, proportionate
  and transparent under UK GDPR. Framed as a cost/compliance piece (audit
  what your tools collect before the rules tighten), not growth, per the
  no-income-promises rule. Illustration used the subject-left, clear-right
  convention throughout (3:2, 4:5, 9:16): a UK small business owner at a
  laptop beside a dashboard graphic and a stylised eye icon representing
  monitoring software. All three illustrations, both covers and the hybrid
  video QC'd clean on the first generation and first render, no
  regenerations needed; 9:16 background uniform top to bottom, no seam, no
  literal lettering in the icons. Higgsfield balance was healthy (234.33
  credits) so a real `kling3_0_turbo` animation ran; `media_import_url`
  worked cleanly, no `SignatureDoesNotMatch`. The four open questions from
  the 2026-09-11 direction (60s timeline structure, b-roll source,
  voiceover, credit budget) are still unanswered, so the video was built
  again in the existing proven ~22s hybrid format, same as 09-12 and 09-14,
  and the questions were put to Prad again alongside the draft rather than
  guessed at. Draft (video, both covers, blog post, all captions) presented
  for approval via SendUserFile and a push notification (session had no live
  user since the scheduled prompt fired); approved by Prad in-session before
  any publish call. Blog post 6884,
  https://kaizenaiconsulting.com/ai-staff-monitoring-consultation/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6aa8f6a6f0287d2269d5f707`, X `6aa8f6b33f9eff8a01408d09`, Instagram
  `6aa8f6bce90b602a47065a02`, both published clean with no false 409s. The
  TikTok `posts_create_post` call itself returned an MCP timeout client-side,
  the same pattern as 09-09 and 09-11; checked `posts_list` before retrying
  per the runbook and found the post had actually been created
  (`6aa8f6bf44f8409a6c9ff4c2`), so no duplicate was sent; it sat in
  `publishing`/`processing` for about two minutes (the usual
  cover-image-stitch delay) before confirming published via the raw
  `posts_get_post` status (empty `platformPostUrl`, the known non-failure
  case). Dynamic topic outside the queue, so no sheet row was updated; the
  queue's next Pending row (still fully exhausted as of 2026-09-12) remains
  untouched for a future day.
- 2026-09-16 — thirty-fourth run, dynamic topic ("Companies House ID
  Verification Is Live. So Are the Scammers Copying It."), queue still fully
  exhausted (318 rows Complete, zero Pending on re-check). No
  `PENDING-PUBLISH.md` backlog and nothing orphaned since 2026-09-15
  (`origin/main` HEAD matched that run's own logged commit exactly). Push
  access verified first, clean. `npm install` run fresh in `engine/`; `ffmpeg`
  and `imagemagick` needed installing on this container. Timeliness research
  (47%/19% AI-adoption story already covered 09-09, DeepSeek-V4.1-Flash and
  other September model launches, cash-admin-burden survey with a weak AI tie,
  autumn Budget predictions with nothing confirmed on AI/tax yet) found
  nothing both fresh and UK-small-business-actionable enough to lead with, so
  built around Companies House's mandatory director/PSC identity verification
  rollout (live since 18 November 2025, transition period to 17 November
  2026, criminal offence if missed) instead, paired with Companies House's own
  warning about phishing emails exploiting that exact rollout and Shufti's
  Identity Fraud Index Report 2026 (deepfake-powered identity fraud projected
  up nearly 495% in 2026, AI-generated fake documents up almost 3,900% year on
  year, the fastest-growing category). Framed as a cost/risk piece (a genuine
  compliance deadline and a scam copying it landing in the same inbox), not
  growth, per the no-income-promises rule; checked the deepfake-fraud topic
  against the Run log first since deepfake scams were covered under the old
  trades framing before 2026-09-06, and confirmed this angle (Companies House
  ID verification plus the scam warning) had not been used. Illustration used
  the subject-left, clear-right convention throughout (3:2, 4:5, 9:16): a UK
  small business owner at a laptop beside a large ID card icon under a
  magnifying glass with a warning triangle and a fainter duplicate card behind
  it. All three illustrations, both covers and the hybrid video QC'd clean on
  the first generation and first render, no regenerations needed; 9:16
  background pixel-sampled uniform top to bottom (231-232/239-241/248-251),
  no seam. Higgsfield balance was healthy (219.33 credits) so a real
  `kling3_0_turbo` animation ran; `media_import_url` worked cleanly, no
  `SignatureDoesNotMatch`. The four open questions from the 2026-09-11
  direction (60s timeline structure, b-roll source, voiceover, credit budget)
  are still unanswered, so the video was built again in the existing proven
  ~22s hybrid format, same as every run since 09-12. Draft (video, both
  covers, blog post, all captions) presented for approval via SendUserFile and
  a push notification (session had no live user since the scheduled prompt
  fired); approved by Prad in-session before any publish call. Blog post
  6887, https://kaizenaiconsulting.com/companies-house-id-verification-scam-warning/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6aaa4ec9795e85eb77c0896a`, X `6aaa4ed8e36b210dcc794646`, Instagram
  `6aaa4ee2b2957973e4f7b2a3`, both confirmed published clean via `posts_get`,
  no false 409s this run. TikTok `6aaa4ee68431003ec9bf2a02` sat in
  `publishing`/`processing` for about three minutes (longer than the usual
  cover-image-stitch delay but with `publishAttempts: 0` and no error
  throughout) before confirming published via the raw `posts_get_post` status
  (empty `platformPostUrl`, the known non-failure case). Dynamic topic outside
  the queue, so no sheet row was updated; the queue's next Pending row (still
  fully exhausted) remains untouched for a future day.
- 2026-09-19 — thirty-fifth run, dynamic topic ("AI Is Already Shopping For
  Your Customers: What UK Small Businesses Need to Do Before Christmas"),
  queue still fully exhausted (318 rows Complete, zero Pending on re-check).
  No `PENDING-PUBLISH.md` backlog and nothing orphaned since 2026-09-16
  (`origin/main` HEAD matched that run's own logged commit exactly). Push
  access verified first (a stale local `main` briefly looked like a
  non-fast-forward problem; `git branch -f main origin/main` resolved it, the
  same recurring caching artefact logged since 2026-08-21). `ffmpeg` and
  `imagemagick` needed installing on this container; `npm install` run fresh
  in `engine/`. Timeliness research (OpenAI/Anthropic/Google coordinating on
  an AI safety standards body, Microsoft Copilot vs Google Gemini pricing
  already covered 09-14, AI scam waves already covered 09-04/09-16, Autumn
  Budget 2026 predictions with nothing AI-specific confirmed) found nothing
  both fresh and UK-small-business-actionable enough to lead with, so built
  around Adyen's 2026 UK retail report instead (AI shopping assistant use
  more than doubled to 28% from 12%, 44% of shoppers open to letting AI
  complete the whole purchase) paired with Similarweb's UK AI-referral
  traffic data (50.2 million shopping-intent visits a month to UK retail,
  traffic up 180% year on year and converting 42% better than average) and
  John Lewis's £800m AI-shopping push into Gemini and ChatGPT, framed around
  Black Friday and Small Business Saturday (5 December) readiness. Illustration
  used the subject-left, clear-right convention throughout (3:2, 4:5, 9:16): a
  UK small business owner holding a wrapped gift box beside a phone showing a
  glowing chat-bubble/shopping-bag AI icon, with wrapped gifts at her feet. The
  3:2 and 4:5 were clean on the first pass; the first 9:16 came back with the
  known hard background-panel seam (recurring since 2026-08-04), confirmed by
  pixel sampling (light paper tone on the left, a distinctly darker blue-grey
  block on the right from about 55% width), fixed on a second generation with
  an explicit single-flat-hex-colour instruction; that second generation fixed
  the seam but overshot confinement to about 72% frame width (past the video's
  58-86%-width label column), fixed on a third generation by dropping the
  counter/table prop entirely and tightening the confinement instruction to
  30%, landing at a clean 40%. Higgsfield balance was healthy (204.33 credits
  pre-generation) so a real `kling3_0_turbo` animation ran; `media_import_url`
  worked cleanly, no `SignatureDoesNotMatch`. Hybrid video QC'd clean on the
  first render across all checked frames (2.5s/6s/12.5s/15.5s/17.3s/17.6s/20s).
  The four open questions from the 2026-09-11 direction (60s timeline
  structure, b-roll source, voiceover, credit budget) are still unanswered, so
  the video was built again in the existing proven ~22s hybrid format, same as
  every run since 09-12, and the questions were put to Prad again alongside
  the draft. Draft (video, both covers, blog post, all captions) presented for
  approval via SendUserFile and a push notification (session had no live user
  since the scheduled prompt fired); approved by Prad in-session before any
  publish call. Blog post 6890,
  https://kaizenaiconsulting.com/ai-shopping-assistants-uk-small-business/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6aae39cbd41a0decd5026000`, X `6aae39dbadc08b99ae43ac74`, Instagram
  `6aae39eef2ee843b24938897`, all confirmed published clean via `posts_get`,
  no false 409s this run. TikTok `6aae39f5d41a0decd50263e5` sat in
  `publishing`/`processing` past the usual cover-image-stitch delay before
  confirming published (`publishAttempts: 0`, no error throughout). Dynamic
  topic outside the queue, so no sheet row was updated; the queue's next
  Pending row (still fully exhausted) remains untouched for a future day.
- 2026-09-21 — thirty-sixth run, cleared a same-pattern orphaned draft from
  2026-09-20 ("UK AI Adoption Tripled Since 2023. Depth Didn't."), queue
  still fully exhausted (318 rows Complete, zero Pending on re-check). No
  `PENDING-PUBLISH.md` file existed, but a full asset set (3:2/4:5/9:16
  illustrations and a hybrid video) had been pushed to `main` on 2026-09-20
  with no matching Run log entry, no orphan note, and the local dev branch's
  `HEAD` already sitting on that exact commit, so the previous session ended
  mid-draft rather than mid-review. Confirmed via `posts_list` that nothing
  had gone live for this topic (last published post was still 2026-09-19's).
  Push access verified first, clean, no stale-ref issue. `npm install` run
  fresh in `engine/`; `ffmpeg` and `imagemagick` needed installing on this
  container. The blog post and captions were never persisted (as usual for
  this failure pattern), so rewrote both from scratch, re-verifying every
  claim against fresh web search rather than trusting the committed asset
  text blind. That check caught a real problem: the pre-built video's third
  stat point, "Microbusinesses lag 45%", did not source to anything in
  either the ONS's *Artificial intelligence in UK businesses: 2023 to 2026*
  report or any other UK AI-adoption data found, the same unsourced-figure
  failure mode logged on 2026-08-18, 08-19, 09-02 and 09-10. Corrected it to
  "Micro firms: just 14% use AI.", sourced to DSIT's AI Adoption Research
  (3,500 UK businesses, February to May 2025 fieldwork: 14% microbusinesses
  versus 36% large firms), and kept the other two points and the stat card
  (12% to 35% tripling, 1.6 tools average, only 10% of adopters extensive,
  all confirmed against the ONS report directly). Reused the existing
  covers and 9:16 illustration at no new Gemini spend; re-animated a fresh
  `kling3_0_turbo` clip from the existing illustration (Higgsfield balance
  174.33 credits pre-generation) since the original clip wasn't persisted
  either, then rebuilt with `render_hybrid.sh` and pushed as `-r2`. Hybrid
  video QC'd clean on the first render across all checked frames
  (2.5s/6s/12.5s/15.5s/17.3s/17.6s/20s), corrected point legible and clear of
  the rail. Pushed the `-r2` commit to the dev branch and then fast-forward
  to `main` directly, consistent with the runbook's requirement that every
  asset resolve from the default branch. Draft (video, both covers, blog
  post, all captions) presented for approval via `SendUserFile` and a push
  notification (session had no live user since the scheduled prompt fired);
  approved by Prad in-session before any publish call. Blog post 6893,
  https://kaizenaiconsulting.com/uk-ai-adoption-tripled-shallow-use/, Google
  Business post (accepted, PROCESSING at submission), LinkedIn
  `6ab0dbc6fa32a155d1248a72`, X `6ab0dbd3caa6a1c435525ccc`, Instagram
  `6ab0dbeecaa6a1c43552643c`, all confirmed published clean via `posts_get`,
  no false 409s this run. TikTok `6ab0dbf669bd4e6139073060` sat in
  `publishing`/`processing` for the usual cover-image-stitch delay before
  confirming published. Dynamic/recovered topic outside the queue, so no
  sheet row was updated; the queue's next Pending row (still fully
  exhausted) remains untouched for a future day.
- 2026-09-22 — thirty-seventh run, dynamic topic ("44% of UK Small Businesses
  Know About Agentic AI. Only 5% Use It"), queue still fully exhausted (zero
  Pending rows on re-check). No `PENDING-PUBLISH.md` backlog and nothing
  orphaned since 2026-09-21 (`origin/main` HEAD matched that run's own logged
  commit exactly). Push access failed on the first `git push --dry-run origin
  main` with a non-fast-forward rejection, the recurring stale-ref caching
  artefact logged repeatedly since 2026-08-21, fixed with `git fetch origin
  main && git branch -f main origin/main`. `npm install` run fresh in
  `engine/`; `ffmpeg` and `imagemagick` needed installing on this container.
  Timeliness research found nothing both fresh and UK-small-business-
  actionable enough to lead with (the 47%/19% adoption story already covered
  09-09, Autumn Budget 2026 predictions with nothing AI-specific confirmed),
  so built around a new, not-previously-used source instead: the Small
  Business Institute/Accio survey of 1,000 UK small business owners (August
  2026, via PR Newswire), which found 44% have heard of agentic AI but only 5%
  use it regularly, alongside 68% wanting to learn more, 60% seeing a
  work-life-balance upside, and only 5% of current AI users pointing it at
  anything beyond content/marketing. Illustration used the subject-left,
  clear-right convention throughout (3:2, 4:5, 9:16): a UK small business
  owner watching a small AI agent orb autonomously organise a stack of
  documents and an envelope. All three illustrations and both covers were
  clean on the first generation, no regenerations needed; 9:16 background
  pixel-sampled uniform top to bottom, no seam. Higgsfield balance was healthy
  (127.33 credits pre-generation) so a real `kling3_0_turbo` animation ran;
  `media_import_url` worked cleanly, no `SignatureDoesNotMatch`; generation
  took about 9 minutes. **First hybrid render caught a new failure mode worth
  keeping**: the hook headline's first line overlapped the fixed K logo in the
  top-left corner, because the hook block is right-aligned across the full
  width (`app_info.jsx` `Hook()`, top:168, left/right:MARGIN) and a wide first
  line reaches back far enough to collide with `Mark()`'s logo at
  top:150/left:90/width:96; not previously logged. Fixed by shortening the
  hook's first line from "44% HAVE HEARD OF" to "44% KNOW OF" so the
  right-aligned text clears the logo, then rebuilt from the same footage at no
  extra Higgsfield spend; QC passed clean on the rebuild across all checked
  frames (2.5s/6s/12.5s/15.5s/17.3s/17.6s/20s). Lesson for future configs:
  keep the hook's first line short (roughly 11 characters or fewer at the
  92px bold Space Grotesk size) whenever the phrasing allows it, since only
  line 1 shares vertical space with the logo. Draft (video, both covers, blog
  post, all captions) presented for approval via `SendUserFile` and a push
  notification (session had no live user since the scheduled prompt fired);
  approved by Prad in-session before any publish call. Blog post 6896,
  https://kaizenaiconsulting.com/agentic-ai-awareness-gap/, Google Business
  post (accepted, PROCESSING at submission), X `6ab232bb8b94ded0e9dc5f44`,
  LinkedIn `6ab232d128a9ee8f636d0be1` (first comment with the blog and
  Calendly links posted immediately after, confirmed `isReply: False`),
  Instagram `6ab232e98b94ded0e9dc6f9f`, all confirmed published clean via
  `posts_get`, no false 409s this run. TikTok `6ab232f1d7814fbcb771ab6e` sat
  in `publishing` for the usual cover-image-stitch delay before confirming
  published. Dynamic topic outside the queue, so no sheet row was updated;
  the queue's next Pending row (still fully exhausted) remains untouched for
  a future day.
- 2026-09-23 — thirty-eighth run, dynamic topic ("OpenAI Just Halved Its AI
  Prices. Here's Why Your Software Bill Won't Follow."), queue still fully
  exhausted (318/318 Complete, zero Pending on re-check). No
  `PENDING-PUBLISH.md` backlog and nothing orphaned since 2026-09-22 (`main`
  HEAD matched that run's own logged commit exactly). Push access verified
  first, clean. This session's designated branch was a fresh
  `claude/dreamy-lamport-afqcwf`, not `main`; pushed there first, then
  fast-forwarded `main` to match for every asset push, consistent with the
  runbook's requirement that every asset resolve from the default branch (the
  same pattern logged 2026-09-21). `npm install` run fresh in `engine/`;
  `ffmpeg` and `imagemagick` needed installing on this container. Today is a
  Wednesday, a Reactive day on the LinkedIn content calendar (no Playbook or
  Timely slot), so built the standard dynamic-topic hybrid video rather than
  a carousel. Timeliness research found OpenAI's GPT-6 Sol/Luna release
  (22 September, API prices cut roughly 50%) paired with Ramp's AI Index
  showing business AI token usage up 1,001% between January 2025 and April
  2026 against total spend still up 497% in that window, a genuinely fresh,
  UK-relevant, strongly sourced angle not covered before; sense-checked
  against the last ten Run log entries and the last ten published posts to
  confirm no overlap, and checked specifically against the 29 September
  "what AI actually costs" Playbook slot, a different angle (pricing-news
  hook and spend-paradox insight, not a cost listicle) so it was judged clear
  to run. Illustration used the subject-left, clear-right convention
  throughout (3:2, 4:5, 9:16): a small business owner examining a large price
  tag split in half by a glowing blue line, beside a smaller, static, unchanged
  invoice card. The 3:2 and 4:5 were clean on the first generation; the 9:16
  came back at a noticeably lower resolution (768x1376) with a more abstract,
  fragmented rendering of the same tag-and-card idea than the other two
  ratios, but the background was pixel-sampled uniform top to bottom with no
  seam and the composition still read clearly once animated, so it was kept
  rather than spending a regeneration on a stylistic-only issue. **Higgsfield
  balance was 14.33 credits, below the ~15-credit cost of one
  `kling3_0_turbo` generation and well below the ~35 floor**, so per the
  runbook's 2a fallback the i2v call was skipped entirely and the video was
  built from an 11s static clip of the 9:16 illustration via ffmpeg instead;
  flagged to Prad in the draft presentation. Hybrid video QC'd clean on the
  first render across all seven checked frames (2.5s/6s/12.5s/15.5s/17.3s/
  17.6s/20s), hook's first line ("AI JUST GOT", 11 characters) kept short per
  the 2026-09-22 logo-collision lesson, no overlap. Draft (video, both
  covers, blog post, all captions) presented for approval via `SendUserFile`
  and a push notification (session had no live user since the scheduled
  prompt fired); approved by Prad in-session before any publish call. Blog
  post 6899, https://kaizenaiconsulting.com/ai-price-cut-software-bill/,
  Google Business post (accepted, PROCESSING at submission), LinkedIn
  `6ab38573250c75f3a9ac79ea` (first comment with the blog and Calendly links
  posted immediately after publish), Instagram `6ab385899d24dc04f49185d8`,
  TikTok `6ab3859203c2093e2920b3cf`, X `6ab385a9250c75f3a9ac8026`, all
  confirmed published clean via `posts_get`, no false 409s this run;
  Instagram and TikTok both sat in `publishing` for the usual
  cover-image-stitch delay before confirming. **New observation**: the
  LinkedIn account now resolves to a personal profile ("Prad Patel") rather
  than the company page for the first time in this log, suggesting the
  personal-profile connection flagged as a growth lever in the 2026-09-21
  LinkedIn rules may now be in place; worth Prad confirming, since the
  600-1,100-character and Tue/Wed/Thu rules were tuned against company-page
  data. Dynamic topic outside the queue, so no sheet row was updated; the
  queue's next Pending row (still fully exhausted) remains untouched for a
  future day.
- 2026-09-24 — thirty-ninth run, Playbook day (Thursday, under the original
  Tue/Thu-Timely calendar; superseded mid-run, see below), topic "Six
  questions before you buy any AI tool", the next dated row in the LinkedIn
  content calendar. No `PENDING-PUBLISH.md` backlog. Found a same-pattern
  unlogged item instead: the 2026-09-22 Playbook carousel ("The five jobs
  worth automating first") had actually published cleanly to LinkedIn
  (confirmed live, `6ab26fa2e211697e6a840ca7`, to the Kaizen company page
  since the personal-profile split hadn't happened yet that morning) but the
  matching blog post, Google Business post, Instagram and TikTok posts were
  never sent and never logged. Built the missing blog post, GMB summary and
  IG/TikTok captions from the existing assets and presented for approval;
  Prad confirmed it as already handled and to close it without further
  publishing, so no blog/GMB/social went out for that topic beyond the
  LinkedIn post already live.

  Push access verified first, clean. `npm install` run fresh in `engine/`;
  `ffmpeg` and `imagemagick` needed installing on this container. Built
  today's carousel per step 5a: six new item icons (task, data, cost, team,
  alert, calendar) added to `carousel_html.py`'s `ICONS` dict, since the
  existing set was specific to the five-jobs deck. PDF (8 slides, 1080x1350)
  and the 51.6s video QC'd clean on the first render across all slides, no
  regeneration needed.

  **Standing change, set by Prad mid-run:** Playbook moves from one day a
  week to two, Monday and Thursday. Today's run stayed on its original
  Thursday slot; the next Playbook does not run before Monday 28 September.
  The old Thursday Timely slot is retired, its dated topics folded into the
  new Thursday Playbook slot on the same dates. `RUNBOOK.md` updated
  throughout (the day-mapping table, step 5a, the personal-profile routing
  rule, the LinkedIn day cap, the full dated schedule).

  Playbook days have no Gemini illustration step (6/7 are skipped for the
  carousel build), which left blog and Google Business with no cover image;
  this was a known gap flagged on both the 09-22 backlog and today's first
  draft. Prad confirmed a generated cover should be built. First Gemini
  generation baked the letters "AI" onto the chip icon in the illustration,
  breaking the no-AI-lettering rule; regenerated once with an explicit
  no-lettering instruction on the icon itself, clean on the second pass.
  Composited with `render_cover.sh` (1200x800, no footer) same as any other
  day's 3:2 blog cover. This is now the standing approach for every future
  Playbook day's blog/GMB image.

  Draft (carousel PDF, video, blog post, all captions, cover) presented for
  approval; approved by Prad in-session, who also gave the Monday/Thursday
  schedule change and the cover-image go-ahead in the same reply. Blog post
  6902, https://kaizenaiconsulting.com/six-questions-ai-tool/, Google
  Business post (accepted, PROCESSING at submission). LinkedIn personal
  profile `6ab4ddde85354a79da7dee15` (document post, carousel PDF, first
  comment posted atomically), confirmed published clean, no false 409.
  Kaizen company page reshare `6ab4de2685354a79da7dfcc3` (reshareUrl, one
  line of commentary), confirmed published clean. Instagram
  `6ab4de2c85354a79da7dfe40`, confirmed published
  (instagram.com/reel/DdqcvjoDFbb/). TikTok `6ab4de3485354a79da7dff99`
  (carousel video, required TikTok consent fields set), confirmed published;
  `platformPostUrl` came back empty, the known non-failure case. One
  `posts_create_post` call (the LinkedIn personal post) hit a 60s MCP
  timeout with no response, but `posts_list` immediately after showed it had
  actually published, so no retry was needed, consistent with the runbook's
  note that a failed-looking response can still mean the post went out. X
  skipped, consistent with the 09-22 precedent: Playbook days generate no
  4:5 cover, so there is no asset for X's post. No sheet row to update, this
  topic comes from the dated calendar, not the Google Sheet queue.- 2026-09-26 — fortieth run (Saturday, no LinkedIn), dynamic topic "AI Scam
  Reports Are Up 395%. The Typo Test Won't Save You.", queue still fully
  exhausted (no Pending rows). Push dry-run first hit the stale local `main`
  ref artefact again, fixed with `git branch -f main origin/main`. Found a
  same-pattern orphaned draft from 2026-09-25 ("AI won't wreck your energy
  bill": covers, 9:16 and hybrid video pushed to `main` but never logged,
  captioned or published; confirmed nothing live via `posts_list`). Rebuilt
  its blog and captions and presented it first; **Prad rejected the topic**
  and asked for the next one, so the 09-25 assets stay on `main` unused and
  that topic should not be re-offered. Replacement topic from the BBC Wales
  investigation (21 Sep) into AI-written emails impersonating UK food
  festivals to take stall fees from small traders, with Report Fraud's 395%
  rise in AI-linked reports and UK Finance's £576.4m APP loss figure.
  Illustrations: 4:5 clean first time; 3:2 regenerated once (fishing hook ran
  into the top-right headline zone; the second came back with a slightly
  deeper blue-grey background, accepted); 9:16 regenerated once for the known
  panel/box background fault. Higgsfield balance 46.33, so a real
  `kling3_0_turbo` animation ran (~15 credits, ~31 left, below the ~35
  floor). First hybrid render had points one and two touching; shortened the
  point text and set `labelFontSize` 36, re-rendered from the same clip.
  Prad approved in-session but asked for a catchier hook built on the big
  fact, so the hook, both covers and every caption opener were reworked to
  lead with 395% and published as `-r2` files. **Lesson:** a 15-character
  first hook line ("AI SCAM REPORTS") collides with the K logo exactly like
  the 2026-09-22 case; putting the number on a short first line ("395% MORE")
  fixed it, and the stat card moved to £576.4m so the video does not repeat
  the hook figure. Prad's direction worth keeping: lead the hook with the
  single biggest number. Blog https://kaizenaiconsulting.com/ai-killed-the-typo-test/,
  Google Business post (PROCESSING at submission), X
  `6ab7954e03e69d3595de1c0c` (published), Instagram
  `6ab7953653be563e8239ad94`, TikTok `6ab7953953be563e8239aea0`. LinkedIn
  skipped, Saturday. Dynamic topic, no Sheet row touched.
- 2026-09-27 — forty-first run (Sunday, no LinkedIn), dynamic topic ("£26
  Billion in Late Payments: How UK Small Businesses Can Let AI Chase It
  Instead"), queue still fully exhausted (confirmed via a full CSV export of
  all 314 rows, zero occurrences of "Pending"). No `PENDING-PUBLISH.md`
  backlog and nothing orphaned since 2026-09-26 (`main` HEAD matched that
  run's own logged commit before this run's changes). Push dry-run hit the
  recurring stale local-`main`-ref artefact again (non-fast-forward
  rejection), fixed as usual with `git fetch origin main && git branch -f
  main origin/main`. `npm install` run fresh in `engine/`; `ffmpeg`,
  `ffprobe` and `imagemagick` needed installing on this container. Sense-
  checked candidates against the last ten Run log entries; the 47%/19%
  adoption story and the Accio agentic-AI survey were both already covered,
  and the Novuna energy-adoption-barrier story sat too close to the topic
  Prad rejected the day before, so built instead around a genuinely fresh,
  government-sourced angle: research commissioned by the Department for
  Business and Trade and the Office of the Small Business Commissioner (via
  London Economics) finding UK businesses owed £26 billion in late payments
  at any given time and losing 133 million staff hours a year chasing it,
  paired with the Small Business Protections Bill now before Parliament,
  described as the biggest late-payment crackdown in 25+ years. Illustration
  used the subject-right, clear-left convention (owner at a desk, AI orb
  straightening a leaning stack of overdue invoices into a calm paid pile):
  3:2 and 4:5 clean on the first generation; 9:16 hit the known panel/seam
  background fault again and needed one regeneration with an explicit
  single-hex-colour instruction (`#EAF0F9`), verified uniform afterwards by
  pixel-sampling six points top to bottom. Higgsfield balance was 31.33
  credits pre-generation, above the ~15-credit floor, so a real
  `kling3_0_turbo` animation ran (~15 credits, ~16 left, below the ~35
  floor, flagged to Prad in the draft). Hybrid video QC'd clean on the first
  render across all seven checked frames (2.5s/6s/12.5s/15.5s/17.3s/17.6s/
  20s): hook's first line ("£26 BILLION", 11 characters) kept short per the
  2026-09-22/09-26 logo-collision lesson, no overlap, and the stat card used
  a different figure (133 million hours) than the hook per Prad's
  lead-with-the-number rule. Draft (video, both covers, blog post, all
  captions) presented for approval via `SendUserFile` and a push
  notification (session had no live user since the scheduled prompt fired);
  approved by Prad in-session before any publish call. Blog post 6908,
  https://kaizenaiconsulting.com/late-payment-ai-invoice-chasing/, Google
  Business post (accepted, PROCESSING at submission), X
  `6ab8c9ccdf67677744a1547a`, Instagram `6ab8c9d046cea0f52cd351e4`, TikTok
  `6ab8c9d346cea0f52cd3528e`, all confirmed published clean via `posts_get`
  after a 60s wait, no false 409s this run. LinkedIn skipped, Sunday.
  Dynamic topic outside the queue, so no sheet row was updated; the queue's
  next Pending row (still fully exhausted) remains untouched for a future
  day.
- 2026-09-28 — forty-second run, Playbook day (Monday, the first under the
  2026-09-24 Monday/Thursday change), topic "Claude Cowork and Projects: set
  up your business so the AI stops forgetting", the next dated row in the
  LinkedIn content calendar tool-tips rotation. No `PENDING-PUBLISH.md`
  backlog and nothing orphaned since 2026-09-27. Push dry-run first hit the
  recurring stale local-`main`-ref artefact (non-fast-forward rejection),
  fixed as usual with `git fetch origin main && git branch -f main
  origin/main`. `npm install` run fresh in `engine/`; `ffmpeg`, `ffprobe` and
  `imagemagick` needed installing on this container. Sheet queue re-checked
  via a full CSV export (still fully exhausted, zero Pending rows), so the
  dated calendar topic ran unmodified.

  Re-verified the tool-tips snapshot before writing: the Claude Cowork/chat
  memory merge (TechCrunch, 25 Aug), OpenAI's self-updating "Dreaming"
  memory system (OpenAI's own announcement, June 2026, 82.8% factual recall
  vs 41.5% on the 2024 system), and Gemini Gems' fixed-instruction model
  (Google's own support forums still showing memory-reaching-Gems issues
  into mid-2026) all held up. Led the hook with a fresh, well-corroborated
  figure instead of the Salesforce 76%/52% stat first turned up (dropped,
  single low-authority source, could not verify a second way, per the
  standing sourcing discipline): Twilio's 2026 Customer Insights Series
  (7,652 consumers, 660 business leaders, 18 countries, published 24 Sep),
  70% of APAC consumers abandoning an AI interaction that lacked context,
  corroborated independently across six outlets. Paired with UK-specific
  supporting figures (HeyBRB's 384 admin-hours-a-year UK owner-operator
  survey, ONS's ~12%-to-~35% UK AI adoption climb) for the required UK
  grounding.

  Built the carousel per step 5a: cover plus six items (one Project per
  job, load repeat documents, shared chat/Cowork memory, the ChatGPT vs
  Gemini trade-off, the storage/privacy angle, test-before-trust) plus a
  closing question slide, reusing the existing icon set with no new icons
  needed. PDF (8 slides, 1080x1350) and the 51.6s video QC'd clean on the
  first render across all sampled slides and frames, no regeneration
  needed. Per the 2026-09-24 standing note, generated a 3:2 blog/GMB cover
  even though Playbook days skip the illustration/hybrid-video steps: the
  first Gemini illustration collided with the headline (artwork ran under
  the top-right text zone), the second attempt fixed the composition but
  introduced a visible background panel/seam (the known panel/box fault),
  and the third attempt came back clean and was used, with the raw
  pre-text illustration pushed to the repo for future rebuilds.

  Draft (carousel PDF, video, blog post, 3:2 cover, all captions) presented
  for approval via `SendUserFile` and a push notification (session had no
  live user since the scheduled prompt fired). Prad approved the draft but
  flagged that Instagram had no cover image, since the 2026-09-22/09-24
  precedent of skipping the 4:5 on Playbook days (no X post, so "no asset
  needed") had also left Instagram's reel with nothing set. Generated a
  dedicated 4:5 portrait illustration (not a crop of the 3:2, which would
  have cut the subject off center-crop) with the top third clear per house
  style, composited with the footer bar, pushed, validated, and re-sent for
  approval; Prad replied "Proceed." **Correction to the 09-22/09-24
  precedent for future Playbook days:** generate the 4:5 for Instagram's
  reel cover even when there is no X post to justify it; X itself stays
  skipped on Playbook days (still no asset intended for it, and adding one
  was outside what was asked).

  Publisher ran clean: blog post 6911,
  https://kaizenaiconsulting.com/claude-cowork-projects-memory-setup/,
  Google Business post (accepted, PROCESSING at submission). LinkedIn
  personal profile document post `urn:li:ugcPost:7510242539178897408`
  (carousel PDF via jsDelivr, first comment posted atomically), confirmed
  published clean, no false 409. Kaizen company page reshare
  `urn:li:ugcPost:7510242578433212418` (reshareUrl, one line of
  commentary), confirmed published clean. Instagram
  `6aba1a7ac6d95e0b13050255`, confirmed published
  (instagram.com/reel/Dd0rNa2iPjJ/). TikTok `6aba1a83c6d95e0b1305039a`,
  confirmed published; `platformPostUrl` came back empty, the known
  non-failure case. No false 409s this run. X skipped, Playbook day
  convention (see correction above). No sheet row to update, this topic
  comes from the dated calendar, not the Google Sheet queue.
- 2026-09-29 — forty-third run (Tuesday, no LinkedIn), dynamic topic
  "900,000 Installs Later: What UK Small Businesses Should Do Before
  Connecting AI to Their Books" (Forbes 15 Sep: Claude for Small Business
  installed 900,000+ times since May, 43 new workflows, 27 new integrations,
  37 partner connectors; Claude Marketplace 23 Sep, 2,000+ connectors; Xero UK
  release). Queue still exhausted, no `PENDING-PUBLISH.md`. Push dry-run again
  hit the stale local `main` artefact, fixed by fast-forwarding to
  `origin/main`. The n8n trigger node names are "Cowork Image Request",
  "Cowork Fetch Request" and "Cowork Publish Request" (`triggerNodeName` is
  required). The 3:2 illustration was regenerated once (artwork under the
  headline). The i2v clip put the first rail point on the gate tick, and
  Higgsfield balance was 16.33 (about 1 left after the 15-credit clip), so no
  re-roll: the clip was scaled to 83% and padded with pad colour 0xE0E9F0
  (measured to match the post-render background within 1 to 2 units) to lift the
  art clear of the rail, rebuilt free with `labelFontSize` 36. Zernio
  `call_tool posts_create_post` takes snake_case args (`media_items`,
  `publish_now`, `tiktok_settings`), camelCase is rejected. Higgsfield needs a
  top-up before the next animated build. Draft approved in-session ("proceed").
  Blog post 6914, https://kaizenaiconsulting.com/claude-small-business-900000-installs/,
  Google Business post (PROCESSING at submission), X `6abb6c17c2e7e87aa9f94302`,
  Instagram `6abb6c2cdcadffc0fb66972c`
  (instagram.com/reel/Dd3QEY1lfjS/), TikTok `6abb6c2fdcadffc0fb669730`, all
  confirmed published clean after 70s, no false 409s. LinkedIn skipped,
  Tuesday. Dynamic topic, no Sheet row touched.
- 2026-09-30 — forty-fourth run (Wednesday, Reactive slot), dynamic topic
  "5x Cheaper: What OpenAI's GPT-6.1 Sol and dots Mean for a UK Small
  Business" (OpenAI DevDay 29 Sep: Sol at $2/$10 per million tokens against
  Astra's $10/$50, cached input $0.10; dots always-on agents, Business Premium
  seat $100 a month per user billed annually, UK Pro access excluded at
  launch per secondary reports). Queue still exhausted, no `PENDING-PUBLISH.md`.
  Push dry-run hit the stale local `main` artefact again (HEAD equalled
  `origin/main`, pushed as `HEAD:main`). Higgsfield balance 1.33, so the
  hybrid video used the static-clip fallback (2a); top-up needed before the
  next animated build. Prad asked for the closing stat card to drop the seat
  price for "Businesses are overspending. Use your AI well, today.", re-rendered
  as `-r2`. Blog post at
  https://kaizenaiconsulting.com/openai-gpt-6-1-sol-dots-small-business/,
  Google Business post (PROCESSING at submission), X `6abcc49af66610d1b0b5024e`,
  Instagram `6abcc49df66610d1b0b50252` (instagram.com/reel/Dd54QGFk0eH/),
  TikTok `6abcc4a0f66610d1b0b5025a` (empty `platformPostUrl`, known
  non-failure), LinkedIn Kaizen page `6abcc4b5f66610d1b0b50474` with first
  comment, all confirmed published, no false 409s. Draft approved in-session
  ("proceed"). Dynamic topic, no Sheet row touched.
- 2026-10-01 — forty-fifth run, Playbook day (Thursday), calendar topic "Fix
  one process before your busiest quarter", built around late payments (gov
  research via London Economics / Small Business Commissioner, July 2025: 38
  firms a day, 14,000 a year, 86 hours chasing per affected business, £11bn).
  No `PENDING-PUBLISH.md`. Push dry-run clean. Carousel PDF and 58s video
  built; first 3:2 illustration collided with the headline and was
  regenerated once. Prad asked for a more obvious AI benefit and a case
  study: no verifiable AI case study found (the "Midlands engineering DSO
  58 to 33" story had no source and was dropped), so r2 added a slide 5 "Hand
  the chasing to an AI agent" using the 86 hours and Xero's own "paid up to
  twice as fast with online payment" data, and the blog gained an AI agent
  section. One sentence claiming Kaizen had built a one-page process map for
  its own admin was softened before publishing as unverified. Draft approved
  in-session ("Looks good. Let's go ahead."). Blog post 6920,
  https://kaizenaiconsulting.com/fix-one-process-before-q4-late-payments/,
  Google Business post (PROCESSING at submission). LinkedIn personal profile
  document post `urn:li:ugcPost:7511409379846365184` (r2 PDF via jsDelivr,
  first comment with sources and blog link), Kaizen page reshare
  `urn:li:ugcPost:7511409419960832000`, Instagram `6abe592b0a38784962984233`
  (instagram.com/reel/Dd89y7UguwU/), TikTok `6abe5938b10990a2051c418c`, all
  confirmed published after about a minute, no 409s. X skipped, Playbook day.
  WPvibe tools not enabled for the routine, so n8n was used. No Sheet row to
  update (calendar topic).
- 2026-10-02 — forty-sixth run (Friday, no LinkedIn), dynamic topic "£3.7bn
  Lost to Missed Calls: Should a UK Small Business Hire an AI Receptionist?"
  (BT Business "AI from BT" launch, BT research: £3.7bn a year lost to missed
  calls, 67% of SMBs miss a call daily, 75% of callers try three times, 58%
  would warn others off; price unpublished). Queue still exhausted, no
  `PENDING-PUBLISH.md`. Push dry-run hit the stale local `main` artefact again
  (pushed as `HEAD:main`). Higgsfield balance 1.33, so the video used the
  static-clip fallback (2a); top-up needed. Stat card shortened to "75% GIVE
  UP." before pushing after the first render wrapped to two lines. WPvibe tools
  not enabled for the routine, so n8n was used. Draft approved in-session
  ("Proceed"). Blog post 6923,
  https://kaizenaiconsulting.com/bt-ai-receptionist-missed-calls/, Google
  Business post (PROCESSING at submission), X `6abf69d77738291087c12dba`
  (published), Instagram `6abf69dfb65278277721a04c`, TikTok
  `6abf69e206653f68e261621a`. No Sheet row to update (dynamic topic).
- 2026-10-03 — forty-seventh run (Saturday, no LinkedIn), dynamic topic
  "£958 Million: Your Staff Are Already Paying for AI at Work" (Deloitte UK
  GenAI Workforce Survey, 25,000 workers, May to June 2026: £958m a year of
  workers' own money on GenAI for work, 31% of users use it without their
  employer's knowledge). Queue still exhausted, no `PENDING-PUBLISH.md`. Push
  dry-run clean. Higgsfield balance 1.33, so static-clip fallback (2a) again;
  top-up needed. First 3:2 collided with the headline and first 9:16 had
  painted £ glyphs on the coins, both regenerated once; video point text
  shortened and labelFontSize 34 after point 1 crowded the artwork. A
  Deloitte "pay for it themselves" share was dropped as the sources disagreed.
  WPvibe tools not enabled for the routine, so n8n was used. Draft approved
  in-session ("Proceed"), TikTok line softened to "may train on what you paste
  in". Blog post https://kaizenaiconsulting.com/staff-paying-own-ai-958m/,
  Google Business post (PROCESSING at submission), X `6ac0bd4109db9f2ea0f731ab`,
  Instagram `6ac0bd4c09db9f2ea0f731cd`, TikTok `6ac0bd4f2509eea9d92f058c`.
  No Sheet row to update (dynamic topic).
- 2026-10-04 — forty-eighth run (Sunday, no LinkedIn), dynamic topic "$4.1
  Trillion of AI Debt: What the BoE Warning Means for UK Small Businesses"
  (Bank of England FPC record of 25 Sep: JP Morgan estimate of about $4.1tn of
  debt-financed AI capex 2026 to 2030, "circular arrangements" warning; stat card
  used Simply Business's 47% of UK small firms using AI). Queue still exhausted,
  no `PENDING-PUBLISH.md`. Push dry-run on `main` hit the stale local ref again
  (`HEAD:main` clean). Higgsfield balance 1.33, so static-clip fallback (2a),
  shrunk to 75% and padded with 0xBDD1DC to clear the rail; top-up needed. Prad
  asked for BoE in the headline and a tagline that fits the message: covers now
  read "BoE: $4.1 Trillion / Of AI Debt", hook "BOE AI DEBT ALERT.", end card
  "Keep a Plan B for your AI.", re-rendered as `-r2` (a 3-line hook wrap and a
  3:2 headline collision with the artwork were fixed on the way). WPvibe tools
  not enabled for the routine, so n8n was used. Draft approved in-session
  ("proceed"). Blog post 6929,
  https://kaizenaiconsulting.com/ai-debt-bank-of-england-small-business/, Google
  Business post (PROCESSING at submission), X `6ac2861f89cc049993c815c1`,
  Instagram `6ac28631cb236e4854493b6c`, TikTok `6ac2863c402201d83af9869d`. LinkedIn
  skipped, Sunday. No Sheet row to update (dynamic topic).
- 2026-10-05 — forty-ninth run, Playbook day (Monday), calendar topic "Match the
  model to the job" (model tiering and token prices), led with the 100x per-token
  gap between GPT-6 Astra ($10/$50) and GPT-6 Luna ($0.10/$0.50); prices from
  third-party trackers (Lindy, BenchLM, CostGoat) since WebFetch is blocked. No
  `PENDING-PUBLISH.md`. Push dry-run on local `main` hit the stale ref again
  (`HEAD:main` clean). Carousel PDF (8 slides) and 51.6s video rendered first
  time; the first 3:2 collided with the headline because the prompt put the subject
  on the right, regenerated once subject-left. Blog about 1,050 words, worked
  example of 1,000 email replies at list price, labelled an illustration. Draft
  approved in-session ("Proceed"). Blog post
  https://kaizenaiconsulting.com/match-ai-model-to-job-100x-price-gap/, Google
  Business post (PROCESSING at submission). LinkedIn personal profile document post
  `urn:li:ugcPost:7512778117464215552` (PDF via jsDelivr, first comment attached),
  Kaizen page reshare `urn:li:ugcPost:7512778288147247106`, Instagram
  `6ac353e0f5bed7e24d0bd4b1`, TikTok `6ac353e32fba036a0f6dbefe`. X skipped,
  Playbook day. n8n used for WordPress (WPvibe not checked). No Sheet row to update.
- 2026-10-06 — fiftieth run (Tuesday, no LinkedIn), dynamic topic "53% of British
  CIOs Have Watched an AI Agent Break Company Policy" (Harris Poll for Dataiku via
  TechRadar: 685 CIOs, UK 53% vs 31% global, 49% could produce an audit trail;
  OpenAI cancelled GPT-6.1 Astra over scope-authorisation and honest-reporting
  regressions, Gizmodo and Digital Trends). Queue still exhausted, no
  `PENDING-PUBLISH.md`. Push dry-run clean. Dropped an IoD -54 confidence figure
  (would not verify) and Meta Muse for Small Business (US and Canada only).
  Higgsfield balance 901 after a top-up, so a real `kling3_0_turbo` clip ran (~15
  credits, preset recommendation declined); clip shrunk to 80% and padded with
  0xDDE8F5 to lift the art clear of the rail, `labelFontSize` 36. Hook wraps to
  three lines but clears the artwork. Draft approved in-session ("Proceed").
  Blog post 6935,
  https://kaizenaiconsulting.com/ai-agents-going-rogue-uk-openai-astra/, Google
  Business post accepted, X `6ac4a57b52e875e92154fcc3`, Instagram
  `6ac4a58abe13b5f1e92e5d3e` (instagram.com/reel/DeJRF2vCYEK/), TikTok
  `6ac4a58d52e875e921550a86`, all confirmed published after about a minute, no
  409s. WPvibe tools not enabled for the routine, so n8n was used. No Sheet row to
  update (dynamic topic).
- 2026-10-07 — fifty-first run (Wednesday, Reactive slot), dynamic topic "Only 6% of
  UK Businesses Using AI Have Reached the Stage Where It Transforms Anything"
  (NatWest first AI Adoption Report, 1,400 UK SMEs and mid-market firms: 44% use AI,
  6% of users at the transforming stage, 67% vs 36% adoption for 100+ staff vs
  smaller, self-reported time savings 61-70% vs 1-10%; BCC/Atos 54% as contrast).
  NatWest publication date not confirmed beyond "within the last week". Queue still
  exhausted, no `PENDING-PUBLISH.md`. Push dry-run only complained of a stale local
  `main` (fast-forwarded), not auth. Gemini 3:2 regenerated once because the headline
  grazed the artwork; real `kling3_0_turbo` clip (~15 credits, preset declined,
  balance about 830), `labelFontSize` 36. Draft approved in-session ("Proceed").
  WPvibe tools not available, n8n used: blog
  https://kaizenaiconsulting.com/natwest-ai-adoption-6-percent-transforming/, Google
  Business post accepted (PROCESSING at submission). X `6ac5f5f6026ad4ee3e30e807`,
  LinkedIn Kaizen page `6ac5f605f48c4efd0fd12c1b` (first comment attached), Instagram
  `6ac5f6212d7322db5c204e54`, TikTok `6ac5f624f48c4efd0fd12c6e`. No 409s. No Sheet row
  to update (dynamic topic). Note: `call_tool` `posts_create_post` takes snake_case
  args (`media_items`, `publish_now`, `tiktok_settings`), and the n8n trigger node
  names are "Cowork Image Request", "Cowork Fetch Request", "Cowork Publish Request".
- 2026-10-08 — fifty-second run, Playbook day (Thursday), calendar topic "How to write a
  prompt that gets a usable answer". Hook type: we-claim/plain-English ("Vague prompt,
  vague answer"), no number-first hook per the 2026-10-07 direction. No `PENDING-PUBLISH.md`.
  Push dry-run only complained of a stale local branch (fast-forwarded), not auth. Carousel
  PDF (8 slides) and 51.6s video rendered first time; 3:2 and 4:5 Gemini illustrations clean
  on the first generation. Slide 8 first-person line softened to "the checklist we would hand
  a client" (no confirmed Kaizen experience). Model names kept generic: search found GPT-5.6
  Sol guidance, not "GPT-6" as in the 09-24 snapshot. Draft approved in-session ("proceed").
  n8n used for WordPress (WPvibe not checked): blog
  https://kaizenaiconsulting.com/how-to-write-ai-prompt-usable-answer/, Google Business post
  PROCESSING at submission. LinkedIn personal profile document post
  `urn:li:ugcPost:7513866695770357761` (Zernio `6ac749908add438859f35384`, PDF via jsDelivr,
  first comment attached), Kaizen page reshare `urn:li:ugcPost:7513866744629710848`
  (`6ac749b8fdfdafb278a13fe6`), both confirmed published. POSTING-TIME TEST (day 8 mod 3 = 2,
  19:30 UK / 18:30 UTC slot): Instagram `6ac749ba16e1e7fadbe51213` and TikTok
  `6ac749bb9d1fe07220523556` scheduled for 2026-10-08T18:30Z; check both with
  `posts_get_post` at the start of the next run. X skipped, Playbook day. No Sheet row.
- 2026-10-09 — fifty-third run (Friday, no LinkedIn), dynamic topic "49% of UK Small Firms
  Had a Cyber Incident. Mostly Basic Gaps, Not AI." (ESET 2026 SMB Cyber Risk Report, 17 Sep,
  500 UK SMBs; gov.uk Cyber Security Breaches Survey 2025/26 43%; NCSC Cyber Action Toolkit).
  Hook type: brand-news/plain-English ("Half of UK firms got hit"). No `PENDING-PUBLISH.md`.
  Push dry-run first failed only on a stale local ref. Yesterday's scheduled IG/TikTok posts
  both published. 3:2 and 9:16 illustrations needed one regeneration each (headline on roof;
  banded 9:16 background). Clip shifted up 130px with a mirrored-background fill so point 1
  cleared the ground shadow (no credits re-rolled); video `-r2` filename. ESET UK cause split
  not verifiable (sources conflict), so the post names causes without percentages. Draft
  approved in-session ("proceed"). n8n used for WordPress (WPvibe not checked), blog
  https://kaizenaiconsulting.com/uk-small-firms-cyber-incident-basics-not-ai/ and Google
  Business post PROCESSING at submission. X `6ac8976de0fb2be2af0d95b4` published. POSTING-TIME
  TEST (day 9 mod 3 = 0, control slot): the 07:30 UTC slot had nearly passed at approval, so
  Instagram `6ac89774aec3671495834156` and TikTok `6ac89776410ea9394845e1ce` were scheduled
  for 07:40Z; check both with `posts_get_post` at the start of the next run. No Sheet row.
- 2026-10-10 — fifty-fourth run (Saturday, no LinkedIn), dynamic topic "A Third of UK Firms Use AI, but Only 1 in 10 of Them Use It a Lot" (ONS "Artificial intelligence in UK businesses: 2023 to 2026", 20 July 2026: 35% of 10+ staff firms use AI vs about 12% late 2023, 1.4 to 1.6 tools per adopter, 10% extensive; 17% any AI policy and 5% written policy via TechMarketView on the DSIT Business Data Survey, not primary-verified). Hook type: we-claim/plain-English ("1 in 3 use AI. Few go deep"). Search found no breaking story in the last 48 hours. Yesterday's scheduled IG/TikTok posts both published. No `PENDING-PUBLISH.md`. Push dry-run only complained of a stale local `main` (fast-forwarded). All three Gemini illustrations clean first time; real `kling3_0_turbo` clip (~15 credits, preset declined, balance about 800), clip shrunk to 70% and padded with 0xE5EFF5 so the labels cleared the dark well (faint seam visible), `labelFontSize` 36. `start_image` for `generate_video` must be `{id, type: 'media_input'}` and `jobs_wait` takes `[{index, job_id}]`. `call_tool posts_create_post` platform entries want camelCase `accountId` and `platformSpecificData`. Draft approved in-session ("proceed"). n8n used for WordPress (WPvibe not checked): blog https://kaizenaiconsulting.com/uk-ai-adoption-wide-not-deep-ons/, Google Business post PROCESSING at submission. X `6ac9e996285fe5b3e1a4dfb1` published. POSTING-TIME TEST (day 10 mod 3 = 1, 12:30 UK / 11:30 UTC slot): Instagram `6ac9e98e285fe5b3e1a4df9d` and TikTok `6ac9e990962eae42206b70b7` scheduled for 2026-10-10T11:30Z; check both with `posts_get_post` at the start of the next run. No Sheet row to update.
- 2026-10-11 — fifty-fifth run (Sunday, no LinkedIn), dynamic topic "Claude Haiku 5.5 Is Up to 90% Cheaper. Here Is the Catch." (launched 7 Oct 2026: $0.10/$0.50 per million tokens under 100K-token prompts, $0.50/$2.50 above, down from $1/$5 on Haiku 4.5; new tokenizer about 30% more tokens, Anthropic headline about 75%; figures from VentureBeat, The Decoder, MarkTechPost, Quartz coverage, not checked against Anthropic's own pricing page). Hook type: brand-news/plain-English ("CLAUDE HAIKU: UP TO 90% OFF."). Yesterday's scheduled IG/TikTok posts both published. No `PENDING-PUBLISH.md`. Push dry-run only complained of a stale local `main`. Cover headline sits top-right in `render_cover.sh`, so the 3:2 art needs the top-RIGHT clear (the runbook's "top-left" is wrong); 3:2 regenerated once for that, 9:16 regenerated once for banding. Real `kling3_0_turbo` clip (~15 credits, preset declined, balance about 785), `labelFontSize` 34, no clip shift needed. `get_workflow_execution` needs `triggerNodeName` (n8n trigger names: "Cowork Image Request", "Cowork Fetch Request", "Cowork Publish Request"); raw `posts_create_post` top-level args are snake_case (`media_items`, `scheduled_for`) while platform entries are camelCase. Draft approved in-session ("proceed"). n8n used for WordPress (WPvibe tools not available to the routine): blog https://kaizenaiconsulting.com/claude-haiku-5-5-cheaper-catch/, Google Business post PROCESSING at submission. X `6acb3f7f5e017d73f73b6174` published and verified. POSTING-TIME TEST (day 11 mod 3 = 2, 19:30 UK / 18:30 UTC slot): Instagram `6acb3f88c5612d01050de4e8` and TikTok `6acb3f8b9238e7350db8566b` scheduled for 2026-10-11T18:30Z; check both with `posts_get_post` at the start of the next run. No Sheet row to update.
- 2026-10-12 — fifty-sixth run, Playbook day (Monday), calendar topic "MCP: connect your AI to the tools you already use", blog title "Connect Your AI to Your Business Tools, But Check These 5 Things First". Hook type: we-claim/plain-English ("Plug your AI into your tools. Check this first."). Figures: 21,643 servers in a public MCP registry snapshot from August 2026 (arXiv 2609.14119 census), NSA May 2026 MCP guidance saying adoption has outpaced the security model. The Xero claim (official server is self-hosted, run by developers) comes from third-party guides only and is worded "reportedly" in the carousel and as unconfirmed in the blog. No `PENDING-PUBLISH.md`. Push dry-run first failed on a stale local ref, then `HEAD:main` was clean. Yesterday's scheduled IG/TikTok posts both published. Carousel PDF (8 slides) and 51.6s video rendered first time; 4:5 Gemini illustration clean first time, 3:2 regenerated once because the raw art had a visibly different shade block behind the headline (fixed by demanding one continuous uniform background). Draft approved in-session ("proceed"). n8n used for WordPress (WPvibe not checked): blog https://kaizenaiconsulting.com/connect-ai-business-tools-mcp-checklist/, Google Business post PROCESSING at submission. LinkedIn personal profile document post `urn:li:ugcPost:7515312422358794240` (Zernio `6acc8beaa7ad4ff45eb5d405`, PDF via jsDelivr, documentTitle confirmed in response, first comment with sources and blog link), Kaizen page reshare `urn:li:ugcPost:7515312461177217024` (Zernio `6acc8c25748a652de6250dce`). POSTING-TIME TEST (day 12 mod 3 = 0, control slot): the 07:30 UTC slot was about to pass at approval, so Instagram `6acc8c27a7ad4ff45eb5d4d2` and TikTok `6acc8c2abf831ae7d0f9f391` were scheduled for 07:40Z; check both with `posts_get_post` at the start of the next run. X skipped, Playbook day. No Sheet row to update (calendar topic).
- 2026-10-14 — fifty-eighth run (Wednesday, Reactive slot), dynamic topic "Only 23% of UK Small Firms Check the AI They Build. Do You?" (Pax8 Q3 2026 SMB AI Pulse, 12 Oct, 1,150 leaders, 350 UK: 23% of UK AI-engaged firms formally review self-built AI, lowest of four countries, Sweden 45%; stat card 54% self-built in regular use via Comms Business; the 52% vs 17% unexpected-bill pair and 16% confidence figure come from coverage only and are hedged in the post). Hook type: brand-news/plain-English ("Only 23% check the AI they build"). No `PENDING-PUBLISH.md`. Push dry-run clean. Yesterday's 10-13 run (ChatGPT audio uploads and call recordings) has assets on main but no Zernio posts and no run-log entry: it was never approved or published, and no draft text survived; left for Prad to rebuild or drop. All three Gemini illustrations clean first time; real `kling3_0_turbo` clip (~15 credits, preset declined, balance about 715), `labelFontSize` 34, no clip shift needed. Two lines in the blog implying Kaizen client experience were removed before publishing. Draft approved in-session ("proceed"). WPvibe tools not available, n8n used: blog https://kaizenaiconsulting.com/uk-small-firms-ai-review-gap/ (URL taken from the Google Business call to action, site not fetchable from the session), Google Business post PROCESSING at submission. X `6acf2e4392c4e80be7bf7d48` and LinkedIn Kaizen page `6acf2e5092c4e80be7bf8789` (first comment attached) confirmed published. POSTING-TIME TEST (day 14 mod 3 = 2, 19:30 UK / 18:30 UTC slot): Instagram `6acf2e5b98a391df06b69c19` and TikTok `6acf2e5d92c4e80be7bf881a` scheduled for 2026-10-14T18:30Z; check both with `posts_get_post` at the start of the next run. No Sheet row to update (dynamic topic). Note: `get_workflow_execution` with `includeData` and no `nodeNames` dumps the whole input; the publisher's output node is "Return Published URLs".
- 2026-10-15 — fifty-ninth run, Playbook day (Thursday). First draft, calendar topic "Five weeks to the Companies House ID verification deadline", was sent back by Prad as uninteresting and never published; its assets (`2026-10-15-companies-house-id-five-weeks`) remain on main unused. Replaced with a ChatGPT-news draft, then at Prad's request reworked Claude-led as "Claude Can Build Your Quote Calculator" (assets `2026-10-15-claude-builds-business-tools`; the ChatGPT-led `2026-10-15-chatgpt-builds-business-tools` assets are unused). Original ChatGPT topic: (GPT-6 Intelligent UI, rolled out 7 October 2026, per TechRepublic and Quartz coverage, not OpenAI's own page; model names conflict across sources). Hook type: brand-news/plain-English. Yesterday's scheduled IG/TikTok posts both published. Push dry-run only complained of a stale local ref. jsDelivr video URL for the first draft timed out in `validate_media` three times, likely cold cache. New topic direction recorded above. Status at time of writing: draft awaiting approval, nothing published.
- 2026-10-15 (publish) — approved in-session ("proceed") after Prad rejected the Companies House draft, chose the Claude-led version of the calculator topic. n8n publisher used (WPvibe tools not available): blog https://kaizenaiconsulting.com/claude-build-quote-calculator-business-tools/ , Google Business post PROCESSING at submission. LinkedIn personal profile document post `urn:li:ugcPost:7516437569379860480` (Zernio `6ad0a3e5f602c7f2d6897725`, PDF via jsDelivr, documentTitle confirmed in response); the first comment was NOT attached atomically (omitted `firstComment` by mistake) and was posted straight after via `comments_reply_to_inbox_post` (comment `7516437813731483648`). Kaizen page reshare `urn:li:ugcPost:7516437591802613760` (Zernio `6ad0a401f602c7f2d689776a`). Instagram `6ad0a409c64bfe11db57b074` and TikTok `6ad0a40cf02583f925e5a33f` published immediately (07:30 UTC control slot already passed, so no scheduling this day). jsDelivr video URL timed out in `validate_media` four times before publishing (file confirmed on raw.githubusercontent at the right byte size); Instagram's first fetch then got HTTP 500 from jsDelivr and was auto-retrying; see Prad for the final status. X skipped, Playbook day. No Sheet row (calendar topic). Lesson: a new, never-fetched 4MB MP4 can fail its first jsDelivr fetch; warm the URL or push the video earlier in the day before publishing.

- 2026-10-16 — sixtieth run, Case study Friday #1 (our own content routine), blog title "We Automated Our Own Daily Posting for About £58 a Month". Facts only from the `routine` inputs doc (about £58 a month in tools, over 7 hours a week saved, built in 1 day, no follower-growth claim). Hook type: we-claim/plain-English. No `PENDING-PUBLISH.md`. Push dry-run only complained of a stale local `main`. 9:16 and hybrid video skipped (carousel cut used); 3:2 and 4:5 Gemini illustrations clean first time; carousel PDF (8 slides) and 51.6s video rendered first time. Draft approved in-session ("proceed"). n8n used for WordPress (WPvibe not checked): blog https://kaizenaiconsulting.com/automated-our-own-content-routine/ (URL taken from the Google Business call to action), Google Business post PROCESSING at submission. LinkedIn personal profile document post `urn:li:ugcPost:7516761040978624512` (Zernio `6ad1d102a84a44af5209b550`, PDF via jsDelivr, documentTitle and first comment set in the call; the call timed out at 60s but the post had published, so no retry), Kaizen page reshare `urn:li:ugcPost:7516761093118078976` (Zernio `6ad1d14aec18eb3c69900038`). X `6ad1d13fec18eb3c6990001c` published. POSTING-TIME TEST (day 16 mod 3 = 1, 12:30 UK / 11:30 UTC slot): Instagram `6ad1d142059ffc44f8d07a98` and TikTok `6ad1d142059ffc44f8d07a9c` scheduled for 2026-10-16T11:30Z; check both with `posts_get_post` at the start of the next run. Sheet row: none (case study). Open: confirm Wednesday/Thursday LinkedIn slot change with Prad; 10-15 Instagram jsDelivr HTTP 500 final status not checked this run.
- 2026-10-17 — sixty-first run (Saturday, no LinkedIn), dynamic topic "ChatGPT Now Builds Slide Decks Your Team Can Edit Together. Here Is What to Test First" (ChatGPT release notes 16 Oct 2026: Slides rolling out to eligible Pro, Business and Enterprise users with Space access, edit by hand or by asking, shared editing and comments, web export to PowerPoint, PDF or Google Slides; Business at £25/£30 per user per month from a Wise guide, not OpenAI's pricing page, hedged in the post; blog says plainly we have not run a client deck through it). Hook type: brand-news/plain-English. No `PENDING-PUBLISH.md`. Push dry-run to main clean. Yesterday's scheduled IG/TikTok posts both published. GEMINI IMAGE CREDIT DEPLETED (402 "prepayment credits are depleted" on `FqYH4E3KZywda1ON`, credential `sZMyAvp58Aeap9LM`); Prad chose Higgsfield instead: `gpt_image_2_5` at 2k, quality high, about 1 credit each, all three illustrations clean first time, fetched via `T89V0h08JMpWkCE5` (decode with jq `.. | objects | select(has("fileBase64"))`). Real `kling3_0_turbo` clip (preset declined), `labelFontSize` 34, shorter points after a 3-line wrap. Draft approved in-session ("proceed"). WPvibe tools not available, n8n used: blog https://kaizenaiconsulting.com/chatgpt-slides-small-business-decks/, Google Business post PROCESSING at submission. X `6ad329ad302c8019ee9c0a47` published. POSTING-TIME TEST (day 17 mod 3 = 2, 19:30 UK / 18:30 UTC slot): Instagram `6ad329b0302c8019ee9c0a73` and TikTok `6ad329b11ba2ff19b982765d` scheduled for 2026-10-17T18:30Z; check both with `posts_get_post` (arg `post_id`) at the start of the next run. Gemini prepay still needs topping up. No Sheet row (dynamic topic).
- 2026-10-19 — sixty-second run (Monday). Rebuilt the orphaned 2026-10-18 draft (ChatGPT Chrome tabs, assets `2026-10-18-chatgpt-chrome-tabs`) instead of the Playbook topic (open-weight models, still unbuilt). Hook type: brand-news/plain-English. Stat card 11 hrs owner admin a week (Amex SME Barometer, July 2026) re-verified. n8n was unauthorised for the first part of the session, so the approved draft was held; Prad reconnected it and said so, then it published (WPvibe not available, n8n used): blog https://kaizenaiconsulting.com/chatgpt-chrome-tabs-fill-forms-check-first/ (n8n execution 55174), Google Business post PROCESSING at submission. X `6ad5f496389f1e4c2e871a39` and LinkedIn Kaizen page `6ad5f49953a44d478d6e3df0` (urn:li:share:7517898519391649793, firstComment set in the call) confirmed published. POSTING-TIME TEST (day 19 mod 3 = 1, 12:30 UK / 11:30 UTC slot): Instagram `6ad5f4a57fd3974fea9f7f20` and TikTok `6ad5f4a57fd3974fea9f7f24` scheduled; check both with `posts_get_post` at the start of the next run. No 409s. No Sheet row. Draft text kept in `drafts/`. Prad did not answer the account/scheduling questions, so defaults were used (Kaizen page, runbook slot).
- 2026-10-20 — sixty-third run (Tuesday, no LinkedIn), dynamic topic "ChatGPT Ads Start From £15 a Day in the UK. Should a Small Business Try Them?" (Anicca Digital UK trial: £15 minimum daily budget, £45 CPM and £500 test budget are the agency's own; Whito found only the £15 minimum in OpenAI's help centre; Syntermedia nine-day UK test 0.72% CTR, $5.10 CPC, 65 clicks; Adthena via Campaign 0.91% vs 6.4% Google search; all third-party, not OpenAI's pricing page). Hook type: brand-news/plain-English ("£15 a day for ChatGPT ads"). No `PENDING-PUBLISH.md`. Push dry-run clean. Yesterday's scheduled IG/TikTok posts both published. Higgsfield `gpt_image_2_5` stills (Gemini prepay still depleted) all clean first time; real `kling3_0_turbo` clip (~15 credits, no preset offer, balance about 428), `labelFontSize` 34, no clip shift. Draft approved in-session ("proceed"). n8n used for WordPress (WPvibe not checked), execution 55196: blog https://kaizenaiconsulting.com/chatgpt-ads-15-a-day-uk-small-business/ (URL taken from the Google Business call to action; the publisher's output node returned only the GBP post), Google Business post PROCESSING at submission. X `6ad72319f0679f0fdbb409f0` published. POSTING-TIME TEST (day 20 mod 3 = 2, 19:30 UK / 18:30 UTC slot): Instagram `6ad72340f0679f0fdbb40a48` and TikTok `6ad7234246ebf4477ba6aec1` scheduled for 2026-10-20T18:30Z; check both with `posts_get_post` at the start of the next run. 2026-10-21 posting-time review due. No Sheet row (dynamic topic).
- 2026-10-21 — sixty-fourth run (Wednesday, Playbook day), topic "Chinese AI Models Cost Up to 17x Less. UK Firms Should Check This First" (open-weight models; calendar topic from 19 Oct, reframed eye-catching per 10-15 direction; DeepSeek V4.1 Flash $0.15/$0.60 off-peak, $0.30/$1.20 peak vs Claude Sonnet 5 $2/$10, from Outlook Business and aggregator pages, not provider pricing pages; cost per solved task from a Towards AI write-up; DeepSeek data in China per its privacy policy, ICO letter and Shoosmiths analysis of API transfers; DeepSeek Flash licence not confirmed). Hook type: brand-news/plain-English. Prad asked for pounds first with dollars in brackets; converted at an assumed roughly $1.33 to the pound, not a live rate, and the carousel was re-rendered as `-r2`. No `PENDING-PUBLISH.md`. Push dry-run clean. Yesterday's scheduled IG/TikTok posts both published. 10-21 REVIEW: TikTok mean views by slot were flat (07:30 UTC 355, 11:30 387, 18:30 355, n=3 to 5); Instagram mean views 11 (07:30), 17 (11:30), 43 (18:30), n=3 to 5 with one 73-view post driving the evening figure; Prad not yet asked to change the default time. Higgsfield `gpt_image_2_5` stills (Gemini prepay still depleted), carousel PDF (8 slides) and 51.6s video rendered first time. Draft approved in-session ("proceed"). n8n used for WordPress (WPvibe not checked), execution 55200: blog https://kaizenaiconsulting.com/open-weight-ai-models-cost-uk-data-catch/, Google Business post PROCESSING at submission. X `6ad86eb8004570bc3b338ca6` published. LinkedIn personal profile document post `urn:li:ugcPost:7518579644296773632` (Zernio `6ad86ec1004570bc3b338ccb`, PDF via jsDelivr, documentTitle and firstComment set in the call), Kaizen page reshare `urn:li:ugcPost:7518579680879431680` (Zernio `6ad86efb3c5f9344554ece4e`). Instagram `6ad86efd3c5f9344554ece5b` and TikTok `6ad86f003c5f9344554ece66` published immediately (control slot already passed; posting-time test over, no scheduling). TikTok photo-carousel test not run. No Sheet row (dynamic topic).
- 2026-10-22 — sixty-fifth run (Thursday, Reactive slot, no LinkedIn), dynamic topic "Claude Now Messages You First. What UK Small Businesses Can Do Before It Arrives" (Claude Duet, Anthropic proactive agent research preview, 21 Oct 2026, US Pro and Max waitlist only, runs on Opus 5.5, asks before sending, paying, signing or deleting; details from Anthropic's X post and MacRumors/9to5Mac coverage, not Anthropic's product page; OpenAI Dots launch 29 Sep via Tom's Guide and SiliconANGLE; stat card 11 hours a week owner admin, Amex SME Barometer July 2026 via Retail Times, re-verified). Hook type: brand-news/plain-English ("Claude now messages you first"). No `PENDING-PUBLISH.md`. Push dry-run first failed only because the local branch was behind `main` (fast-forwarded), not auth. Higgsfield `gpt_image_2_5` stills (Gemini prepay still depleted); 3:2 regenerated once because the headline overlapped the speech bubbles; real `kling3_0_turbo` clip (~15 credits, "IN THE DARK" preset declined, balance about 420 before), `labelFontSize` 34. Draft approved in-session ("proceed"). n8n used for WordPress (WPvibe not checked), execution 55216: blog https://kaizenaiconsulting.com/claude-duet-messages-you-first-uk/, Google Business post PROCESSING at submission. X `6ad9baa7a6e9a49cc95c84fe` published; Instagram `6ad9bac6a6e9a49cc95c853e` and TikTok `6ad9baca1a31a5bca9f34399` published immediately (posting-time test over, no scheduling). TikTok photo-carousel test not run. No Sheet row (dynamic topic).
- 2026-10-23 — sixty-sixth run (Friday, Case study Friday #2), "We Built a Home Extension Planner With Claude in One Week" (the Upway project designer: Claude only, about a week, plan and 3D model, walls view, tender pack and build tracker; three quotes in from the tender pack, confirmed by Prad 2026-10-23; no results, quote or saving claimed). Client, address, postcode, architect and prices kept out per the `upway` off-limits entry; described as "a personal development project" at Prad's request (no mention of parents). Hook type: we-claim/plain-English. No `PENDING-PUBLISH.md`. Push dry-run first failed only because the local `main` was behind (not auth). Sources (Which?, Homebuilding, HOA) could not be opened in the session (DNS blocked), so the 10 to 15 per cent contingency and tendering claims rest on search summaries; Prad did not object. Higgsfield `gpt_image_2_5` stills (3:2 regenerated once and the artwork rescaled because the roof hit the headline); no 9:16 or Kling clip (carousel cut). Prad asked for real screenshots: the 3D artifact's saved HTML was run locally in Chromium with three.js installed from npm (CDNs blocked), address, postcode, architect and street name stripped, showing the approved-layout template rather than the saved design; tracker, tender pack and walls views left out (prices, address). New `shot` slide type added to `engine/carousel_html.py`. Prad also asked for a contact CTA ("if you have an idea you want to bring to life, contact us") on the end slide, blog and captions. Carousel PDF `-r3` (11 slides) and video `-r3` (65.4s); `-r2` PDF was superseded and the `-r2` and first videos are unused. Draft approved in-session ("Proceed"). n8n used for WordPress (WPvibe not checked), execution 55235: blog https://kaizenaiconsulting.com/extension-planner-built-with-claude/ (URL from the Google Business call to action), Google Business post PROCESSING at submission. X `6adb27b12bc53c595712a885` published. LinkedIn personal profile document post `urn:li:ugcPost:7519328043681685504` (Zernio `6adb27c12bc53c595712a9ed`, PDF via jsDelivr, documentTitle and firstComment set in the call), Kaizen page reshare `urn:li:ugcPost:7519328089710034944` (Zernio `6adb27fe23b80b71107bc74b`). Instagram `6adb280008c4d1f67cdd8357` and TikTok `6adb280323b80b71107bc75f` published immediately (posting-time test over). TikTok photo-carousel test not run. No Sheet row (case study). New direction from Prad recorded above: frame future posts around potential benefits and savings, not defensive caveats.
- 2026-10-24 — sixty-seventh run (Saturday, Reactive slot, no LinkedIn), dynamic topic "Gemini Skills: Save Your Best Prompt Once and Reuse It Everywhere" (Google Workspace Updates announcement and Workspace Help "About the transition from Gems to skills": Skills are reusable instructions called with a slash, can use files, stack, replace Gems, do not sync between the Gemini app and Workspace apps; pages could not be opened in the session, so details rest on search summaries; third-party rollout dates conflict, none quoted; 43 hours a year is our own illustrative arithmetic, 10 min x 5 x 52, labelled as such; Kaizen has not tested Skills and the post says nothing implying it has). Hook type: plain-English outcome ("Stop re-explaining your business"). BT AI receptionist and Claude Duet already covered, so not retold. No `PENDING-PUBLISH.md`. Push dry-run clean. Yesterday's Zernio posts all published. Gemini image credit worked again (3:2 and 9:16 clean first time, 4:5 regenerated twice for a two-tone background band; fix was demanding one flat colour with no floor or ground plane). Real `kling3_0_turbo` clip (~15 credits, "IN THE DARK" preset declined, balance about 395 before), clip shrunk to 78% and padded with 0xD4DDE7 so point 1 cleared the speech bubble (faint seam visible), `labelFontSize` 34. Draft approved in-session ("proceed"). n8n used for WordPress (WPvibe not checked), execution 55246: blog https://kaizenaiconsulting.com/gemini-skills-save-prompt-reuse/ (URL from the Google Business call to action), Google Business post PROCESSING at submission. X `6adc602f9c12760604d12a0a` published; Instagram `6adc60339c12760604d12a18` and TikTok `6adc60359c12760604d12a24` published immediately (no scheduling). No 409s. No Sheet row (dynamic topic).
- 2026-10-25 — sixty-eighth run (Sunday, Reactive slot, no LinkedIn), dynamic topic "The UK Government Will Teach You AI for Free. Here Is Where to Start" (government AI Skills Hub: free for every UK adult, announced 28 Jan 2026 by DSIT, 10 million workers by 2030 target, Skills England AI foundation skills for work benchmark and virtual AI foundations badge, courses reported from about 20 minutes to several hours, Amazon, Google and Microsoft among course builders; gov.uk press release and Skills England launch blog linked, pages could not be opened from the session so details rest on search summaries and the post hedges course length and says Kaizen has not taken the courses; 8 hours a year is our own illustrative arithmetic, 10 min x 52). Hook type: curiosity/"Did you know?" with a knowledge payoff, set by Prad 2026-10-25 after he rejected the first draft (ChatGPT Locked Chats, "Lock ChatGPT chats with a PIN", assets `2026-10-25-chatgpt-locked-chats-pin*` on main, never published) as too vague: he asked for an in-your-face hook such as "Did you know", "Don't do X without doing this first" or "Five things to look for", and for posts that make viewers feel they will learn something. Instagram/short-video research (marketing blogs relaying Mosseri, unverified weights): open on the payoff, no intro, on-screen text, sends and saves drive non-follower reach, so the Instagram caption ends "Save this for later". No `PENDING-PUBLISH.md`. Push dry-run on `main` hit the stale local ref only (`HEAD:main` clean). Yesterday's Zernio posts all published. Gemini image credit worked (3:2 clean first time; the 9:16 for the discarded draft was regenerated once for a banded background). Real `kling3_0_turbo` clips (~15 credits each, "IN THE DARK" preset declined, balance about 380 before): the first clip zoomed past the artwork edges, so it was regenerated once with a locked-camera prompt, `labelFontSize` 34. Draft approved in-session ("post"). n8n used for WordPress (WPvibe not checked), execution 55263: blog https://kaizenaiconsulting.com/free-uk-government-ai-training/ (URL from the Google Business call to action), Google Business post PROCESSING at submission. X `6addb6699aa942183d6d5e35` published; Instagram `6addb673ad570f6751d2f669` and TikTok `6addb676ad570f6751d2f677` published immediately (clocks went back today, no scheduling). First attempt at the Instagram and TikTok calls failed on camelCase argument names (`call_tool` `posts_create_post` wants `media_items`, `publish_now`, `tiktok_settings` in snake_case at the top level), nothing was created by them. No Sheet row (dynamic topic).
- 2026-10-26 — sixty-ninth run (Monday, Playbook day, how-to series #1), "How to Set Up a Claude Project So It Already Knows Your Business" (Anthropic help articles 9517075 and 9519177 via search summaries, pages could not be opened; sources conflict on whether project instructions are paid-only, so the post makes no plan claim beyond "free accounts up to five projects" and tells readers to check their account; Prad asked to confirm the click path on his own account; 20 hours a year is our own illustrative arithmetic, 5 min x 5 x 48). Hook type: plain-English outcome (how-to). No `PENDING-PUBLISH.md`. Push dry-run first failed only on the stale local `main` ref (not auth). Gemini image credit worked (3:2 and 4:5 clean first time); carousel PDF (9 slides) and 58.2s video rendered first time; no Higgsfield credits spent (balance 335). Draft approved in-session ("proceed"). Publisher `QkD45M0Zd1J7Seor` now posts to the new website (Sanity), not WordPress, per its 9 Oct note; execution 55274: blog https://kaizenaiconsulting.com/claude-projects-setup-business/, Google Business post PROCESSING at submission. X `6adf0115919d193bef423f39` published. LinkedIn personal profile document post `urn:li:ugcPost:7520386061278187520` (Zernio `6adf0118479d5730f39ed832`, PDF via jsDelivr, documentTitle and firstComment set in the call), Kaizen page reshare `urn:li:ugcPost:7520386289309962242` (Zernio `6adf0183b37dbf9e629ba4ea`). Instagram `6adf0153026373ff1afa7d8f` published; TikTok `6adf0156026373ff1afa7d9f` still processing at last check, verify at the start of the next run. No 409s. No Sheet row (dynamic topic).
- 2026-10-27 — seventieth run (Tuesday, Reactive slot, no LinkedIn), topic set by Prad 2026-10-26, "Claude Duet: Coming Soon. What It Does and How to Get Your Business Ready" (features, approvals, limits and the 6,000+ connectors figure from Anthropic's own page claude.com/resources/articles/claude-duet, which WebFetch could open this time; US Pro and Max waitlist research preview, no UK date, every caption says so; 40 hours a year is our own illustrative arithmetic, 10 min x 5 x 48; Kaizen has not used Duet). Hook type: brand-news/name-first headline ("Claude Duet: coming soon"). First draft ("not in the UK yet", setup-led, assets `2026-10-27-claude-duet-uk-get-ready*`) was revised in-session at Prad's request: "coming soon" wording, features-led, Claude wordmark and Claude Duet app icon supplied and approved by Prad (stored in `brand/`), then a 14-feature intro card (`render_listcard.sh` at 1080x1920, prepended with ffmpeg xfade) added to the video as `-r2` (30.6s). No `PENDING-PUBLISH.md`. Push dry-run clean. Yesterday's TikTok `6adf0156026373ff1afa7d9f` published. Gemini image credit worked first time (all three stills); real `kling3_0_turbo` clip (~15 credits, balance about 305 before), clip shrunk to 80% and padded so point 1 cleared the desk, `labelFontSize` 34. Draft approved in-session ("proceed"). n8n publisher execution 55288: blog https://kaizenaiconsulting.com/claude-duet-coming-soon/, Google Business post PROCESSING at submission. X `6ae0698dff552d8811d8c9c2` published; Instagram `6ae06995deec15a34c519298` and TikTok `6ae06999deec15a34c5192b1` published immediately (TikTok settings sent snake_case via `call_tool`, stored snake_case, verify). No 409s. No Sheet row (dynamic topic).
- 2026-10-28 — seventy-first run (Wednesday, Playbook day, how-to series #2), "Connect Claude to Gmail, Calendar and Drive: 3 Jobs to Try This Afternoon" (Anthropic's Google Workspace connectors help page opened by WebFetch on the day: all users, Team/Enterprise owner enables first, Gmail send/reply/forward and Drive share/move/trash need approval by default; the click path was not checked on Prad's own account; 40 hours a year is our own arithmetic, 10 min x 5 x 48). Budget day was not covered (Prad did not answer the open question, so the series topic was used). Hook type: plain-English outcome (how-to), tool named first. No `PENDING-PUBLISH.md`. Push dry-run clean. Zernio tools did not load until late in the session, so draft validation ran after the first presentation. Gemini stills clean first time (3:2 and 4:5; no 9:16 or Kling clip on a Playbook day). Prad asked for the Claude logo: wordmark composited onto both covers, and on the carousel cover it replaces the word "Claude" in the title (new `inline_logo` cover key and `{logo}` token in `engine/carousel_html.py`); PDF and video `-r3`, `-r1` and `-r2` unused. Draft approved in-session ("proceed"). n8n publisher execution 55300 (new website, `ignored` empty): blog https://kaizenaiconsulting.com/claude-connect-gmail-calendar-drive/, Google Business post PROCESSING at submission. X `6ae1c30a645353ae6f500de9` published; Instagram `6ae1c31a6568015aff325755` and TikTok `6ae1c32051cef1db7dc33c17` published immediately and confirmed a minute later (TikTok `tiktokSettings` stored camelCase). LinkedIn personal profile document post `urn:li:ugcPost:7521144186805469184` (Zernio `6ae1c341dbcf14a5bf441dca`, PDF via jsDelivr with matching byte count, documentTitle and firstComment set in the call), Kaizen page reshare `urn:li:ugcPost:7521144218912825344` (Zernio `6ae1c365dbcf14a5bf441e56`). No 409s. No Sheet row (dynamic topic).
- 2026-10-29 — seventy-second run (Thursday, Reactive slot, no LinkedIn), dynamic topic "Missed Calls Cost UK Small Firms £3.7bn a Year. An AI Receptionist Answers Every One" (BT Business/Censuswide research via Technology Reseller UK and Telecoms Tech News, 67% miss a call a day; Payscale £19,000 receptionist average; £150 to £500 a month from UK vendor guides, not a published price list, hedged in the post). Cartoon avatar explainer format (built the night before in a prior session, reused rather than rebuilt; assets `2026-10-29-missed-calls-ai-receptionist*`). Hook type: number/plain-English. No `PENDING-PUBLISH.md`. Push dry-run from `main` clean (first attempt failed only on a stale local branch, not auth). Draft approved in-session ("proceed"). n8n publisher execution 55341 (`ignored` empty): blog https://kaizenaiconsulting.com/missed-calls-ai-receptionist-uk/, Google Business post PROCESSING at submission. X `6ae2fbd79aa372502e129e35`, Instagram `6ae2fbe79aa372502e129e6d`, TikTok `6ae2fbea50eb75d54c258459`. Raw `posts_create_post` via `call_tool` takes snake_case `media_items`, `publish_now`, `tiktok_settings`. No Sheet row (dynamic topic).
- 2026-10-30 — seventy-third run (Friday, Case study Friday #3), "We Built the Equivalent of a £20,000 Platform With Claude in One Month" (the estate agent matching platform: matching tool, agent CRM, brand kit; Claude, Postgres, Vercel, Apify, Firecrawl; about £500 to build and about £90 a month to run, tool costs only; one month; several leads, "most went on to instruct", no 75% figure; the £20,000 equivalent is Prad's own estimate, given in-session, worded as our estimate throughout). Venture left unnamed and no admin screenshots (none supplied). Hook type: we-claim/plain-English, tool named. No `PENDING-PUBLISH.md`. Push dry-run first failed only on a stale local branch (not auth). Gemini stills clean first time (3:2 and 4:5); carousel PDF (9 slides) and 58.2s video; first build replaced by `-r2` after the £20,000 reframe. Draft approved in-session ("Proceed"). n8n publisher execution 55353 (`ignored` empty, WPvibe not checked): blog https://kaizenaiconsulting.com/estate-agent-matching-platform-built-with-claude/, Google Business post PROCESSING at submission. X `6ae46245dac2ae8c5b7c5088`, Instagram `6ae46249dac2ae8c5b7c50b5`, TikTok `6ae4624ff21623fd2c035812` (cover set) all confirmed published; LinkedIn personal profile document post `urn:li:ugcPost:7521864839376322561` (Zernio `6ae4626599fc86387bd91978`, firstComment and documentTitle set) and Kaizen page reshare `urn:li:ugcPost:7521864869021818881` (`6ae4628dba0993c613bbfe1d`) published. No 409s. No Sheet row (case study). `call_tool` `posts_get_post` takes `post_id`.
- 2026-11-01 — seventy-fourth run (Sunday, Reactive slot), nothing published, by Prad's choice. Found the unpublished, unlogged 2026-10-31 "Claude for Small Business" draft (never approved or posted; no PENDING file), presented it, and Prad asked for a ranked top 10 with separate images. Reworked as `2026-11-01-claude-small-business-ranked*` (12-slide carousel JPGs and PDF, 78s carousel video, new covers, ~1,180 word blog, captions; ranking is our own judgement from Anthropic's published workflow descriptions). Prad then held it for Monday 2 November to run with the LinkedIn informational post; recorded in `PENDING-PUBLISH.md` with the LinkedIn caption drafted. Hook type: brand-news, tool named first. Push dry-run first failed only on a stale local ref. No Gemini or Higgsfield credits spent. Hard reset was blocked by the environment, a fast-forward merge was used instead. No Sheet row.
- 2026-11-03 — seventy-fifth run. Found PENDING-PUBLISH.md stale: the 2026-11-01 ranked post had already gone live on 2026-11-02 (Zernio shows X, Instagram, TikTok and two LinkedIn posts published). Presented it for approval in error; nothing was published by this run. Cleared PENDING-PUBLISH.md. Lesson: check posts_list before treating a pending file as unpublished. No Gemini or Higgsfield credits spent. No Sheet row.

- 2026-12-13 — hundred-and-twelfth run (Sunday, no LinkedIn), dynamic topic: "ChatGPT Dots Now Have Their Own Email Address: Forward Your Admin and Win Back 4 Hours a Week" (slug `chatgpt-dotmail-forward-admin`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Considered Gemini Business Profile tools (UK excluded) and Gemini agent global rollout (phased, Workspace). Sources: 9to5Mac and TestingCatalog on Dotmail (8 Dec; forward, CC, only the owner can instruct, no wider inbox access, address cannot be changed, Pro and Business now, Enterprise preview, Plus "coming soon"), OpenAI ChatGPT Business overview ($25/user/month, $20 annual), Electrical Times on the HeyBRB 2026 survey (~8 hours a week lost to repetitive admin). 8 emails x 6 minutes = 4 hours a week is our labelled illustration. help.openai.com and other sites were unreachable from the session (WebFetch DNS), so facts came via search summaries. Flagged to Prad: second dots post in a week (12-06). Hook type: tool + time payoff (how-to). Gemini n8n 56081 to 56083 (clean, no lettering; 3:2 art shrunk 70% bottom-left as `-3x2-art2.jpg`). Archer Conversational `eleven_v3`, one take per line (n8n 56084 to 56095; 56090 came back inline instead of to a file, so line 7 was regenerated as 56095), pauses capped at 0.3s, no stretch, loudnorm; HyperFrames `hyperframes/chatgpt-dotmail-forward-admin/` (copied from `canva-cora-january-sale-campaign`), 67.5s, -13.0 LUFS, 7.4 MB; no Higgsfield credits. Approved in session ("post"). WPvibe not available, n8n publisher 56096: blog https://kaizenaiconsulting.com/chatgpt-dotmail-forward-admin/ (URL from the GBP call to action), Google Business PROCESSING (localPosts/2463386584878264733). X `6b1e52d1e4118d42d1e5caaf` https://twitter.com/i/web/status/2132025209766981974 (4:5 image); Instagram reel `6b1e52d6dbfd0735b5467a1b` https://www.instagram.com/reel/Dg4bZt5BUX6/ (4:5 reel cover): first attempt failed because Meta got HTTP 403 from the version-less jsDelivr URL (validate_media also returned 403 then, while the `@commit` form and the 12-12 video served fine; same transient fault as 12-12, after the second same-day push); waited 5 minutes, revalidated OK, one `posts_retry`, published 08:17 UTC. Lesson: re-run validate_media on the version-less video URL right before the Instagram create, and avoid pushing to main between validating and posting. TikTok `6b1e52dadbfd0735b5467a2d` (4:5 cover, AI disclosure on) published 08:10 UTC (empty platformPostUrl). Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-14 — hundred-and-thirteenth run (Monday, how-to day, LinkedIn day), dynamic how-to: "Gemini's New Business Plugin: Check Your Competitors' Prices and Reviews in 15 Minutes, Not an Afternoon" (slug `gemini-business-plugin-competitor-check`, service `/grow/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Considered Meta Muse connections (Muse US/Canada only) and Emergent agents. Sources: Google Workspace Updates "Get more out of the Gemini app with new plugins" (10 Dec 2026: Productivity, Travel, Business; Workspace, Workspace Individual and personal accounts 18+; each user enables; @ mention; no admin control; no price or country list), Android Authority launch write-up (Business: compare prices and reviews against competitors, review last month's results, prepare for customer meetings, make marketing posts), BrightLocal Local Consumer Review Survey 2026 (US sample, 97% read reviews, 41% always); all via search summaries. UK availability and in-app menu names not verified; flagged to Prad, copy says the prompt also works in plain Gemini, Claude or ChatGPT. 21 hours a year (2 hours to 15 minutes, monthly) is our labelled illustration. Hook type: tool + time payoff (how-to). Gemini n8n 56106/56107 (clean first time, no lettering; Gemini trigger node is "Cowork Image Request", not "Webhook"); 3:2 art shrunk 82% bottom-right as `-3x2-art2.jpg` so the right-aligned headline clears the awnings; 4:5 top and bottom bands flattened to one paper colour; no 9:16 on a carousel day. Carousel PDF 10 pages, carousel video 64.8s silent, 4.0 MB; no Higgsfield credits, no voiceover. jsDelivr validated straight after push and again before the video creates. Approved in session ("proceed"); no Kaizen reshare (default). WPvibe not available, n8n publisher 56109: blog https://kaizenaiconsulting.com/gemini-business-plugin-competitor-check/ (URL from the GBP call to action; `ignored` not read), Google Business PROCESSING (localPosts/7661235201503878470). LinkedIn personal carousel `6b1faefeefefde7cc9c299f6` (https://www.linkedin.com/feed/update/urn:li:ugcPost:7538164909487009793/, documentTitle and firstComment set); X `6b1faf2a49a6a73a46309d3b` (https://twitter.com/i/web/status/2132399244183056845, 4:5 image); Instagram reel `6b1faf3349a6a73a46309d61` (https://www.instagram.com/reel/Dg7Ey36R6k0/, 4:5 reel cover); TikTok `6b1faf3652fd6998b2961e65` (4:5 cover, AI-content disclosure on) published 08:57 UTC (empty platformPostUrl, normal); all five confirmed with posts_get_post by 08:58 UTC. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-15 — hundred-and-fourteenth run (Tuesday, no LinkedIn), dynamic topic: "ChatGPT Can Now Watch Your Videos: Film a Job Once and Get the Staff Training Guide in 15 Minutes, Not 2 Hours" (slug `chatgpt-video-staff-training-guide`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run passed first time. Considered Gemini agent (US/CA/AU/KR only), Claude Duet GA (UK/EEA billing excluded), Meta unlabelled-AI-image reach limit (compliance, ruled out) and Musqet agent readiness. Sources (search summaries only; WebFetch could not resolve the sites): OpenAI learn.chatgpt.com GPT-6.3 Astra (11 Dec, native audio and video, Plus/Pro/Business/Edu/Enterprise), 9to5Mac launch report, SmartScope upload guide (MP4/WebM up to 512 MB, no published length limit, not in Temporary Chat), FM Magazine on CIMA UK SME survey (time 39%, budget 41% as training barriers). 2 hours to 15 minutes per guide, 6 routines = about 10.5 hours, is our labelled illustration. Hook type: tool + time payoff (how-to). Gemini n8n 56121/56122 (3:2 came back with digits on the checklist, painted out locally as `-3x2-clean.jpg`, then shrunk 72% bottom-right as `-3x2-art2.jpg` so the headline clears; 4:5 clean); no 9:16 (HyperFrames used the 4:5 art). Archer Conversational `eleven_v3`, one take per line (n8n 56123 to 56140; 56127 and 56131 came back inline, regenerated as 56139/56140 with slightly longer wording), pauses 0.3s, no stretch, loudnorm; HyperFrames `hyperframes/chatgpt-video-staff-training-guide/` (copied from `chatgpt-dotmail-forward-admin`), 70.6s, -13.1 LUFS, 7.6 MB; no Higgsfield credits. Lesson: a bare `call_tool posts_create_post` with `{}` saves an empty draft, deleted straight away (6b20fb92...). Approved in session ("proceed"). WPvibe not used, n8n publisher 56142: blog https://kaizenaiconsulting.com/chatgpt-video-staff-training-guide/ (URL from the GBP call to action; `ignored` not read), Google Business PROCESSING (localPosts/1316839801781384698). X `6b20fb8c32468cf09138bdc9` https://twitter.com/i/web/status/2132756134930833470 (4:5 image); Instagram reel `6b20fba16786b5c913bbf64e` https://www.instagram.com/reel/Dg9nHl6s_-B/ (4:5 reel cover); TikTok `6b20fba488403ced8468a852` https://www.tiktok.com/@kaizenaiconsulting/video/7719446555899612438 (4:5 cover, AI disclosure on); all confirmed published by 08:36 UTC. Video URL revalidated right before the video creates. Idempotency keys on the Instagram and TikTok creates; no 409s. No Sheet row (dynamic topic).
- 2026-12-16 — hundred-and-fifteenth run (Wednesday, how-to day, LinkedIn day), topic chosen by Prad in session: "Claude Widgets: Put Every Customer Waiting on a Reply on Your Home Screen" (slug `claude-widgets-reply-queue`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. First draft was a dynamic how-to, "Claude or ChatGPT: your 2026 year in review in 30 minutes" (`*-claude-chatgpt-year-in-review*` files left in the repo, unused); **Prad replaced it: "today's post should be on the new widget feature from Claude... make a widget on something that small businesses need".** Sources: Anthropic changelog "Ask Claude for a Home Screen widget" and article "Make your own phone widgets with Claude" (both 14 Dec 2026, read in full via the web-fetch agent: beta on Pro, Max and Ultra; iOS 26.4+ and Android 12+; one connected app or approved websites per widget; refresh every 15 to 60 minutes; pauses after 7 days unopened; counts toward usage limits; most health and finance connectors unsupported; no regions listed), HBR "The Short Life of Online Sales Leads" (2011, 1.25m leads, within an hour nearly 7x as likely to qualify). Widget built as our own HTML mock-up ("Waiting on you", Gmail replies oldest first, green/amber/red, demo data, labelled) in `drafts/widget-mock/`, rendered with Playwright to `image/2026-12-16-claude-widgets-reply-queue-mock.png` and used as a `shot` slide; not a real Claude screenshot (offered to swap in Prad's). Gmail as widget source and the Settings > Connectors path not verified on a device. 2.5 hours a week and GBP 4,800 a year (one GBP 400 job a month) are our labelled illustrations. Hook type: tool + payoff (how-to), tool named first. Gemini n8n 56153/56154 (clean, no lettering; 3:2 art shrunk 72% bottom-right as `-3x2-art2.jpg` so the headline clears the phone; 4:5 top and bottom bands flattened as `-4x5-art2.jpg`). Carousel PDF 11 pages, carousel video 69.4s silent, 4.4 MB; no Higgsfield credits, no voiceover. Approved in session ("Perfect. Please proceed."); no Kaizen reshare (default). n8n publisher 56160: blog https://kaizenaiconsulting.com/claude-widgets-reply-queue/ (URL from the GBP call to action; `ignored` not read), Google Business PROCESSING (localPosts/5334789626512733807). LinkedIn personal carousel `6b2256e288b9abb34d7058af` (https://www.linkedin.com/feed/update/urn:li:ugcPost:7538894977536512000/, documentTitle and firstComment set); X `6b225718622c38c258fd0c9c` (https://twitter.com/i/web/status/2133129314946146452, 4:5 image); Instagram reel `6b2257218729d1c8e1c29f52` (https://www.instagram.com/reel/DhAQzAnim9C/, 4:5 reel cover); TikTok `6b225725622c38c258fd0cf6` (https://www.tiktok.com/@kaizenaiconsulting/video/7719828685657935126, 4:5 cover, AI disclosure on); all confirmed published with posts_get_post by 09:19 UTC. Video URL revalidated right before the video creates. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-17 — hundred-and-sixteenth run (Thursday, Reactive day, no LinkedIn), dynamic topic: "Claude Slides: Turn Your Notes Into a Client Deck in 20 Minutes, Not 3 Hours" (slug `claude-slides-client-deck`, service `/build/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Considered ChatGPT Skydive (14 Dec, excludes UK/EEA), Copilot connector write actions (enterprise), Gemini minis (preview, admin step) and Meta Muse connections (US/CA). Sources (search summaries only): Anthropic changelog "Designs, decks, and docs in Claude" and pricing page (Slides on Free, Pro, Max, Team, Enterprise; some Anthropic pages still say beta on paid plans), release trackers for Design and Slides in Desktop (15 Dec), 24Slides survey (960+ marketers, almost 5 hours a week on presentations), Indezine on the 2014 To The Point / De Cijferij study. 3 hours vs 20 minutes per deck, 2 a month = about 64 hours a year, is our labelled illustration. Flagged to Prad: third Claude post in four days; Slides menu names not checked on a device. Hook type: tool + time payoff (how-to), tool named first. Gemini n8n 56165/56166 (clean first time, no lettering, no shrink needed; no 9:16). Archer Conversational `eleven_v3`, one take per line (n8n 56167 to 56184; short lines 56170, 56174 and 56179 replaced by longer takes 56182 to 56184 before fetching to avoid the inline-return quirk), pauses capped about 0.3s, no stretch, loudnorm; HyperFrames `hyperframes/claude-slides-client-deck/` (copied from `chatgpt-video-staff-training-guide`), 60.6s, -16.4 LUFS, 8.1 MB; no Higgsfield credits. Approved in session ("proceed"). n8n publisher 56186: blog https://kaizenaiconsulting.com/claude-slides-client-deck/ (URL from the GBP call to action; `ignored` not read), Google Business PROCESSING (localPosts/3726808357106257193). X `6b2397e92e99b8f52efa8b10` https://twitter.com/i/web/status/2133473786586366150 (4:5 image); Instagram reel `6b2397f35879053749ba09be` https://www.instagram.com/reel/DhCtdsltRmE/ (4:5 reel cover); TikTok `6b2397f6a2c55583fa76eef4` https://www.tiktok.com/@kaizenaiconsulting/video/7720181438145989910 (4:5 cover, AI disclosure on); all confirmed published with posts_get_post by 08:08 UTC. Video URL revalidated right before the video creates. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-18 — hundred-and-seventeenth run (Friday, case study, LinkedIn day): "Claude Code Case Study: How a Dance School Doubled Its Free-Trial Enquiries in the First Month" (slug `streets-ahead-dance-studio`, service `/build/`). No `PENDING-PUBLISH.md`; no Pending Sheet rows (sample); push dry-run passed. All six listed case studies done except Kati (#5, inputs unchanged: no consent, "not live yet"), so I asked Prad and stopped before spending credits; **Prad chose a new case study in session: Streets Ahead Dance Company (Enfield), built by Prad in Claude Code in VS Code with Supabase and Resend.** Facts from Prad in session: client agreed to be named; results "doubled the number of people enquiring about trials within 1 month", more trials booked; Kathy's review supplied by Prad (quoted verbatim, "Ai" set as "AI"); build took a month but **do not mention build time**; children's names and parents' numbers off limits. The site was unreachable from the session (DNS); thum.io via n8n fetch 56199/56200/56203 only caught the intro animation, so visuals are Prad's four screenshots (home, trial form, Leads board, Content), with leads cards, signed-in email and event thumbnails blurred locally; hero photo left unblurred as on the live site. Follow-up timings and email wording not supplied, so copy only says "each stage gets its own email". Sources: HBR short life of online leads, Class Manager on trial conversion, Supabase and Resend pricing pages (via search summaries). Gemini n8n 56201/56202 (clean, no lettering; 3:2 art shrunk 66% bottom-left with feathered edges as `-3x2-art2.jpg`; no 9:16). Archer Conversational `eleven_v3`, one take per line (n8n 56204 to 56214; 56205 cut for length), pauses capped 0.3s, no stretch, loudnorm; HyperFrames `hyperframes/streets-ahead-dance-studio/` (copied from `claude-electrician-website`, generated by a small script), 66.3s, -14.0 LUFS, 5.2 MB after re-encode (render was 16.5 MB). Carousel PDF 10 pages with 4 `shot` slides. Approved in session ("Proceed"); no Kaizen reshare (default). WPvibe not available, n8n publisher 56215: blog https://kaizenaiconsulting.com/streets-ahead-dance-studio/ (`ignored` empty), Google Business PROCESSING (localPosts/7294120507455511780). LinkedIn personal document `6b25292d7962a1c15db30370` https://www.linkedin.com/feed/update/urn:li:ugcPost:7539670543269126145/ (documentTitle + firstComment set); X `6b2529657440e10a3d402261` https://twitter.com/i/web/status/2133904878552440981 (4:5 image); Instagram reel `6b2529695727b2bfa5a11d2b` https://www.instagram.com/reel/DhFxeKMIByL/ (4:5 reel cover); TikTok `6b25296b7962a1c15db30421` https://www.tiktok.com/@kaizenaiconsulting/video/7720622846879223062 (4:5 cover, AI disclosure on); all confirmed published with posts_get_post by 12:41 UTC. Idempotency keys on every create; no 409s. No Sheet row (case study). **Follow-up, 14:07 UTC: Prad judged the carousel "doesn't hit that well" for this one and asked for the video on LinkedIn instead.** Carousel post unpublished from LinkedIn (`posts_unpublish_post`, confirmed deleted); replaced by a video post on the personal profile `6b253e0a22b9f2b285ed70dc` https://www.linkedin.com/feed/update/urn:li:ugcPost:7539692832987471874/ (same caption, same firstComment, 4:5 thumbnail), published first time.
- 2026-12-19 — hundred-and-eighteenth run (Saturday, no LinkedIn), Prad-requested topic: "7 Connectors Every Small Business Should Add to Claude and ChatGPT" (slug `seven-ai-connectors`, service `/automate/`). No `PENDING-PUBLISH.md`; push dry-run first failed only on a stale local `main`. **n8n was signed out at fire time**, so the run stopped before spending credits and pushed a notification; Prad reconnected it in session. Prad then sent a Facebook reel by Will Francis ("7 connectors every marketer should add to Claude and ChatGPT", 178s, split screen: presenter top, Plugins directory screen recording below, captions on the split) and asked us to copy it. We did not repost his footage; v1 was our own Gmail/Calendar/Drive/Canva/HubSpot/Xero/Notion list in the usual HyperFrames format (61.5s, Gemini n8n 56225 to 56227, Archer n8n 56228 to 56246). Prad said "copy the video more" and allowed reading it (no Apify connector here, so yt-dlp + faster-whisper in the Higgsfield sandbox). r2/r3 copy his format and seven tools (Apify, Ahrefs, Notion, Chatfuel, Higgsfield, HubSpot/Mailchimp, Granola) in our own words: Kai on top, captions on the split, our own mock directory below; Archer Conversational `eleven_v3`, one take per beat (n8n 56248 to 56257), 86.5s, -12.6 LUFS, `hyperframes/seven-ai-connectors-r2/`. **Prad asked for real logos**: Apify/Ahrefs/Chatfuel icons fetched from their own sites via the Higgsfield sandbox (session proxy blocks them), Notion/HubSpot/Mailchimp from Simple Icons, now in `brand/logos/`. **Prad flagged the Instagram grid: the reel icon sits top-right and covered our right-aligned headlines**, so `render_cover.sh` gained `"align": "left"` and the 4:5 cover now uses it. Sources: Amex SME Barometer July 2026, OpenAI connectors help, Anthropic connectors directory guide; per-tool directory availability in the UK not verified. Approved in session ("Proceed"). WPvibe not available, n8n publisher 56260: blog https://kaizenaiconsulting.com/seven-ai-connectors/ (`ignored` empty), Google Business PROCESSING (localPosts/5221328082426076376). X `6b26a84b002b34c189038ba1` https://twitter.com/i/web/status/2134316011738321071 (4:5 image); Instagram reel `6b26a850002b34c189038bae` https://www.instagram.com/reel/DhIsbmWhfu-/ (4:5 reel cover); TikTok `6b26a85309b5a5b61cba0ae1` (4:5 cover, AI disclosure on, empty platformPostUrl, normal); all confirmed published with posts_get_post by 15:54 UTC. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-20 — hundred-and-nineteenth run (Sunday, no LinkedIn), dynamic topic: "ChatGPT or Claude: Find Your 20 Best Customers in 10 Minutes and Bring Them Back in January" (slug `best-customers-january`, service `/grow/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Considered Claude Quick Write (17 Dec, dictation in any app, Free to Ultra; rejected as a retread of the 11-30 Wispr Flow post and a fourth Claude post in five days), Claude Motion (Team/Enterprise only), Gemini Live Duplex (UK excluded) and the ChatGPT estate agent plugin (Zillow-only). Evergreen use case instead. Sources (search summaries only): HBR "The Value of Keeping the Right Customers" (Gallo 2014, 5 to 25x; Reichheld/Bain 5% retention, 25% to 95% profit), OpenAI file uploads FAQ (Free has uploads with lower limits), ICO guide to PECR electronic mail marketing (soft opt-in). GBP 400 (5 of 20 x GBP 80) is our labelled illustration. Hook type: tool + time and money payoff (how-to). Gemini n8n 56262/56263 (clean first time, no lettering, no shrink; no 9:16). Archer Conversational `eleven_v3`, one take per line (n8n 56264 to 56277; 56275 dropped for length, its "our example" label kept on screen), pauses 0.3s, no stretch, loudnorm; no listen check possible (faster-whisper model download blocked by the proxy). HyperFrames `hyperframes/best-customers-january/` (copied from `claude-slides-client-deck`), 78.4s, -12.8 LUFS, 7.9 MB; no Higgsfield credits. Approved in session ("proceed"). WPvibe not available, n8n publisher 56278: blog https://kaizenaiconsulting.com/best-customers-january/ (URL from the GBP call to action; `ignored` not read), Google Business PROCESSING (localPosts/8972647688264570628). X `6b278302d927b7e696b3ea36` https://twitter.com/i/web/status/2134550854719996029 (4:5 image); Instagram reel `6b2783075040ee6ddee88e7a` https://www.instagram.com/reel/DhKXREyuflH/ (4:5 reel cover); TikTok `6b27830ad927b7e696b3ea52` https://www.tiktok.com/@kaizenaiconsulting/video/7721284253794700566 (4:5 cover, AI disclosure on); all confirmed published with posts_get_post by 07:28 UTC. Video URL revalidated right before the video creates. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-21 — hundred-and-twentieth run (Monday, how-to day, LinkedIn day), dynamic how-to: "ChatGPT Can Now See Your Screen: Get Talked Through Any Software Job and Win Back 40 Hours a Year" (slug `chatgpt-screen-share-software-help`, service `/ai-training/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run passed first time. Considered ChatGPT Dotmail emailing suppliers (retread of 12-13), Gemini Helium in Workspace and Claude Salesforce (Team/Enterprise). Sources (search summaries only): 9to5Mac and The Next Web on GPT-Live-1.2 (18 Dec 2026: live video and screen sharing in ChatGPT Voice on iOS and Android for Plus, Pro, Business, Enterprise; Free and Go get Quip without video; + > Share screen, video icon top right; OpenAI caveat on quick movements and small print), bdaily on the 2015 Altodigital survey (500 UK SMEs, over three weeks a year on DIY IT, 17% Google problems). UK availability not stated anywhere (gradual rollout), flagged to Prad. 40 hours a year (2 jobs a week, 30 to 5 minutes, 48 weeks) is our labelled illustration. Hook type: tool + time payoff (how-to), tool named first. Gemini n8n 56288/56289 (clean first time, no lettering, no shrink; 4:5 left-aligned; no 9:16). Carousel PDF 10 pages, carousel video 64.8s silent, 3.9 MB; no Higgsfield credits, no voiceover. Approved in session ("proceed"); no Kaizen reshare (default). n8n publisher 56290: blog https://kaizenaiconsulting.com/chatgpt-screen-share-software-help/ (URL from the GBP call to action; `ignored` not read), Google Business PROCESSING (localPosts/3484257903564810299). LinkedIn personal carousel `6b28d299c41474c936362642` (https://www.linkedin.com/feed/update/urn:li:ugcPost:7540676995139956736/, documentTitle and firstComment set); X `6b28d2bd22b26ac764c67d24` (https://twitter.com/i/web/status/2134911341143978271, 4:5 image); Instagram reel `6b28d2c422b26ac764c67d36` (https://www.instagram.com/reel/DhM7Kr8onR-/, 4:5 reel cover); TikTok `6b28d2c722b26ac764c67d3f` (https://www.tiktok.com/@kaizenaiconsulting/video/7721653457291087126, 4:5 cover, AI disclosure on); all confirmed published with posts_get_post by 07:20 UTC. A bare `call_tool posts_create_post` again saved an empty draft (6b28d282...), deleted straight away: always pass arguments. Video URL revalidated right before the video creates. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-22 — hundred-and-twenty-first run (Tuesday, no LinkedIn), dynamic topic: "Claude Sonnet 5.6 Works on the Free Plan: Catch the Errors in Your Supplier Bills in 20 Minutes" (slug `claude-sonnet-5-6-supplier-bill-check`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run passed first time. Considered Gemini agent (UK excluded until early 2027), ChatGPT Skydive (not in the UK) and Claude Quick Write (retread). Sources: Anthropic announcement 21 Dec 2026 (read in session: Sonnet 5.6 default on Free; external tester, 540 pages of company documents, 94% of planted errors vs 65% for Sonnet 5.5), Claude help centre (20 files per chat) and Anthropic privacy centre (model improvement setting), both via search summaries. No reliable UK figure for supplier overcharging found, so none used. GBP 900 a year (3 suppliers x GBP 25 x 12) and 20 minutes (5 suppliers x 4 minutes) are our labelled illustrations; prompt not tested on real bills; flagged to Prad, along with the overlap with 12-06. Hook type: tool + time and money payoff (how-to), tool named first. Gemini n8n 56306/56307 (clean first time, no lettering, no shrink; no 9:16). Archer Conversational `eleven_v3`, one take per line (n8n 56308 to 56320; 56317 dropped for length, its 65% comparison kept on screen), pauses 0.3s, no stretch, loudnorm; no listen check possible. HyperFrames `hyperframes/claude-sonnet-5-6-supplier-bill-check/` (copied from `best-customers-january`), 86.4s (over the 60s target), -12.6 LUFS, 6.9 MB; no Higgsfield credits. Approved in session ("proceed"). n8n publisher 56321: blog https://kaizenaiconsulting.com/claude-sonnet-5-6-supplier-bill-check/ (`ignored` empty; read it from the "Publish to Kaizen website" node, and the GBP result from "Post to Google Business"), Google Business PROCESSING (localPosts/7925810514024356356). X `6b2a2b2c1ddc7186ae57d118` https://twitter.com/i/web/status/2135281175245496736 (4:5 image); Instagram reel `6b2a2b311ddc7186ae57d128` https://www.instagram.com/reel/DhPjVuDtcDQ/ (4:5 reel cover); TikTok `6b2a2b3471b7ae9b8611181b` https://www.tiktok.com/@kaizenaiconsulting/video/7722032270336380182 (4:5 cover, AI disclosure on); all confirmed published with posts_get_post by 07:50 UTC. Video URL revalidated right before the video creates. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-23 — hundred-and-twenty-second run (Wednesday, how-to day, LinkedIn day), dynamic how-to: "Claude 3D Builds: Design a Custom Part in Plain English and Skip the £120 Design Bill" (slug `claude-3d-builds-custom-part`, service `/build/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Considered Gemini agent for Workspace Business (UK not stated) and Claude Projects messaging each other. Sources: Anthropic changelog, article and help centre (21 Dec 2026, read in session: beta on Pro, Max, Ultra; web, desktop, iOS, Android; file creation setting; Share > Export; STL, 3MF, STEP; stress test is an estimate), Bicester3D custom CAD (from £30/hr, most small jobs 2 to 6 hours, n8n fetch 56333), Sync 3D FAQ (30 g bracket £10.85 Tracked 48, simple design from photos from £20, n8n fetch 56334). £120 (4 hours x £30) is our labelled worked example. UK availability not stated by Anthropic and the prompt was not run in 3D Builds; both flagged to Prad, along with this being the sixth Claude post in eight days. Hook type: tool + money payoff (how-to), tool named first. Gemini n8n 56331/56332 (no lettering; 4:5 top band flattened locally). Slide 3 is our own drawing (`drafts/3d-builds-mock/render.js`), labelled as such. Carousel PDF 11 pages, carousel video 69.4s silent, 4.3 MB; no Higgsfield credits, no voiceover. `render_carousel_video.sh` now captures in three browsers, about 3x faster (compared frame identical). Approved in session ("proceed"); no Kaizen reshare (default). WPvibe not available, n8n publisher 56335: blog https://kaizenaiconsulting.com/claude-3d-builds-custom-part/ (`ignored` empty), Google Business PROCESSING (localPosts/4338691285620488528). LinkedIn personal carousel `6b2b80b6b5da438eb627501f` (https://www.linkedin.com/feed/update/urn:li:ugcPost:7541413790450388992/, documentTitle and firstComment set); X `6b2b80ec6bb1ac5c5238918a` (https://twitter.com/i/web/status/2135648124873887831, 4:5 image); Instagram reel `6b2b80ef43394571345c2014` (https://www.instagram.com/reel/DhSKNCTA44d/, 4:5 reel cover); TikTok `6b2b80f143394571345c201b` (4:5 cover, AI disclosure on, empty platformPostUrl, normal); all confirmed published by 08:07 UTC. Video URL revalidated right before the video creates. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-24 — hundred-and-twenty-third run (Thursday, Christmas message, no topic post): no `PENDING-PUBLISH.md`; push dry-run passed first time. `posts_list` showed a different Christmas film, "Even Santa needed one small change", already scheduled in Zernio for 08:00 UTC (created overnight, outside this pipeline; its media is not in this repo), so nothing was created or published by this run. Verified with posts_get_post after 08:05 UTC, all published: Instagram https://www.instagram.com/reel/DhUunAUPrJ0/, TikTok https://www.tiktok.com/@kaizenaiconsulting/video/7722778291001658646, Kaizen LinkedIn page https://www.linkedin.com/feed/update/urn:li:ugcPost:7541775374586802176/, X https://twitter.com/i/web/status/2136009617725354231 (all Zernio `6b2c67937a25f1159b29da03`); Prad's LinkedIn `6b2ca16fc1228d411aea508d` https://www.linkedin.com/feed/update/urn:li:ugcPost:7541775408313233408/. The Kai video (`2026-12-24-christmas-message`) was NOT published: held to avoid a double post and offered to Prad, no answer yet. Do not publish it later without a live approval. No blog or Google Business post, no credits spent, no Sheet row.
- 2026-12-25 — no run log entry was written that day. The "2026 year in review" draft (`2026-12-16-claude-chatgpt-year-in-review*`, new cover `image/2026-12-25-claude-chatgpt-year-in-review-4x5.jpg`) was offered; `posts_list` and the publisher executions on 12-26 show nothing went out. Still unpublished; overlaps with the 12-20 best customers post.
- 2026-12-26 — hundred-and-twenty-fourth run (Saturday, no LinkedIn), dynamic topic: "Claude Can Open Your Gmail Attachments: Get a Year of Invoices Into One Spreadsheet in 20 Minutes, Not 3 Hours" (slug `claude-gmail-invoices-spreadsheet`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Considered Claude saved logins (US only), Claude Projects messaging each other, Claude file transfers with connectors and ChatGPT Skydive (not in the UK). Sources: Anthropic changelog 12 Nov 2026 (Gmail attachments, paid plans) and help pages (Google Workspace connectors, about 12 MB a file; create and edit files; use connectors), read in session; GOV.UK business records and Amex SME Barometer via search summaries. 3 hours (90 invoices x 2 minutes) to 20 minutes (4 batches x 5) is our labelled illustration; prompt not run on a real inbox; both flagged to Prad. Hook type: tool + time payoff (how-to), tool named first. Gemini n8n 56363/56364 (no lettering; 4:5 background came back grey, recoloured to paper and shrunk 92% so the footer clears the feet; no 9:16). Archer Conversational `eleven_v3`, one take per line (n8n 56365 to 56373), pauses 0.3s, no stretch, loudnorm; no listen check possible. HyperFrames `hyperframes/claude-gmail-invoices-spreadsheet/` (copied from `claude-sonnet-5-6-supplier-bill-check`), 67.8s, -12.8 LUFS, 6.4 MB; no Higgsfield credits. n8n `execute_workflow` now rejects `type` inside `inputs`: pass `triggerNodeName` and `inputs: { webhookData: { method: 'POST', body } }`. Approved in session ("proceed"). n8n publisher 56374: blog https://kaizenaiconsulting.com/claude-gmail-invoices-spreadsheet/ (`ignored` empty), Google Business PROCESSING (localPosts/6167806700253057728). X `6b2f740680cea6f8ae26f143` https://twitter.com/i/web/status/2136733801803850070 (4:5 image); Instagram reel `6b2f740d80cea6f8ae26f169` https://www.instagram.com/reel/DhZ36cnR6nc/ (4:5 reel cover); TikTok `6b2f740fc752b467b8e71e6c` https://www.tiktok.com/@kaizenaiconsulting/video/7723519508001967382 (4:5 cover, AI disclosure on); all confirmed published with posts_get_post by 08:02 UTC. Video URL revalidated right before the video creates. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-27 — no run log entry was written that day. The Google Vids draft (`2026-12-27-google-vids-price-list-video*`, Sunday, no LinkedIn) has no approval on record, and `posts_list` and the publisher executions on 12-28 show nothing went out. Still unpublished; mentioned to Prad on 12-28 as an option for 12-29, no answer yet.
- 2026-12-28 — hundred-and-twenty-fifth run (Monday, how-to day, LinkedIn day), dynamic how-to: "Gemini Notebook: Stop Answering the Same Staff Questions and Win Back 50 Hours a Year" (slug `gemini-notebook-staff-questions`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run passed first time. First post on Gemini Notebook (NotebookLM's new name). Considered ChatGPT dot meeting notes (Business/Enterprise on Mac only) and Gemini skills with notebooks (sharing and attachments reported inconsistently). Sources: Google Gemini Notebook Help read in full (n8n fetches 56424 to 56430: free plan 50 sources, private sharing up to 50 users, Configure Chat > Custom on every plan, Drive sources sync, viewers can open sources even in chat view, United Kingdom listed); Protime study of 2,000 UK employees via search summary only. 50 hours a year (5 questions x 5 minutes x 5 days x 48 weeks = 100 hours, half handled) is our labelled illustration. Not tested on a real account, and Google does not say whether custom chat settings carry over to viewers; both flagged to Prad. Hook type: tool + time payoff (how-to), tool named first. Gemini n8n 56431 to 56433 (56432, the first 4:5, drew two overlapping books and was replaced by 56433; no lettering, no shrink; no 9:16). Carousel PDF 10 pages, carousel video 64.8s silent, 3.9 MB; no Higgsfield credits, no voiceover. Use curly quotes inside a carousel `quote`: straight ones render the opening mark backwards. Approved in session ("proceed"); no Kaizen reshare (default). WPvibe not available, n8n publisher 56435: blog https://kaizenaiconsulting.com/gemini-notebook-staff-questions/ (`ignored` empty, read from the "Publish to Kaizen website" node), Google Business PROCESSING (localPosts/8155732308646489124). LinkedIn personal carousel `6b32167856eaaba74da76f61` (https://www.linkedin.com/feed/update/urn:li:ugcPost:7543223769671168000/, documentTitle and firstComment set); X `6b321698716502354adeefcb` (https://twitter.com/i/web/status/2137458104346263940, 4:5 image); Instagram reel `6b32169b8957d93083039442` (https://www.instagram.com/reel/DhfBSxUBmJJ/, 4:5 reel cover); TikTok `6b3216a18957d93083039455` (https://www.tiktok.com/@kaizenaiconsulting/video/7724261240062643478, 4:5 cover, AI disclosure on); all confirmed published with posts_get_post by 08:00 UTC. Video URL revalidated right before the video creates. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).

## Fear-hook series (set by Prad, 2026-11-03)

**Retired 2026-11-24** by the READ FIRST topic and hook rule at the top of this file. Do not continue this list.

The next 10 non-carousel posts use fear-of-missing-out hooks (deadline, "if you do not do this you miss out", professional-tool angles; LinkedIn-friendly). Prad will compare their traction against earlier posts, so log each post's Zernio ids and later pull analytics against the prior ten. Topic list: 1 Making Tax Digital from April 2027 (drafted 2026-11-03), 2 seven things to do before starting a business, 3 AI search visibility for local firms, 4 first-to-reply and missed enquiries (new angle, missed calls covered 29 Oct), 5 AI tools professionals already use, 6 the weekly email time cost (our own illustration, labelled), 7 three things AI cannot do for you (confidentiality, GDPR), 8 staff pasting client data into AI (cyber survey figure), 9 late-payment cost. Every figure must be sourced and exactly worded.

**Character animation (Prad, 2026-11-03):** videos should feel like conventional character animation, not flat pictures sliding about. Use an original Kaizen robot mascot (navy body, electric blue panels, teal antenna bulb; do not copy Anthropic's Clawd) generated as the 9:16 base, then animate it with kling3_0_turbo, prompting acting and squash and stretch. First used 2026-11-03.
- 2026-11-03 (second entry) — dynamic topic, first of the fear-hook series: "Almost 3 Million UK Sole Traders Are Heading for Quarterly Tax Updates. Is Your Start Date April 2027?" (Making Tax Digital for Income Tax; figures from accountancy-body search summaries because gov.uk was blocked in-session, penalty wording flagged for checking). Tuesday, no LinkedIn. First run with the Framer Motion pipeline: 58s explainer (hook over layered mascot scene from render_layers.sh, morphing slides from render_slides.sh, Kaizen end card), no Higgsfield credits spent (4 Gemini element images, 3 cover/base images). Approved by Prad in session, pushed to main, validate_media passed. Published: blog and Google Business via n8n execution 55400 (ignored: none; GBP state PROCESSING), X 6ae9bad6357bcf7832a11a5c (published), Instagram 6ae9bae7357bcf7832a11a9a, TikTok 6ae9baee8ebc7e9a48738d5c (both processing at time of logging). Hook type: number-led fact. No Sheet row (dynamic topic). Voiceover trial planned for 4 Nov.

## Voiceover (set by Prad, 2026-11-03)

Videos get a voiceover from Prad's ElevenLabs clone, "Prad Clone Voice", voice id `74g7IjNQd7KXruHiWh9T` (chosen over "Prad - Storytelling", `w6ur438ocLvv7NfXHV6y`, as more natural). The session cannot reach ElevenLabs directly; use the n8n workflows instead: `GNMQMEEZIAUxGuer` "Kaizen — ElevenLabs TTS (Cowork)" (trigger node "Cowork TTS Request", body `{ voiceId, text, modelId? }`, returns the MP3 as base64 in the "Audio to Base64" node, `json.audioBase64`) and `lkxm0RqIIHs0Gygp` "Kaizen — ElevenLabs Voices (Cowork)" (lists voices). Write one short narration line per slide from the slide copy, generate each line separately, set the slide times from the audio lengths, mix the audio into the render in place of the silent track. The video must still work with sound off. First used 2026-11-04 (planned).

**Higgsfield is no longer part of the daily video pipeline (Prad, 2026-11-03).** Videos are built with the Framer Motion engine: `render_layers.sh` for animated element scenes, `render_slides.sh` for the hook, morphing information slides and the Kaizen end card. Hook slide shows the exact caption hook; the slides carry detailed points; the end card is the Kaizen CTA.
- 2026-11-04 — seventy-sixth run (Wednesday), dynamic topic, fear-hook series #2: "6 in 10 UK Businesses Started in 2019 Were Gone in Five Years. 7 Things to Sort Before You Start" (ONS five-year survival, 2019 cohort about 38% still trading, via secondary analysis because ONS and gov.uk could not be opened; closures include retirements and mergers, hedged in the post; GOV.UK links for Self Assessment, trading allowance and VAT £90,000; 96 hours a year is our own illustrative arithmetic, 2 hrs x 48). Hook type: number-led fact. No `PENDING-PUBLISH.md`. Push dry-run first failed only on a stale local ref. Wednesday is normally a how-to Playbook day, but the 11-03 fear-hook list was followed (non-carousel); LinkedIn went out as a text post with a 3:2 image on the Kaizen page. First voiceover build: five lines from n8n ElevenLabs `GNMQMEEZIAUxGuer` ("Prad Clone Voice"), mixed with ffmpeg `adelay` at each slide start; new `engine/render_checklist.sh` and `src/app_checklist.jsx` (hook, 3-step list, stat card, 3-step list, end card), base is a slow zoom on the 9:16 still. Covers: 3:2 art shrunk 80% and padded so the headline cleared it; 4:5 has a faint lighter band left in. No Higgsfield credits spent. Draft approved in-session ("proceed"). n8n publisher execution 55418 (website + GBP): blog https://kaizenaiconsulting.com/before-you-start-a-business-uk/ (URL from the Google Business call to action), Google Business post PROCESSING at submission. X `6aeae3ab87da4ca289ef22a4`, Instagram `6aeae3ae87da4ca289ef22c4` and LinkedIn Kaizen page `6aeae3cd87da4ca289ef2387` (urn:li:share:7523652931716489216, firstComment set) confirmed published; TikTok `6aeae3b187da4ca289ef22d8` still processing at last check, verify at the start of the next run. No 409s. No Sheet row (dynamic topic).
- 2026-11-05 — seventy-seventh run (Thursday, Reactive slot, no LinkedIn), dynamic topic, fear-hook series #3: "45% Now Ask AI Who to Call. 6 Checks So Your Business Gets Named" (BrightLocal 2026 Local Consumer Review Survey 45% use AI for local services, up from 6%, survey not UK-only, via secondary coverage; SOCi 2026 Local Visibility Index: ChatGPT recommends 1.2% of locations vs about 36% in the Google 3-Pack, multi-location brands, mostly not UK, vendor study; Local Falcon 83% of US restaurants invisible in ChatGPT; BrightLocal AI visibility study 50% Maps/AI overlap; original reports could not be opened, so figures rest on search summaries and the post hedges them; 5 enquiries x £150 = £750 a month is our own illustrative arithmetic). Hook type: number-led fact. Yesterday's TikTok `6aeae3b187da4ca289ef22d8` confirmed published. No `PENDING-PUBLISH.md`. Push dry-run first failed only on a stale local ref. Gemini stills (3:2 art shrunk 78% and padded so the headline cleared the phone). Voiceover from n8n ElevenLabs `GNMQMEEZIAUxGuer`, five lines. I first ran `render_slides.sh` by mistake (no typography); the checklist config needs `render_checklist.sh`. Stat bar now takes optional `barStart`/`barEnd` so 1.2% is not drawn as a full bar. At Prad's request the video was made more dynamic (`-r3`): animated hook scene (phone, bubble, pin, shops), Kaizen robot mascot hopping between slides, bouncier captions, spinning logo, count-up numbers, all in `engine/src/app_checklist.jsx`. No Higgsfield credits. Draft approved in-session ("Publish"). n8n publisher execution 55433 (website + GBP; output node returned only the GBP post, blog URL https://kaizenaiconsulting.com/ai-search-local-business-visibility/ taken from its call to action, `ignored` not visible), Google Business post PROCESSING at submission. X `6aec3578f5647fdaaea6fa20` published; Instagram `6aec357af5647fdaaea6fa30` and TikTok `6aec357ef5647fdaaea6fa56` processing at last check. No 409s. No Sheet row (dynamic topic).

## Recurring character "Kai" and a more expressive voiceover (set by Prad, 2026-11-05)

After seeing the animated `-r3` cut of 2026-11-05, Prad said he does not always need a character, but would like one consistent recurring character who appears once in a while, named Kai. Treat the existing Kaizen robot mascot (blue body, navy face screen, teal antenna, arms and feet; `Mascot` in `engine/src/app_checklist.jsx`) as Kai unless Prad supplies a different design. Rules: Kai is an occasional guest, not in every video; keep the design identical each time (do not redraw or restyle it per day); Kai presents advice only and never invents a testimonial or experience, per the presenter hard limits above. Prad also referred to a reference video for the style he wants ("this is the style of video") but it did not reach the session, so ask him to re-send it (commit it to the repo or share a link) before building the next Kai-led video, and match its pacing and motion rather than guessing.

Voiceover: Prad finds the "Prad Clone Voice" read too flat and wants it more emotional and engaging, in this and future posts. What can be changed from the session: write narration as spoken, with short sentences, a clear emotional beat per line (surprise at the number, urgency on the risk, warmth on the call to action), contractions, and punctuation that shapes delivery (commas, ellipses, question marks, one idea per line). The n8n TTS workflow `GNMQMEEZIAUxGuer` only passes `voiceId`, `text` and `modelId` (default `eleven_multilingual_v2`); it does not expose stability, style or speed, so those cannot be tuned from here yet. Next steps to try, in order: pass a more expressive `modelId` if the ElevenLabs account supports it and test one line; if delivery is still flat, add voice settings (lower stability, higher style) to the workflow, which needs Prad's go-ahead because it edits a live workflow; and generate two takes per line and keep the livelier one. Log what was tried and how it sounded in the Run log.

## Kai is locked: design D1 (set by Prad, 2026-11-05)

This supersedes the earlier line in the "Recurring character" section that said the Kaizen robot mascot in `app_checklist.jsx` would be Kai: Prad rejected that robot as not good enough. Kai is now the **floating squircle orb, direction D1**: matte deep navy rounded-square body, thin electric blue rim light around a glossy dark face screen, two glowing teal eyes with curved eyebrows and a small teal smile, two separate floating navy hands with a thin blue edge, soft teal glow underneath. Stylised 3D-animation look for adults, not childish. Never redraw or restyle him.

Assets: the approved reference is `brand/kai/mockups-orb/kai-D1-refined-navy.jpg` (Higgsfield media id `a149f1c3-189e-4a83-b3e5-a427fd94a705`). The transparent 2048px pose set is in `brand/kai/poses/` (`kai-idle`, `kai-point`, `kai-think`, `kai-celebrate`, `kai-shrug`, `kai-present`, contact sheet `kai-pose-sheet.jpg`). Other directions are kept in `brand/kai/mockups/` and `brand/kai/mockups-orb/` for reference only. To make a new pose, use Higgsfield `generate_image` with model `gpt_image_2_6`, `background: transparent`, 1:1, 2k, quality high, and the D1 media id as the `image_references` media, with a prompt that restates the design above and names only the new pose and expression (about 1 to 2 credits each; fetch the PNG via n8n workflow `T89V0h08JMpWkCE5` and decode `fileBase64`). Eyes and brows carry the emotion: happy arcs for good news, tilted brows and a flat mouth for concern, one raised brow for thinking.

Usage: Kai appears once in a while, not in every video, and gives advice only (no testimonials or invented experience). Animate him in the Framer Motion engine by compositing the pose PNGs as layers (gentle float, squash on arrival, swap pose per beat); he can sit in a corner of a slide or lead a hook. Not yet built into the engine: do that on the first Kai-led video and log it here.

## Voiceover style decision (set by Prad, 2026-11-05)

After the 2026-11-05 expressiveness test, Prad chose **option 2**: the "Prad Clone Voice" on the default model (`eleven_multilingual_v2`, no `modelId`), with the narration scripted for delivery (short beats, a number on its own line, ellipses, a question to land the point), not the `eleven_v3` emotion-cue model. Generate each line as it comes and then **speed it up in the edit**, not in the script or the TTS call: Prad wants a quicker pace. Use ffmpeg `atempo` (pitch-preserving), applied per line before it is delayed into position (about 1.25x was the first value offered; Prad picks the exact speed), then compute the slide start times from the sped-up line lengths so lip movement or slide beats stay in step. Keep the on-screen text working with the sound off. Test clips are in `drafts/voice-test/`.

Speed chosen by Prad, 2026-11-05: **1.15x**. Apply `atempo=1.15` to every narration line in the edit (a 7.5s read becomes about 6.5s), then set slide start times from the sped-up lengths.

## Narrator voice: Archer (set by Prad, 2026-11-05)

Prad dropped his voice clone and chose a British male ElevenLabs voice called Archer. The account has two: **"Archer"** (`L0Dsvb3SLTyegXwtm47J`, calm British, thirty-something) and "Archer - Conversational" (`Fahco4VZzobUeiPqni1S`). Prad approved the pair of test clips without naming one, so use plain **Archer `L0Dsvb3SLTyegXwtm47J`** by default and switch if he says otherwise. Same pipeline as the voiceover decision above: n8n `GNMQMEEZIAUxGuer` with this `voiceId`, default model, script written for delivery, `atempo=1.15` in the edit. The clone `74g7IjNQd7KXruHiWh9T` is retired from the daily pipeline.

- 2026-11-06 — seventy-eighth run (Friday), backlog clear: "The 9 AI Tools I Rely On to Run Kaizen, and Why" (slug `my-ai-stack-9-tools`), re-approved by Prad in session ("go") at 07:10 UTC. Published via n8n publisher (execution 55471): website live at https://kaizenaiconsulting.com/my-ai-stack-9-tools/, `ignored` empty, Google Business post created (state PROCESSING at publish). Zernio posts pre-scheduled 2026-11-05 for 09:00 UTC checked and intact: LinkedIn personal `6aed082fcdbc6ffd7a8dbdc7`, X `6aed0831cdbc6ffd7a8dbdd0`, Instagram `6aed0832cdbc6ffd7a8dbdde`, TikTok `6aed0834cdbc6ffd7a8dbdef`. Still open at time of logging: post-publish verification of those four, the Kaizen page reshare of the LinkedIn post, and the Sheet needs no change (dynamic topic). No new topic drafted. The push dry-run first failed only because local `main` was behind origin, not a proxy error.

- 2026-11-06 (close-out) — all four scheduled Zernio posts confirmed published at about 09:01 UTC (LinkedIn personal, X `2118629889297244413`, Instagram, TikTok). Kaizen page reshare skipped by Prad's instruction after the LinkedIn post reached only 22 impressions in five hours. `PENDING-PUBLISH.md` cleared.

## LinkedIn personal-profile reach tests (set by Prad, 2026-11-06, start the week of 9 November)

Analysis on 2026-11-06 (97 LinkedIn posts via `analytics_get_analytics`): personal-profile average impressions per post by week went 247, 272, 215, 571 (peak 981 on 2026-10-15), 312, 172, then 60 for the week of 2 November; the 2026-11-06 post had 22 impressions and 0 likes after five hours. Followers still grew (507 to 560 since 21 September), so this is distribution, not audience loss. The "1 comment" on nearly every personal post is our own first comment, so real comments are close to zero. Company page averages about 14 impressions on 22 followers and is a separate ceiling. Causes are hypotheses, not confirmed. Run these tests for two weeks and log impressions, reach, likes and real comments per post (exclude our own first comment) in the Run log:

1. **Hook.** Open every personal post with a first-person claim or a concrete number, the pattern behind the 981 and 478 impression posts. No advice-style openers ("Price per token is the wrong thing to compare"), no lists of names.
2. **Question.** End on a question a reader can answer in one line from their own experience.
3. **First comment timing.** Do not set `firstComment` on the post for the test weeks. Post the links as a comment about an hour after publishing (`comments_reply_to_inbox_post`), or skip them on some posts, so the first hour is not a self-comment with two links. Alternate, and log which was used.
4. **Format.** One of the two weekly personal posts is a plain text post (no PDF), the other stays a carousel. Log which.
5. **Fixed slot.** Schedule every personal post for 07:30 UTC (07:30 UK in winter; recheck after the clocks change) so timing is not a variable.
6. **Needs Prad, not the pipeline:** reply to every comment in the first hour, and comment on other people's posts for about 10 minutes before and after each post. The run should remind him at draft time, not claim it was done.

- 2026-11-07 — Kai built into the engine: `Mascot` in `engine/src/app_checklist.jsx` now draws the locked Kai D1 orb from 520px pose PNGs in `engine/brand/kai-{point,present,shrug,celebrate}.png` (downscaled from `brand/kai/poses/`), one pose per slide, instead of the rejected robot. The first 2026-11-07 draft (`first-to-reply-wins.mp4`) wrongly used the old robot and was superseded by `-r2`. Check any checklist build for the right character before presenting.
- 2026-11-07 — seventy-ninth run (Saturday, Reactive slot, no LinkedIn), dynamic topic, fear-hook series #4: "70% of UK Customers Pick the First Business to Reply. 5 Checks So It Is You" (Moneypenny/Censuswide Jan 2026, 5,001 UK consumers, 70% choose first responder, 23% keep trying after silence; via trade-press and search summaries, report PDF not opened; 78% and 47-hour figures deliberately left out as weakly sourced; £800 a month is our own illustrative arithmetic, 4 x £200). Hook type: number-led fact. Push dry-run first failed only on a stale local `main`. No `PENDING-PUBLISH.md`. Gemini stills clean first time; Archer voiceover (5 lines, atempo 1.15); first video build wrongly used the retired robot mascot, Prad caught it, rebuilt as `-r2` with Kai D1 poses (see engine note above). No Higgsfield credits. Draft approved in-session ("post"). n8n publisher execution 55486 (`ignored` not visible, blog URL from Google Business CTA): https://kaizenaiconsulting.com/first-to-reply-wins-uk-small-business/, Google Business post PROCESSING at submission. X `6aeed8b691e05017ddd9156c` confirmed published; Instagram `6aeed8b9e8f2fa368007f111` and TikTok `6aeed8bbe8f2fa368007f115` still processing at last check, verify at the start of the next run. No 409s. No Sheet row (dynamic topic).
- 2026-11-08 — eightieth run (Sunday), dynamic topic, fear-hook series #5: "47% of UK Small Businesses Now Use AI. 5 Jobs to Start With This Week" (Simply Business 2026 SME Insights Report, 1,842 UK small businesses, 47% use AI vs 22% in 2025, 19% very confident; via Simply Business news page and trade coverage, full report not opened; Enterprise Nation 21% regular / 6% embedded as contrast; 80 hours a year is our own illustrative arithmetic, 20 min x 240 days). Hook type: number-led fact. Push dry-run first failed only on a stale local ref. Yesterday's IG/TikTok published; a separate Instagram post ("Your website, rebuilt in 24 hours", 6aede4f2b5d085bf8c71275c) failed because Trial Reels need 1,000+ followers. Gemini stills clean first time; Archer voiceover (5 lines, atempo 1.15). Prad said Kai's position looked random: Kai now follows the content (beside the hook art, under each list item as it lands, by the stat card) via waypoints in `engine/src/app_checklist.jsx`; the hard-coded phone/shop/pin hook scene is now opt-out with `hook.scene: false`; list item spacing is configurable (`lead`, `gap`, `footAt`); the first cut's third list items and footnote barely showed, fixed in `-r2`. NOT PUBLISHED: Prad chose a Diwali post for today and held this for Tuesday 2026-11-10 (see `PENDING-PUBLISH.md`). No Sheet row (dynamic topic).

- 2026-11-09 — eighty-first run (Monday, Playbook day, how-to series #4), "Claude Prompts: 5 Copy-and-Paste Fixes for the Admin Eating Your Week" (slug `claude-admin-prompts`). Backlog first: the held 2026-11-08 "47% of UK small businesses use AI" post was presented and Prad chose to leave it for Tuesday 2026-11-10 (still in `PENDING-PUBLISH.md`, needs a fresh live approval). Sources: American Express SME Business Barometer (1,000 UK owners, about 11 hours a week on admin, July 2026) and HeyBRB UK Admin Drain Report (167 owners, about 8 hours, vendor survey); both via search summaries, pages could not be opened (hosts not reachable from the session). 40 hours a year is our own illustrative arithmetic (10 min x 5 jobs x 48 weeks). Prad's changes: every prompt ends "If you are unsure of anything, ask me follow-up questions before you start", with that line as the "secret ingredient" on slide 6 (page 7 of the PDF, counter 06/08); cover has a highlighted pill "Don't miss slide 6", slide 6 is a featured dark slide. New `highlight` (cover) and `feature`/`quote` (item) options in `engine/carousel_html.py`. Final assets `-r3` (PDF 10 pages, 64.8s video). Hook type: plain-English outcome (how-to), tool named first. Push dry-run first failed only on a stale local branch. No Gemini 9:16, no Higgsfield credits (2 Gemini stills). Draft approved in-session ("Proceed"). n8n publisher execution 55512: blog https://kaizenaiconsulting.com/claude-admin-prompts/, `ignored` empty, Google Business post PROCESSING. X `6af194f8c35790575c01ff65` published; TikTok `6af1950a817c8d4b8a0303d8` published; Instagram `6af19507817c8d4b8a0303c8` still processing at last check, verify next run; LinkedIn personal profile `6af19522c35790575c01ff9b` (urn:li:ugcPost:7525492757335961600, PDF via jsDelivr, documentTitle set) published. LinkedIn reach tests: no firstComment set at publish (test 3, comment with the blog link to be added by hand about an hour after posting, or skipped; log which); format = carousel; Kaizen page reshare not done (Prad did not ask for it, skipped after the 11-06 result); posted about 09:41 UTC, not the 07:30 test slot, because approval came after it. No Sheet row (dynamic topic).
- 2026-11-11 — eighty-second run (Wednesday, how-to slot), Prad's topic pick: "ChatGPT Now Lets You Claim Your Business: How to Do It, and Who Can Today" (slug `claim-your-business-in-chatgpt`). No run was logged for 2026-11-10 and the held 2026-11-08 "47% use AI" post never went out; it was re-presented first, and Prad scrapped it ("Scrap that, write about this instead", linking OpenAI's Businesses in ChatGPT launch of 10 Nov), so `PENDING-PUBLISH.md` is removed. Sources: OpenAI announcement (openai.com blocked in-session, WebFetch ENOTFOUND), TechCrunch, Search Engine Roundtable, The Next Web, plus launch-day guides for UK eligibility (online businesses with a website can claim; local shop/restaurant claims US only; Business Agents US only) and verification methods (phone, email, DNS TXT, Shopify); 1.2bn weekly users is OpenAI's figure. Steps not checked against OpenAI's help page; said so in the draft. Hook type: brand-news + how-to, tool named first. Prad supplied the OpenAI logo: the first upload arrived as an all-black JPEG (transparent PNG flattened), the second as a phone screenshot, cut out to `brand/logos/openai-knot-{navy,white}.png` (crop must use the file's real 1080px scale, and mask the Google Lens button). Carousel build: 9-page PDF (not posted, LinkedIn went text-only) and 58.2s video; Gemini 3:2 and 4:5 stills clean first time (executions 55524/55525), 3:2 art shrunk 66% to the bottom-left so the headline cleared it, knot logo composited beside the headline. No Higgsfield credits, no voiceover. jsDelivr returned 403 for the new MP4 twice right after push (PDF fine), then passed at publish time about an hour later. Approved in-session ("Proceed"). n8n publisher execution 55527: blog https://kaizenaiconsulting.com/claim-your-business-in-chatgpt/, `ignored` empty, Google Business post PROCESSING. Instagram `6af42b95c190bac96cf106c1` published (https://www.instagram.com/reel/DfmFidOgi8d/); X `6af42bc0e8fac63523270db8` published; LinkedIn personal profile `6af42bc2e8fac63523270dc9` (urn:li:share:7526204083309817856) published as plain text (reach test 4: text format this week; test 3: no firstComment, blog link to be added by hand about an hour later or skipped; posted about 08:48 UTC, not the 07:30 slot, because approval came after it; no Kaizen page reshare); TikTok `6af42b99263f58419e84ca1f` published 08:48 UTC (empty platformPostUrl, normal for TikTok). No 409s. No Sheet row (dynamic topic).
- 2026-11-11 (follow-up) — Prad asked why the carousel was not on LinkedIn: the run chose text-only for reach test 4 and only flagged it inside the captions draft. Prad chose to leave it (no carousel posted today, text post stays). Lesson: when a how-to day's LinkedIn format departs from the carousel, ask Prad explicitly at draft time rather than noting it in the caption file.
- 2026-11-12 — eighty-third run (Thursday, Reactive slot, no LinkedIn), Prad's topic pick: "Claude: Which Model to Use for Which Job in Your Business" (slug `claude-which-model-for-which-job`), from Claude's LinkedIn post of 11 Nov. Drafted by the 2026-11-12 morning routine session (commit ed6567a: single-image 4:5 infographic and 3:2 version, built in HTML from `drafts/2026-11-12-claude-models-infographic.py`, no video). Published from the 2026-11-11 session at Prad's request ("proceed"), after checking `posts_list` showed nothing from the morning session. Hook type: brand-news / how-to, tool named first. n8n publisher execution 55539: blog https://kaizenaiconsulting.com/claude-which-model-for-which-job/, `ignored` empty, Google Business post PROCESSING. X `6af5813822448d6ed3181d9f` published; Instagram image post `6af5813ce8e7083a9feb5154` published (https://www.instagram.com/p/DfosWSBgjoZ/); TikTok photo post `6af5814e22448d6ed3181e04` published 09:05 UTC (first use: `tiktok_settings.media_type: 'photo'`, `photo_cover_index: 0`, `description` carries the caption, `content` is the 90-char title, `auto_add_music: true`). No 409s. No Sheet row (dynamic topic). The morning session must NOT also publish this post.
- 2026-11-12 — eighty-third run (Thursday, Reactive slot, no LinkedIn), Prad's topic pick: "Claude: Which Model to Use for Which Job in Your Business" (slug `claude-which-model-for-which-job`), built from Claude's LinkedIn post of 11 Nov. Format per Prad's brief: single image, no video. Kaizen-style HTML infographic (navy line, four cards: model, Claude's one-liner, a "For you" job, the trade-off), generator `drafts/2026-11-12-claude-models-infographic.py`, `image/2026-11-12-claude-which-model-{4x5,3x2}.jpg`; no Gemini or Higgsfield credits. Fable 5.2 released 9 Nov (9to5Mac); plan access (Opus not on Free, Fable heaviest on allowance) rests on third-party summaries only, hedged in the post; Simply Business 47% as context. Hook type: brand-news/how-to, tool named first. Push dry-run passed after fast-forwarding a stale local main. No `PENDING-PUBLISH.md`. WPvibe not available, so n8n was used. Approved in-session ("approve"). Publishing: n8n execution 55539 (09:04 UTC) had already published the blog https://kaizenaiconsulting.com/claude-which-model-for-which-job/ (`ignored` empty) and a Google Business post (PROCESSING), along with X `6af5813822448d6ed3181d9f` (https://twitter.com/i/web/status/2120805036779319571), Instagram `6af5813ce8e7083a9feb5154` (https://www.instagram.com/p/DfosWSBgjoZ/) and a TikTok photo post `6af5814e22448d6ed3181e04` (https://www.tiktok.com/@kaizenaiconsulting/video/7707208479290838294), all published 09:04 to 09:05 UTC. This session's own calls at about 09:19 then got a 409 from each Zernio call and a website 409 "slug already exists" (execution 55542). Checked: the content matched, everything was live once, nothing was duplicated. The origin of the 09:04 calls is not visible from this session. Lesson: before publishing, check `posts_list` and today's publisher executions. No Sheet row (topic pick, no queue row).
- 2026-11-12 (follow-up) — HyperFrames pilot, at Prad's request: today's infographic rebuilt as a 30s 1080x1920 video in `hyperframes/claude-which-model/` (hook, four cards building on the navy line, navy outro "Start on Opus. Switch when the job tells you."), Archer voiceover in six lines (n8n TTS executions 55543 to 55548, trimmed, atempo 1.15), -15.4 LUFS. `check` passed clean after fixes (contrast, 28px floor, dead stretches, audio durations); rendered in 30.5s. Output `video/2026-11-12-claude-which-model-hyperframes.mp4`, sent to Prad, NOT published. New runbook section "HyperFrames trial for videos" sets up Friday's Docker video in HyperFrames.
- 2026-11-13 — eighty-fourth run (Friday, LinkedIn day), Prad's brief in place of the case study: "Docker: Do You Actually Need It? A Vibe Coder's Guide" (slug `do-you-need-docker-vibe-coding`, service `/build/`). No `PENDING-PUBLISH.md`; push dry-run passed; `posts_list` and publisher executions checked clean before publishing. Sources: Supabase local development docs (`supabase start` uses Docker by default, re-verified), Docker overview and WSL 2 docs ("a few GB" kept; sources disagree on the exact Docker Desktop default), Fortune 23 Jul 2025 on the Replit database deletion (1,206 executives, 1,196 companies; Replit then split dev and production databases). Hook type: plain-English question / how-to, tool named first. Gemini stills: first pair drew LEGO-style studs, regenerated once with smooth wooden blocks (executions 55552/55553 rejected, 55560/55561 used); 3:2 art shrunk 78% so the headline cleared the laptop. HyperFrames trial video (`hyperframes/do-you-need-docker/`, six scenes, Archer voiceover n8n 55554 to 55559, atempo 1.15): 42.2s, -15.3 LUFS, `check` clean after fixing a hook overlap, art crowding a title, three short holds and a 3.6s dead stretch, render 50s, whole build about 15 minutes; curly opening quotes needed `&ldquo;` (straight quotes rendered as closing quotes in Space Grotesk). Carousel PDF 10 pages via `render_carousel.sh`. No Higgsfield credits. Approved in-session ("proceed"; carousel on LinkedIn and X thread taken as the recommended defaults). n8n publisher execution 55562: blog https://kaizenaiconsulting.com/do-you-need-docker-vibe-coding/, Google Business post PROCESSING. X thread (7 posts, first use of `threadItems`) `6af6cdb09564beb36b04b328` published (https://twitter.com/i/web/status/2121162019818627266); LinkedIn personal carousel `6af6cde31c175913f9930ebb` published (urn:li:ugcPost:7526928044997976064, documentTitle set; reach test 3: no firstComment, blog link to be added by hand or skipped; test 4: carousel format; posted 08:44 UTC, not the 07:30 slot; no Kaizen page reshare); Instagram reel `6af6cdc21c175913f9930d9d` published 08:45 UTC (https://www.instagram.com/reel/DfrOuDVilsl/); TikTok `6af6cdc49564beb36b04b361` published 08:44 UTC (empty platformPostUrl, normal for TikTok). No 409s. No Sheet row (topic pick).
- 2026-11-14 — eighty-fifth run (Saturday, Reactive slot, no LinkedIn), dynamic topic, fear-hook series #6: "39% of UK Firms Paying for AI Got a Bigger Bill Than Expected. 5 Checks Before Yours Lands" (slug `ai-bill-shock-5-checks`, service `/advise/`). Sources: Pax8 Q3 2026 SMB AI Pulse Report (12 Oct, 350 UK leaders: 39% of AI payers had a bill or usage charge higher than expected, 24% found unapproved AI tools/agents, 23% formally review built AI), via Pax8 news post, Compare the Cloud and TechRadar (PDF not opened); Fasthosts unused-software estimate via IT Brief. £480 and £960 are our own illustrative arithmetic at £20 a month. Hook type: number-led fact (fear hook). No Pending Sheet rows, no `PENDING-PUBLISH.md`; push dry-run first failed only on a stale local main. Gemini stills clean first time (executions 55572 to 55574); 3:2 art shrunk 70% to the bottom-left so the headline cleared the balloons. First video: checklist engine with Archer voiceover (n8n 55575 to 55579), 34s. At Prad's request rebuilt in HyperFrames (`hyperframes/ai-bill-shock/`, five scenes reusing the same voice lines, cues timed from silencedetect): 33s, -18 LUFS, `check` clean after fixing two `line_unread` holds and an outro wrap that pushed text into the logo, render 50s, `video/2026-11-14-ai-bill-shock-hyperframes.mp4`; its jsDelivr URL returned 403 for a few minutes after the push, then validated. The HyperFrames cut is the one published. Caught before publishing: the blog's closing total said one duplicate plus two seats = £960 (it is £720); reworded to two duplicates plus two seats. Approved in-session ("proceed"). n8n publisher execution 55580: blog https://kaizenaiconsulting.com/ai-bill-shock-5-checks/, `ignored` empty, Google Business post PROCESSING. X `6af81f3c55b950419a7ed4f7` published (https://twitter.com/i/web/status/2121524459165082036); Instagram reel `6af81f548b2609404ce1f3d5` published 08:44 UTC (https://www.instagram.com/reel/Dftzi33nE0x/); TikTok `6af81f561a97cc31aa03b8a1` published 08:44 UTC (empty platformPostUrl, normal for TikTok). Raw `posts_create_post` via `call_tool` takes snake_case top-level keys (`media_items`, `publish_now`, `tiktok_settings`), not camelCase. No 409s. No Sheet row (dynamic topic).
- 2026-11-15 — eighty-sixth run (Sunday, Reactive slot, no LinkedIn), dynamic topic, fear-hook series #7 (staff pasting client data into AI): "Half of UK Founders Put Sensitive Data Into Public AI Last Month. 5 Fixes That Take 10 Minutes" (slug `ai-data-leak-5-fixes`, service `/advise/`). Sources: Startups.co.uk with Sage, Startup AI Paradox Report (400+ UK founders, owners and C-suite; about half shared sensitive company information with public AI in the past month; report not opened, via the Startups.co.uk news page and Resultsense); Microsoft UK / Censuswide Oct 2025 (2,003 UK employees: 71% used unapproved consumer AI, 51% weekly, 32% concerned about company or customer data privacy, 28% no approved alternative, just under 8 hours a week saved); PagerDuty 2026 UK report (250 office staff at $500m+ firms: 86% shared work info, 51% pasted emails). Dropped an unverifiable "23% customer data" figure. Settings paths (ChatGPT Data controls, Claude Privacy, Gemini Apps Activity) rest on third-party guides; the post says menus may differ. Hook type: number-led fact (fear hook). No Pending Sheet rows, no `PENDING-PUBLISH.md`; push dry-run first failed only on a stale local main. Gemini stills clean first time (executions 55585 to 55587); 3:2 art shrunk 70% to the bottom-left. HyperFrames video (`hyperframes/ai-data-leak/`, copied from `ai-bill-shock`, five scenes, Archer voiceover n8n 55588 to 55592, atempo 1.15): 32s, -15.8 LUFS, `check` clean apart from the same generic `outside_safe_zone` notes yesterday's project also shows; fixed a hook art crop that hid the cloud and an orphaned word on the rule card before rendering; render 41s; `video/2026-11-15-ai-data-leak-hyperframes.mp4`. Gemini trigger node is "Cowork Image Request", TTS "Cowork TTS Request", publisher "Cowork Publish Request". `tar` is used to copy a project (no `rsync` in the container). No Higgsfield credits. Approved in-session ("proceed"). WPvibe not available, n8n used. n8n publisher execution 55593: blog https://kaizenaiconsulting.com/ai-data-leak-5-fixes/ (URL from the Google Business call to action; `ignored` not visible in the returned node), Google Business post PROCESSING. X `6af96a038367a782426f4715` published (https://twitter.com/i/web/status/2121879632693600465); TikTok `6af96a0a8367a782426f475d` published; Instagram reel `6af96a078367a782426f4738` published. No 409s. No Sheet row (dynamic topic).
- 2026-11-16 — eighty-seventh run (Monday, Playbook day, how-to carousel), dynamic how-to (first how-to series exhausted, flagged to Prad): "ChatGPT: Reply to Every Google Review in 10 Minutes a Week" (slug `chatgpt-google-review-replies`, service `/grow/`; deeper than the one review prompt in the 11-09 post, flagged, Prad kept it). Sources via search summaries, pages not opened: Feefo The Trust Advantage 2026 (Censuswide, 3,000 UK consumers, Feb 2026, 85% check at least one review provider before buying); BrightLocal LCRS 2026 (1,002 US adults, 89% expect owners to respond); Google Business Profile Help 3474050; Search Engine Land (Google AI reply test US, Brazil, India only). 8 hours a year is our own illustrative arithmetic (10 min x 48 weeks). Hook type: plain-English outcome (how-to), tool named first, ChatGPT for vendor balance ahead of Tuesday's Claude post. No Pending Sheet rows, no `PENDING-PUBLISH.md`; push dry-run first failed only on a stale local main. Carousel PDF 10 pages and 64.8s carousel video (`render_carousel.sh` / `render_carousel_video.sh`, OpenAI knot inline logo); Gemini stills clean first time (executions 55600/55601), 3:2 art shrunk 66% to the bottom-left so the headline cleared it. No Higgsfield credits, no voiceover. jsDelivr 403 on the new PDF for about 40 minutes after push, then validated (522,139 bytes, matches local). Approved in-session ("proceed"; LinkedIn format question unanswered, so the series default carousel was used). WPvibe not available, n8n used. `posts_list` and today's publisher executions checked clean first. n8n publisher execution 55602: blog https://kaizenaiconsulting.com/chatgpt-google-review-replies/ (URL from the Google Business call to action), Google Business post PROCESSING. X `6afac477a261a34befd13d18` published (https://twitter.com/i/web/status/2122251629655163178); Instagram reel `6afac47bfff8cdadd17c30f4` published (https://www.instagram.com/reel/Dfy-MdXgj_A/); TikTok `6afac4809e263a173fd9f9e7` published (empty platformPostUrl, normal); LinkedIn personal carousel `6afac4aa8aa0b0821494b776` published (urn:li:ugcPost:7528017649889558529, documentTitle set; reach test 3: no firstComment, blog link to add by hand about an hour later or skip; test 4: carousel; posted 08:54 UTC, not the 07:30 slot; no Kaizen page reshare). No 409s. No Sheet row (dynamic topic).
- 2026-11-17 — eighty-eighth run (Tuesday, no LinkedIn), Prad's topic request of 2026-11-13: "Claude Sheets, Whiteboards and Meetings: What Claude's New Office Apps Could Do for Your Business" (slug `claude-sheets-whiteboards-meetings`, service `/build/`). Verified against Anthropic's own pages, both opened with WebFetch: claude.com/resources/articles/sheets-whiteboards-data (10 Nov: Sheets and Whiteboards beta on all paid plans, web/desktop/mobile, on by default for Team, off by default for Enterprise; Dashboards GA as Claude Data) and claude.com/blog/claude-meetings (12 Nov: beta, Team and Enterprise, Google Meet only, leaves calls with outside guests by default, keeps no audio, docs and whiteboards free until 10 Feb 2027). No country limits are stated. The product name is "Claude Meetings". Stat: Owl Labs State of Hybrid Work 2026 (2,014 UK employees: 41% meeting fatigue, 54% too long), via City AM, report not opened. 48 hours a year is our own illustrative arithmetic (15 min x 4 meetings x 48 weeks). Hook type: brand-news, tools named first. No `PENDING-PUBLISH.md`. Push dry-run first failed only on a stale local `main`. Gemini stills clean first time (executions 55610 to 55612). HyperFrames video `hyperframes/claude-sheets-meetings/` (copied from `ai-data-leak`; hook, tools, stat, meetings, outro), Archer voiceover (n8n 55613 to 55617, atempo 1.15), 33.6s, -15.5 LUFS, `check` clean after fixing two dead stretches and one unread line. No Higgsfield credits. Approved in-session ("proceed"). WPvibe not available, so n8n was used: execution 55621, blog https://kaizenaiconsulting.com/claude-sheets-whiteboards-meetings/, `ignored` empty, Google Business post PROCESSING. X `6afc29c4f3439ba9959d5bd6` published (https://twitter.com/i/web/status/2122635280498774489); Instagram reel `6afc29cb8f7542e53a91631f` and TikTok `6afc29d03cbf3825a3eda3e5` (4:5 cover on both). No 409s. No Sheet row (topic set by Prad).
- 2026-11-18 — eighty-ninth run (Wednesday, how-to day, LinkedIn day). First draft was a Gemini in Gmail how-to (blog, captions, carousel, covers, video built and pushed: `*-gemini-in-gmail*`, never published); Prad replaced it in session with his own idea: "Looking for a Job? Make Yourself Found With Your Own CV Website" (slug `cv-website-make-yourself-found`, service `/build/`, audience job seekers as a deliberate one-off, hashtags #jobsearchuk and #careeradvice added). Built a fictional example: CV site `drafts/cv-site-example/index.html` and matching A4 CV `jordan-ashby-cv.pdf` for "Jordan Ashby" (AI-generated headshot via Gemini n8n 55625, labelled fictional on page and in the blog). Covers are device-frame screenshots of the site (`-r2`), not Gemini art. Video r5 (70.2s): carousel hook, scrolling website and CV segments and a green-tick "Hired." card rendered frame by frame with Playwright, then the how-to steps; Archer voiceover (n8n 55626 to 55628, 55630 to 55637, atempo 1.15) over the in-house `musicgen_daily.py` bed, ducked, -16.5 LUFS (needs numpy for /usr/bin/python3). Prad asked for a much more detailed blog prompt: an interview-style prompt (existing CV, experience, add/remove, 8 to 12 grilling questions, plan, build site, build CV) plus a job-fit interview hack; blog about 1,810 words, 1,250 without prompts. Sources via search summaries: ISE 2025-26 via Times Higher Education (141 applications per graduate vacancy), TestGorilla 2026 via OnRec (3 in 4 UK recruiters think AI writes at least half of CVs), Netlify changelog (Drop). Hook type: question + outcome. Push dry-run passed. No `PENDING-PUBLISH.md`, no Sheet rows. WPvibe not available, n8n used. Approved in session; Prad chose video on LinkedIn instead of the carousel (cannot combine). n8n publisher execution 55638: blog https://kaizenaiconsulting.com/cv-website-make-yourself-found/, Google Business post PROCESSING. LinkedIn personal video `6afd65ffd89d0fd48fc0ce20` published (urn:li:ugcPost:7528740578407333888; reach test 3: no firstComment; posted 08:47 UTC, not the 07:30 slot; no Kaizen page reshare). X `6afd6619d89d0fd48fc0cec4` published (https://twitter.com/i/web/status/2122974937317007864). Instagram reel `6afd65e3216af71b681254ed` published 08:47 UTC (https://www.instagram.com/reel/Df4HAIQjhKd/) and TikTok `6afd65e6d89d0fd48fc0cd83` published 08:47 UTC (empty platformPostUrl, normal), 4:5 cover on both, both confirmed with posts_get_post. No 409s. No Sheet row (topic set by Prad). Tomorrow reuses this post (see section above).
- 2026-11-20 — ninetieth run (Friday, Case study Friday #4, LinkedIn day): "Worktop Compare: A 3D Price Calculator That Sends Better Leads, Built With Claude in a Month" (slug `worktop-compare-price-calculator`, service `/build/`). Facts from the `worktop` inputs doc (Claude, Supabase, Lovable, Apify, ChatGPT; 1 month; not live, so no results or quote; earlier client version "£7m worth of leads in 11 months", worded as lead value; Castia Marble not named) plus the site's own public copy (6 steps, 7 stone types, live 3D preview, up to 5 local fabricators matched on postcode coverage and stone capability, fabricators vetted). Site stats band (2,500+ quotes etc.) and the £5 lead price deliberately left out. Sources: Checkatrade renoflation 2026 (41% over quote, £1,325, 36% online research) via Insight DIY, MyJobQuote quartz £250 to £600 per m, Sketchfab 3D configurator $15,000 to $50,000. Hook type: we-claim/number. Push dry-run passed (non-fast-forward only). No `PENDING-PUBLISH.md`, no Pending Sheet rows. Note: the 2026-11-19 CV-website reuse draft was never published (no run logged); flagged to Prad, still not published. Prad asked mid-session to refocus on lead quality and the AI-built 3D UI and to use real screenshots, including the live 3D of a U-shape with an island and a video of it rotating. Screenshots: calculator and home via thum.io through n8n media fetch (home stats band cropped). 3D: the session cannot reach worktop-compare.com, so the site's own bundle (index + WorktopScene chunk, fetched via n8n) was run in local Playwright, with Supabase GETs answered from table dumps fetched via n8n (`stone_ranges?select=*,manufacturers(*)` to force a large, file-saved response) and a small PostgREST emulator; walked Quartz > Caesarstone > White Attica 20mm > U-Shape 2400/3600/2400 + 2400x1000 island; nothing submitted. A GitHub Actions screenshot job was blocked by the session's safety check and never created. Orbit: 210 drag frames composited over slide 4 (dur 8s) at 96,328 888x700. Gemini covers (n8n 55655/55656). Assets: carousel `doc/2026-11-20-worktop-compare-price-calculator-r3.pdf`, video `video/...-r4.mp4` (57.6s), covers `image/2026-11-20-worktop-compare-{3x2,4x5}.jpg`, shots `image/2026-11-20-worktop-compare-shot-*`. Approved in session ("go"). WPvibe not available, n8n used: execution 55682, blog https://kaizenaiconsulting.com/worktop-compare-price-calculator/, Google Business post PROCESSING. LinkedIn personal document `6b00507086c62e10c431dc35` (urn:li:ugcPost:7529542141665017856, documentTitle set, no firstComment, no Kaizen reshare). X `6b00509e0628c23ee667b388` (https://twitter.com/i/web/status/2123776506107248652). Instagram reel `6b0050530628c23ee667b1e3` (https://www.instagram.com/reel/Df9zedyifpY/), TikTok `6b0050590d206be599b23f8c` (https://www.tiktok.com/@kaizenaiconsulting/video/7710251055400946966), 4:5 cover on both, all confirmed with posts_get_post. Posted about 13:52 UTC. No 409s. No Sheet row (case study).
- 2026-11-20 (afternoon, same session) — Prad asked for Saturday 2026-11-21's post to be a deep-dive video on his Hampden Road land sales site artifact, scheduled to fire first thing. Artifact files read with the Artifact tool (41 files: page, engine, 14 CGIs/drawings, 21 equirectangular panos), served locally and recorded with Playwright at 540x960 @2x: page scroll from the gardens chapter to the first floor (300 frames) and a 360° walk (hall, living room, garden, landing, bedroom 1, house 2 living room). Header with the address hidden; guide price and agent name kept out of frames and copy pending Prad's clearance. Assembled with ffmpeg: hook over cgi_front, numbered labels (sales page, every room in 360°, CGIs from the drawings), CGI pans (aerial, rear, kitchen, bath), navy Kaizen end card; Archer voiceover, 5 lines via n8n 55683 to 55687, atempo 1.15, -14.7 LUFS. First encode was 24 MB, over jsDelivr's 20 MB cap (403), so re-encoded to 9.8 MB as `-r2`; validate_media passed. Cover `image/2026-11-21-hampden-road-4x5.jpg`. Scheduled for 2026-11-21 08:30 UTC: Instagram `6b005587e4bc053f06860d29`, TikTok `6b00558b606b78c1b502b83c`, X `6b00558d157f1a179e8bfc27` (booking link only). No LinkedIn (Saturday), no blog. Hook type: we-claim/plain-English. Lesson: keep daily videos under 20 MB for jsDelivr.
- 2026-11-21 — ninety-first run (Saturday), verify only, per the Saturday note: no new topic, no Gemini or Higgsfield credits spent, no n8n publisher run. No `PENDING-PUBLISH.md`. Push dry-run first failed only on a stale local `main` (not auth), clean after fast-forward. The Hampden Road sales site video (`video/2026-11-21-hampden-road-sales-site-r2.mp4`) fired at 08:30 UTC and all three posts confirmed published by 08:34: X `6b00558d157f1a179e8bfc27` https://twitter.com/i/web/status/2124058451902877820, Instagram `6b005587e4bc053f06860d29` https://www.instagram.com/reel/Df_z0isAqiK/, TikTok `6b00558b606b78c1b502b83c` https://www.tiktok.com/@kaizenaiconsulting/video/7710540109765938454. Instagram and TikTok showed `processing` at 08:33 and `published` by the 08:38 check. No Sheet row.
- 2026-11-21 (midday, same session) — Prad asked for the Hampden Road video on his personal LinkedIn with music and a stronger CTA, approved in session. Built `video/2026-11-21-hampden-road-linkedin-music-r1.mp4` (47.2s, 11.6 MB): original cut to 39.17s, new 8s navy CTA card rendered with Playwright ("Looking to sell land? Let's talk.", "Get in touch to find out more", "Book a call: link in the comments" pill), new Archer CTA line via n8n 55693 (atempo 1.15, +4 dB to match), in-house `musicgen_daily.py` 124 BPM bed (needed `python3 -m pip install numpy`) at -13 dB with sidechain ducking under the voice, loudnorm -14 (measured -15.8 LUFS integrated, -1.4 dBTP). jsDelivr returned 403 for about 90s after the push, then validate_media passed at the full byte count. LinkedIn personal `6b018e3898b22844eee975bd` https://www.linkedin.com/feed/update/urn:li:ugcPost:7529883280314302465/ (969 chars, no links or hashtags, firstComment with the public artifact link and Calendly), Kaizen page reshare `6b018e4f98b22844eee97656` (urn:li:ugcPost:7529883313075888128), both published. Saturday LinkedIn post by Prad's explicit request, not a change to the day rule. Prad liked music on this one; consider `MUSIC=1` beds again if he asks.
- 2026-11-23 — ninety-second run (Monday, how-to day, LinkedIn day), dynamic how-to: "Gemini: Make a Week of On-Brand Black Friday Posts in One Sitting" (slug `gemini-black-friday-posts`, service `/grow/`). Google's Gemini small-business tools (business page, saved brand style, connected apps incl. Business Profile, Canva, Shopify, Wix, Xero; announced 20 Oct 2026, gradual global rollout) via search summaries, blog.google and support.google.com both unreachable in-session (ENOTFOUND), so menu names rest on coverage and early guides; the post says labels may differ. Stat: Markel Direct, 501 UK small business owners and tradespeople, 76% create or edit social content weekly, 54% spend 1 to 3 hours (Markel UK page and HJI reprint). 70 hours a year is our own illustrative arithmetic (1.5 h x 48 weeks). Hook type: plain-English outcome (how-to), tool named first, Black Friday as the reason for now. No `PENDING-PUBLISH.md`, no Pending Sheet rows; push dry-run first failed only on a stale local `main`. Flagged: the 2026-11-22 Black Friday AI-shoppers draft (`drafts/2026-11-22-black-friday-ai-*`, `video/2026-11-22-black-friday-ai-hyperframes.mp4`) was built but never approved or published; Prad has not decided on it. Carousel PDF 10 pages and 64.8s carousel video; Gemini stills clean first time (executions 55713/55714), 3:2 art shrunk 72% to the bottom-right so the right-aligned headline cleared the post tiles. No Higgsfield credits, no voiceover. All four asset URLs validated straight after the push (no jsDelivr 403 this time). Approved in-session ("Proceed"; first-comment and reshare questions unanswered, so the runbook default firstComment was used, reach-test fortnight being over, and no Kaizen reshare). WPvibe not available, n8n used: execution 55715, blog https://kaizenaiconsulting.com/gemini-black-friday-posts/ (URL from the GBP call to action), Google Business post PROCESSING. LinkedIn personal carousel `6b03f698b9c62f66b642a51a` (urn:li:ugcPost:7530545274293907456, documentTitle and firstComment set, posted 08:18 UTC); X `6b03f696d6fce2b205efbde5` (https://twitter.com/i/web/status/2124779347433119916); Instagram reel `6b03f67dc8b04d8169df3861` (https://www.instagram.com/reel/DgE7ssplTIM/); TikTok `6b03f680b9c62f66b642a472` (https://www.tiktok.com/@kaizenaiconsulting/video/7711278149291609366), 4:5 cover on both; all confirmed published with posts_get_post. No 409s. No Sheet row (dynamic topic).
- 2026-11-24 — ninety-third run (Tuesday, no LinkedIn), dynamic topic "AI Use Has Doubled in UK Firms. Only 1 in 4 Saw Their Costs Fall" (DSIT AI adoption survey 2026, exec summary read in full via n8n fetch 55725). Built and pushed (commit c70f52d): blog, captions, Gemini stills (n8n 55726 to 55728), covers, HyperFrames video `hyperframes/ai-use-doubled/` (36.2s, Archer n8n 55729 to 55733, -15.1 LUFS), all URLs validated. **Rejected by Prad, not published**: adoption-statistics posts do not engage. New READ FIRST topic and hook rule added at the top of this file (tips, new tools and use cases with a money, time or output payoff in the headline; no adoption stats, surveys or legislation). Fear-hook series retired.
- 2026-11-24 (later, same session) — Prad rejected the adoption-stats draft and set the READ FIRST payoff rule. A ChatGPT for Accounting replacement was built (`chatgpt-receipts-to-xero`, reframed as the UK workaround because Xero says the integration is US-only; Gemini n8n 55736 to 55738 and 55744, Archer 55739 to 55743, 31.8s) and held for Thu 26 Nov. Prad then chose his Christmas price-watch idea for today with Grok as the example: "Grok: Get It to Watch Your Christmas Presents and Ping You When the Price Drops" (slug `grok-christmas-price-watch`, service `/automate/`). Sources: Creative Bloq (Switch 2 £389.99 at Amazon UK and Very, from £419.99), Which? (six-month low £355), Grok Automations launch coverage (July 2026, formerly Tasks, scheduled runs hourly to monthly, push/email, free for scheduled), Tom's Guide on ChatGPT Scheduled price-drop tasks; £150 = 5 x £30 our own labelled illustration. Hook type: tool + money payoff. Gemini n8n 55747 to 55749 (9:16 came back with bands, not used in the video), Archer 55750 to 55754; HyperFrames `hyperframes/grok-price-watch/` 33.4s, -15.3 LUFS, check clean. Approved in session ("Proceed"). n8n publisher execution 55755: blog https://kaizenaiconsulting.com/grok-christmas-price-watch/, `ignored` empty, Google Business post PROCESSING. X `6b05638562209ac41088f6cb` published (https://twitter.com/i/web/status/2125171196538793990); Instagram reel `6b056389619f2d14ac1b8738` published 10:15 UTC (https://www.instagram.com/reel/DgHt2h1CKem/) and TikTok `6b05638cee4ec03911734405` published 10:15 UTC (empty platformPostUrl, normal), 4:5 cover on both, TikTok AI-content disclosure on; all confirmed with posts_get_post. No 409s. Prad asked for this post to be sponsored: no budget, platform or audience given yet, so nothing spent. No LinkedIn (Tuesday). No Sheet row (topic from Prad).
- 2026-11-25 — ninety-fourth run (Wednesday, how-to day, LinkedIn day), dynamic how-to: "Claude Sheets: Build Your Christmas Staff Rota From One Message and Win Back Hours" (slug `claude-sheets-christmas-rota`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows, push dry-run first failed only on a stale local `main`. Sources: Anthropic claude.com Sheets article and Help Center 18324300 (both opened: beta on Pro/Max/Ultra/Team/Enterprise, Artifacts tab > Sheets tile, .xlsx/CSV export, no PDF export, share links need Claude sign-in); Legion 2025 State of the UK Hourly Workforce (65% of retail managers 3+ h/week on scheduling, 42% paper or Excel) via coverage; bank holidays (Fri 25 Dec, Mon 28 Dec substitute) via secondary coverage. 2.5 h/week, about 10 h in December is our labelled illustration. Hook type: tool + time payoff (how-to). Gemini n8n 55763/55764 (9:16 55765 generated, unused on a carousel day); 3:2 art shrunk 70% to bottom-right. Prad sent back the slide prompt as too vague: r2 puts a simple prompt on slide 4 and a detailed client-grade prompt in the blog, now a standing rule (new section "Prompts: simple on the slide, detailed in the blog"). Carousel PDF `-r2` (10 pages), carousel video `-r2` 64.8s. Approved in session ("proceed"); no Kaizen reshare (default). WPvibe not available, n8n used: execution 55774, blog https://kaizenaiconsulting.com/claude-sheets-christmas-rota/, Google Business PROCESSING. LinkedIn personal carousel `6b06cdd01a11f44a0f10f10a` (urn:li:ugcPost:7531326113818669057, documentTitle and firstComment set; the create call timed out at 60s but had published once, confirmed via posts_list before anything was retried). X `6b06ce0c368baed39e9b34e3` (https://twitter.com/i/web/status/2125560459151442376). Instagram `6b06ce1188be54314af04009` failed first ("couldn't fetch your media"), one posts_retry, published 12:03 UTC (https://www.instagram.com/reel/DgKfApaPg6i/). TikTok `6b06ce13c7a38a258708883d` published 12:03 UTC (https://www.tiktok.com/@kaizenaiconsulting/video/7712078230672493846). 4:5 cover on IG and TikTok. No Sheet row (dynamic topic). Same session: 60-day content audit at Prad's request, `drafts/2026-11-25-content-audit.md` (real builds on screen and native video on Prad's LinkedIn far outperform; TikTok flat at ~650 with no follower growth; reshares and company page near zero).
- 2026-11-26 — ninety-fifth run (Thursday, Reactive day, no LinkedIn), queue topic 1 held from 2026-11-24: "ChatGPT Now Does Bookkeeping. Here's the UK Version: a Month of Receipts Into Xero in 20 Minutes" (slug `chatgpt-receipts-to-xero`, service `/automate/`). No `PENDING-PUBLISH.md`; push dry-run first failed only on a stale local `main`; Sheet sample showed no Pending rows. Re-checked on the day: Xero's ChatGPT for Accounting connection still US-only (search summaries of i-scoop, Apideck, Thredfi; i-scoop and Apideck unreachable in-session); new: FreshBooks says its plugin covers US, Canada and UK, read-only (freshbooks.com/ai/chatgpt), added to the blog. Blog reworked to the 2026-11-25 prompt rule (simple prompt, then detailed client-grade prompt with rationale); captions carry the simple prompt and point to the blog. Reused 24 Nov assets (video 31.8s, 3:2 and 4:5 covers); no Gemini or Higgsfield credits spent; all three URLs validated. Hook type: tool + time payoff. Approved in session ("Proceed"). WPvibe not available, n8n used: execution 55779, blog https://kaizenaiconsulting.com/chatgpt-receipts-to-xero/, Google Business PROCESSING. X `6b07f6d3b7f5b19a32932402` (https://twitter.com/i/web/status/2125879119439139033); Instagram reel `6b07f6d7b7f5b19a32932411` (https://www.instagram.com/reel/DgMvzLahi3B/); TikTok `6b07f6dab7f5b19a3293241d` (https://www.tiktok.com/@kaizenaiconsulting/video/7712404427763748118), AI-content disclosure on; 4:5 cover on IG and TikTok; all confirmed published with posts_get_post by 09:09 UTC. No 409s. No Sheet row (topic from the runbook queue).
- 2026-11-27 — ninety-sixth run (Friday, case study, LinkedIn day): "Claude Case Study: A Tax Paperwork Chaser Built in 2 Hours, Before the January Rush" (slug `self-assessment-reminder-tool`, service `/automate/`), per the 2026-11-23 Friday note. No `PENDING-PUBLISH.md`; push dry-run first failed only on a stale local `main`. Artifact read with the Artifact tool; HTML kept in the scratchpad only (firm name never committed), served locally with a stubbed `window.claude` (fake db with 10 invented `@example.com` clients, mcp stub that only records calls), clock fixed to 11 Jan 2027 so Urgent wording shows, firm and client names blurred via a text-wrapping MutationObserver plus CSS blur, firm name swapped for an invented one before blurring. Sources: HMRC press release (11.48m filed, estimated 1m missed 31 Jan 2026), gov.uk deadlines and penalties, ICO PECR. 12.5 hours is our labelled illustration; no results claimed (not live with clients). Gemini covers n8n 55793/55794 (3:2 art mirrored and shrunk 82% so the right-aligned headline clears the calendar). Video went through four cuts at Prad's request: r1 (per-line Archer, test mode shown) → r2 (single take on `eleven_v3`, accountant hook, test mode dropped, "get in touch" close) → r3 (fresh v3 take n8n 55803 for an echo complaint; cause was likely rubberband `transients=smooth`, switched to `transients=crisp:window=short:pitchq=quality`; burned-in subtitles timed by hand against silencedetect chunks because the faster-whisper model host is blocked; "automatic, or one click to send sooner" framing) → r4 (voice 1.21x overall, 55.4s, -15.5 LUFS). Prad's standing preferences from today: subtitles on videos, single-take v3 voiceover, accountant-style audience hook up front. Note for later: in the artifact the n8n automatic mode hides the Send button, so "automatic plus one click" is two settings; Prad said the wording is fine. Approved in session ("go"); Kaizen reshare approved. WPvibe not available, n8n used: execution 55804, blog https://kaizenaiconsulting.com/self-assessment-reminder-tool/, `ignored` empty, Google Business PROCESSING. LinkedIn personal video `6b0963686ea15f757a4e87d1` (urn:li:ugcPost:7532036321922465792, firstComment with blog and Calendly), Kaizen reshare `6b09637e1b55c1de5b7b4cde` (urn:li:ugcPost:7532036360971436032); X `6b0963806ea15f757a4e885b` (https://twitter.com/i/web/status/2126270688113684859); Instagram reel `6b0963846ea15f757a4e886f` and TikTok `6b0963886ea15f757a4e887f` (AI disclosure on), 4:5 cover on both. No 409s. No Sheet row (case study).
- 2026-11-28 — ninety-seventh run (Saturday, no LinkedIn), queue topic 2: "Bluehost and Cloudways: Build a Website From One Sentence and Skip the £3,000 Agency Bill" (slug `ai-website-builder-skip-agency-bill`, service `/build/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows; push dry-run first failed only on a stale local `main`. Sources: DigitalOcean release (Cloudways AI Website Builder, 16 Nov 2026), Bluehost en-gb AI Builder page via search (Lite £15.08/month, unconfirmed), Whito, Expertsure. Gemini n8n 55807 to 55809, Archer `eleven_v3` single take n8n 55810, HyperFrames `hyperframes/ai-website-builder/` 44s with subtitles, -14 LUFS; no Higgsfield credits. Assets pushed to main and validated. **Prad rejected the topic and asked to skip today and discard the draft: nothing published, no post for 28 Nov.** Queue topic 2 marked rejected; draft files left in the repo, unused.
- 2026-11-29 — ninety-eighth run (Sunday, no LinkedIn), queue topic 3: "ChatGPT or Claude: Cut a 1-Hour Quote to 5 Minutes With One Prompt" (slug `one-prompt-quote-5-minutes`, service `/quote-calculators/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows; push dry-run first failed only on a stale local `main`. Sources: HBR "The Short Life of Online Sales Leads" (2011, 1.25m leads, within an hour nearly 7x as likely to qualify, 42h average response); HeyBRB UK Admin Drain Report 2026 via Electrical Times (167 owners, 8 h/week admin, 77% of trades do it in the evenings; small vendor survey, flagged to Prad); UK App Store prices via search (ChatGPT Plus £19.99, Claude Pro £20). 1 hour to 5 minutes, 5 quotes a week, ~20 h a month and ~£800 at £40/h are our labelled illustration. Simple prompt on the video and captions, detailed client-grade prompt in the blog. Hook type: tool + time payoff (how-to). Gemini n8n 55820 to 55822 plus 55823 (first 4:5 had a face drawn on a hand, regenerated once; 3:2 art shrunk 80% bottom-left so the right-aligned headline clears the stopwatch; 9:16 came back banded, unused). Archer `eleven_v3` single take n8n 55824, rubberband 1.2x; HyperFrames `hyperframes/one-prompt-quote/` 40.4s with subtitles, -13.8 LUFS, 5.2 MB; no Higgsfield credits. Approved in session ("Proceed"), with feedback that the voice sounds robotic: new section "Voiceover sounds robotic" added near the top. WPvibe not used, n8n publisher execution 55825: blog https://kaizenaiconsulting.com/one-prompt-quote-5-minutes/ (URL from the GBP call to action), Google Business post PROCESSING. X `6b0be264469a7f036933689f` (https://twitter.com/i/web/status/2126956687143620789); Instagram reel `6b0be268c73daf30fff2f0b4` (https://www.instagram.com/reel/DgUZzLUhqkx/); TikTok `6b0be26bc73daf30fff2f0bc` (empty platformPostUrl, normal; AI-content disclosure on); 4:5 cover on IG and TikTok; all confirmed published with posts_get_post by 08:31 UTC. No 409s. No Sheet row (topic from the runbook queue).
- 2026-11-30 — ninety-ninth run (Monday, how-to day, LinkedIn day), dynamic how-to, topic changed by Prad: "Wispr Flow: Say Your Emails Instead of Typing Them and Win Back 2 Hours a Week" (slug `wispr-flow-talk-dont-type`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows; push dry-run first failed only on a stale local `main`. First draft was ChatGPT Live Dictation (18 Nov rollout to all plans; `drafts/2026-11-30-chatgpt-live-dictation-admin*`, built and pushed, not published); Prad asked for Wispr Flow instead because it is the app Kaizen uses ("we use it" is the only first-person claim made), then supplied the Wispr Flow logo (saved as `brand/logos/wisprflow-mark.png`, set inline on both covers, the carousel cover and two slide icons; assets re-rendered as `-r2`). Sources: Stanford News 2016 (speech ~3x faster than phone typing), Wispr blog 4x claim (40 vs 150+ wpm) with a 90 wpm reviewer's ~2x, American Express / Small Business Saturday UK via Startups Magazine (1,000 owners, 11 h/week admin), Wispr docs via search (Fn / Ctrl+Win, iPhone Flow keyboard, Dictionary, Snippets, Privacy Mode off by default), third-party pricing pages (free 2,000 words/week desktop, Pro $15 or $12/month annual); wisprflow.ai is unreachable from the session (ENOTFOUND), so Prad was asked to confirm the auto-cleanup, hotkey and pricing from his own use (no answer before approval). 2 h/week, ~100 h/year is our labelled illustration. Hook type: we-claim + tool + time payoff (how-to). Gemini n8n 55837/55838 plus 55839 (first 4:5 showed a hand on the steering wheel while on the phone, regenerated once as parked van); 3:2 art mirrored and shrunk 80% bottom-left with the floor band extended. Carousel PDF 10 pages, carousel video 64.8s silent; no Higgsfield credits, no voiceover (the Archer A/B still waits for the next voiced video). Approved in session ("proceed"); no Kaizen reshare (default). WPvibe not available, n8n publisher execution 55845: blog https://kaizenaiconsulting.com/wispr-flow-talk-dont-type/ (URL from the GBP call to action), Google Business PROCESSING. LinkedIn personal carousel `6b0d4b459022a31efdceafab` (urn:li:ugcPost:7533110072030380032, documentTitle and firstComment set); X `6b0d4b7cf343bdf47e977984` (https://twitter.com/i/web/status/2127344410299949547); Instagram reel `6b0d4b7ff343bdf47e97798d` (https://www.instagram.com/reel/DgXKHGuB_V_/); TikTok `6b0d4b81f55eade38a0d1051` (https://www.tiktok.com/@kaizenaiconsulting/video/7713904888064920854, AI-content disclosure on); 4:5 cover on IG and TikTok; all four confirmed published with posts_get_post by 10:13 UTC. No 409s. No Sheet row (dynamic topic).
- 2026-12-01 — hundredth run (Tuesday, no LinkedIn), dynamic topic: "Claude Now Turns One Prompt Into Your Own Desktop App. Build a Morning Briefing and Win Back an Hour a Week" (slug `claude-install-as-app`, service `/build/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows; push dry-run first failed only on a stale local `main`. Sources: Anthropic "Turn artifacts into Mac and Windows apps" (claude.com, 24 Nov 2026, read in full via n8n fetch 55850: Install as app, beta on all plans incl. Free, Mac/Windows desktop only, connectors, notifications, three permission levels, not reviewed by Anthropic); The Next Web coverage; UK Admin Drain Report 2026 via Electrical Times (8 h/week admin). 15 to 3 min a day, ~1 h/week, ~48 h/year is our labelled illustration; we-claim line reuses the confirmed 27 Nov fact (tax paperwork chaser, about 2 hours, firm unnamed). UK Gmail/Calendar connector availability on each plan was unverifiable (sources conflict), so the blog says "check what your plan includes"; flagged to Prad. Hook type: tool + time payoff (how-to). Gemini n8n 55851 to 55853 (all first time; 9:16 unused). Voice A/B per the 29 Nov rule: Archer and Archer Conversational, `eleven_v3`, same script (n8n 55854/55855); no time-stretch, long pauses tightened to 0.2-0.5s, loudnorm; video rendered with Conversational, plain Archer sent as `audio/2026-12-01-claude-install-as-app-vo-archer-alt.mp3`; Prad approved ("Post") without naming a voice, so no default change recorded. HyperFrames `hyperframes/claude-install-as-app/` 43.4s with subtitles, -12.7 LUFS, 4.2 MB; no Higgsfield credits. WPvibe not available, n8n publisher execution 55861: blog https://kaizenaiconsulting.com/claude-install-as-app/ (URL from the GBP call to action), Google Business post PROCESSING. X `6b0e9e539f3f1c4801fa5105` published (https://twitter.com/i/web/status/2127708238720225697); Instagram reel `6b0e9e579f3f1c4801fa511e` (https://www.instagram.com/reel/DgZvkPvR2Qe/); TikTok `6b0e9e5b45c5137a9ede39d2` (empty platformPostUrl, normal; AI-content disclosure on); 4:5 cover on both; all three confirmed published with posts_list by 10:17 UTC. No 409s. No Sheet row (dynamic topic).
- 2026-12-01 (follow-up) — Prad confirmed the video voice (Archer Conversational) is fine, so it is now the default (recorded under "Voiceover sounds robotic"). He also confirmed the Gmail and Google Calendar connectors are available on his Claude plan in the UK; future posts can say so plainly instead of "check what your plan includes". The live blog was left as published (the n8n publisher has no update path).
- 2026-12-02 — hundred-and-first run (Wednesday, how-to day, LinkedIn day), dynamic how-to: "Canva in Claude and ChatGPT: Make Your Small Business Saturday Video From One Message, Not a £500 Shoot" (slug `canva-video-small-business-saturday`, service `/grow/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Sources: Canva newsroom 23 Nov 2026 (campaign-ready video via the Canva AI connector in Claude and ChatGPT; canva.com blocks both WebFetch and the n8n fetch, so via search summaries), Small Business Trends coverage read in full via n8n fetch 55867 (brief in chat, Seedance 2.5 plus templates, approve the production plan first, opens in Canva's editor), Canva help/dev docs via search (Claude: Manage connectors > Canva, paid Claude plan; ChatGPT: Settings > Apps and connectors; video "in select markets", uses paid Canva AI allowance), Whito UK video costs (social clip 15-60s £500 to £1,500), Small Business Saturday UK 5 Dec 2026. £6,000/year (12 x £500) is our labelled illustration. UK availability of Canva video NOT confirmed; post says so plainly; asked Prad to check his account (no answer before approval). Hook type: tool + money payoff (how-to). Gemini n8n 55868/55869 (both first time, no 9:16 on a carousel day); 3:2 art shrunk 72% bottom-left as `-3x2-art2.jpg` so the right-aligned headline clears the laptop. Carousel PDF 10 pages, carousel video 64.8s silent; no Higgsfield credits, no voiceover. Approved in session ("proceed"); no Kaizen reshare (default). WPvibe not available, n8n publisher execution 55870: blog https://kaizenaiconsulting.com/canva-video-small-business-saturday/ (`ignored` empty), Google Business PROCESSING. LinkedIn personal carousel `6b0fda79402025738ecd9c44` (urn:li:ugcPost:7533813541632507904, documentTitle and firstComment set); X `6b0fdaa8ff69435e1a03a395` (https://twitter.com/i/web/status/2128047894682837051); Instagram reel `6b0fdaaf80e97422184a2cc2` (https://www.instagram.com/reel/DgcKBugR-d1/); TikTok `6b0fdab75b7851a91a532351` (https://www.tiktok.com/@kaizenaiconsulting/video/7714625272296869143, AI-content disclosure on); 4:5 cover on X, IG and TikTok; all four confirmed published with posts_get_post by 08:48 UTC. Idempotency keys used on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-03 — hundred-and-second run (Thursday, Reactive day, no LinkedIn): published the pre-built "Build Your Own AI Assistant: The 7 Layers Between a Chatbot and One You Can Trust" (slug `ai-assistant-7-layers`, service `/build/`), built in the 12-02 evening session; not rebuilt, no Gemini or Higgsfield credits. No `PENDING-PUBLISH.md`; push dry-run first failed only on a stale local `main`. `posts_list` showed nothing for this topic; all three asset URLs re-validated (sizes match local); captions passed `validate_post`. Approved live in session ("proceed"). n8n publisher execution 55885: blog https://kaizenaiconsulting.com/ai-assistant-7-layers/ (`ignored` empty), Google Business PROCESSING (localPosts/2872563915138652027). X `6b1118d9de77a37fadbd91cd` (https://twitter.com/i/web/status/2128389550749765890, 4:5 cover); Instagram reel `6b1118ddc2c198f9e2439a90` (https://www.instagram.com/reel/DgelYwkBEzT/, 4:5 reel cover); TikTok `6b1118e068e5f1a8c33612b2` (https://www.tiktok.com/@kaizenaiconsulting/video/7714975091632770326, 4:5 cover, AI-content disclosure on); all confirmed published with posts_get_post by 07:25 UTC. Idempotency keys on every create; no 409s. Cover alt text sent to Sanity says "laptop", the art shows a desktop monitor and a robot on the stack; fix in Sanity if wanted. No Sheet row (pre-set topic).
- 2026-12-04 — hundred-and-third run (Friday, case study, LinkedIn day). Case study #5 (Kati) held: inputs had no consent to name her or show her face and set, so I asked Prad and stopped before spending credits. Prad switched it to our own build: "Claude Case Study: We Built a Social Media Studio That Makes Cartoon Ads for Under £5" (slug `claude-social-media-studio`, service `/grow/`). The studio is a Claude Project with instructions, skills (our `social-video-studio` playbook plus external skills such as HyperFrames, added at Prad's request) and the Higgsfield and ElevenLabs connectors. The electrician is a made-up character (confirmed by Prad), from the 25 Nov Higgsfield set (sheet 63841523, clip 4b746f21, phone still 2ffed26d). Full cartoon linked from the blog, LinkedIn first comment, Instagram and X: https://www.instagram.com/reel/DgKlc-1zRIq/. Cost claim: $2.50 to $6 per narrated story explainer, from the skill's own build records, stated as under £5. No Gemini or Higgsfield credits spent: covers are a cutout from the character sheet; video is HyperFrames `hyperframes/claude-social-media-studio/`, 60.9s `-r2` (r1 at 55.5s was superseded when Prad asked for the HyperFrames mention), Archer Conversational `eleven_v3`, one take per line (n8n 55904 to 55911), -13.5 LUFS, van clip overlaid on the hook with ffmpeg. Gotchas: the n8n media fetch drops the MCP connection on clips over about 4 MB (only 1 of 5 clips came through, the rest of the video uses stills); HuggingFace is blocked, so no Whisper timings; voicing one line per beat gave exact timings instead. Hook type: we-claim plus cost payoff. Approved live in session. n8n publisher 55912: blog https://kaizenaiconsulting.com/claude-social-media-studio/, Google Business PROCESSING (localPosts/6568752104241137796); `ignored` not read (node name unknown in this session). X `6b12705efb55e5ae87e870a9` https://twitter.com/i/web/status/2128758401173705167; LinkedIn personal `6b12707e2f7c8ef0f3caa661` https://www.linkedin.com/feed/update/urn:li:ugcPost:7534524276922576896/ with first comment; Kaizen page reshare `6b1270932c9af432ecda55f3` https://www.linkedin.com/feed/update/urn:li:ugcPost:7534524310661582848/; TikTok `6b1270650a2bff4728c22c99` published (empty platformPostUrl, AI disclosure on, 4:5 cover); Instagram reel `6b1270621c6ba272f90d4c57` https://www.instagram.com/reel/DghNH7FP87V/ (4:5 cover). All six confirmed published by 07:50 UTC; idempotency keys on every create, no 409s. No Sheet row (topic set by Prad).
- 2026-12-05 — hundred-and-fourth run (Saturday, no LinkedIn), dynamic topic: "Claude Design: Make Your Next Flyer in Minutes and Skip the £100 Designer Bill" (slug `claude-design-flyer`, service `/grow/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows; push dry-run first failed only on a stale local `main`. Considered and dropped Gemini in Android Auto (Gmail/Calendar voice actions, 1 Dec Android drop) because UK and Workspace-account support was unclear. Sources: claude.com changelog 8 Oct 2026 (Docs, Slides and Design out of beta on every plan incl. Free) and 1 Dec 2026 (Design moved into Claude as an artifact type, standalone site closes 14 Dec), both read in full via n8n fetch 55923/55924; Anthropic help "Get started with Claude Design" and "Move from standalone Claude Design to Claude" via search (exports PDF, PPTX, Google Slides, HTML, zip, send to Canva); designcloud.app UK 2026 guide (flyer £100 to £500), PeoplePerHour £99 listing. Anthropic's original launch post said paid plans only; the newer changelogs were followed and the conflict flagged to Prad. 4 flyers x £100 = ~£400/year is our labelled illustration. Hook type: tool + money payoff (how-to). Gemini n8n 55925 to 55927 (all first time; 3:2 art mirrored and shrunk 76% bottom-left as `-3x2-art2.jpg` so the right-aligned headline clears the wreath; 9:16 used as the hook art). Archer Conversational `eleven_v3`, one take per line (n8n 55928 to 55934), pauses capped at 0.3s with a small ffmpeg script (no time-stretch), loudnorm; HyperFrames `hyperframes/claude-design-flyer/` (copied from `claude-install-as-app`), 44.8s with subtitles, -13.2 LUFS, 4.9 MB; no Higgsfield credits. Approved in session ("proceed"). WPvibe not available, n8n publisher 55940: blog https://kaizenaiconsulting.com/claude-design-flyer/ (URL from the GBP call to action), Google Business PROCESSING (localPosts/8007777904503457481). X `6b13e6302875506ff52526c6` https://twitter.com/i/web/status/2129159791893254275 (4:5 image); Instagram reel `6b13e634e253f6aeabac9f70` https://www.instagram.com/reel/DgkDp04M0Uj/ (4:5 reel cover); TikTok `6b13e6379a5eecb1b7367d45` (4:5 cover, AI-content disclosure on, empty platformPostUrl, normal). All three confirmed published with posts_get_post by 10:25 UTC. Idempotency keys on IG and TikTok creates; no 409s. No Sheet row (dynamic topic).
- 2026-12-06 — hundred-and-fifth run (Sunday, no LinkedIn), dynamic topic: "ChatGPT Dots Is Now in the UK: Set One to Find the Money Leaking From Your Subscriptions" (slug `chatgpt-dots-subscription-watch`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Topic 5 (picture book) still waiting on Prad's outputs. Sources: OpenAI "Bringing dots to more people in ChatGPT" (2 Dec 2026, read in full via n8n fetch 55943: dots on Plus worldwide plus UK/EEA/Switzerland, recurring-bills example, connects Google/Microsoft/iCloud email and calendar plus Drive, Wallet US only); IT Brief UK on Marketing Signals' model (micro business ~£1,164/yr, small business ~£6,333/yr on unused software, modelled, flagged as such); MoneySavingExpert June 2026 price-rise research. UK reports conflict on whether every Plus account has dots yet (gradual rollout); post says so. Two £15 tools + a £3 phone rise = £396/yr is our labelled illustration. Hook type: tool + money payoff (how-to). Gemini n8n 55944 to 55947: first 3:2 had AI lettering on a card ("Subscription"), regenerated once with "every card blank" wording; 3:2 art mirrored and shrunk 74% bottom-left as `-3x2-art2.jpg`; 9:16 had visible bands and went unused (4:5 art used as the video hook art). Archer Conversational `eleven_v3`, one take per line (n8n 55948 to 55956), pauses capped at 0.3s via silenceremove `stop_silence=0.3` (no time-stretch), loudnorm; HyperFrames `hyperframes/chatgpt-dots-subscription-watch/` (copied from `claude-design-flyer`, steps scene dropped), 50.7s with subtitles, -12.9 LUFS, 6.3 MB; no Higgsfield credits. Approved in session ("proceed"). WPvibe not available, n8n publisher 55957: blog https://kaizenaiconsulting.com/chatgpt-dots-subscription-watch/ (`ignored` empty), Google Business PROCESSING (localPosts/3025453620406441711). X `6b151a916ddf741e82fc0ff5` https://twitter.com/i/web/status/2129490908819140927 (4:5 image); Instagram reel `6b151a9b176d04d9f3bd937a` https://www.instagram.com/reel/DgmaPeFBvu7/ (4:5 reel cover); TikTok `6b151aa2176d04d9f3bd938d` (4:5 cover, AI-content disclosure on, empty platformPostUrl, normal). All three confirmed published with posts_get_post by 08:21 UTC. Idempotency keys on IG and TikTok creates; no 409s. No Sheet row (dynamic topic).
- 2026-12-07 — hundred-and-sixth run (Monday, how-to day, LinkedIn day), dynamic how-to: "Google Translate Live Translate: Talk to Any Customer in 70+ Languages and Skip the £50-an-Hour Interpreter" (slug `google-translate-live-interpreter`, service `/advise/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run passed first time. Considered and dropped ChatGPT Business Hub (already covered 2026-11-11). Sources: Google blog "Introducing Gemini 4 Live and Gemini 4 Live Translate" (2 Dec 2026: Translate app worldwide on Android and iOS, any headphones, 70+ languages, "nearly half the time"), TechCrunch 26 Mar 2026 (Live Translate on iOS and in the UK), Google Gemini 3.5 Live Translate post (Android earpiece listening mode), translations.co.uk (face-to-face £50/hour, 1 to 2 hour minimum), LanguageLine G-Cloud 15 pricing (telephone £0.50/min); all via search summaries. Conversation-mode button names not checked in the app; flagged to Prad. £600/year (12 x £50) is our labelled illustration. Hook type: tool + money payoff (how-to). Gemini n8n 55967/55968 (both clean first time, no lettering; no 9:16 on a carousel day). Carousel PDF 10 pages, carousel video 64.8s silent, 4.4 MB; no Higgsfield credits, no voiceover. jsDelivr 403 on the new MP4 right after push, validated about 35 minutes later at the full byte count. Approved in session ("proceed"); no Kaizen reshare (default). WPvibe not available, n8n publisher 55970: blog https://kaizenaiconsulting.com/google-translate-live-interpreter/ (URL from the GBP call to action), Google Business PROCESSING (localPosts/139757364810543801). LinkedIn personal carousel `6b16651bf63f540e3a0f19f0` (https://www.linkedin.com/feed/update/urn:li:ugcPost:7535611650339557376/, documentTitle and firstComment set); X `6b166542024c61af3f627462` (https://twitter.com/i/web/status/2129845986591666278, 4:5 image); Instagram reel `6b166545f63f540e3a0f1acc` (https://www.instagram.com/reel/Dgo7sywh320/, 4:5 reel cover); TikTok `6b166547581a3a03e7397378` (4:5 cover, AI-content disclosure on, empty platformPostUrl, normal); all four confirmed published by 07:51 UTC. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-08 — hundred-and-seventh run (Tuesday, no LinkedIn), dynamic topic: "ChatGPT Custom GPTs Switch Off on Thursday: Move Yours to a Plugin and Keep the Hours It Saves" (slug `chatgpt-gpts-to-plugins`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run passed first time. Considered and dropped Gemini Tasks free tier (UK excluded) and Shopify agentic checkout in ChatGPT (US buyers only). Sources: OpenAI Help "Custom GPT retirement and migration FAQ" (read in full via n8n fetch 55978: retire 11 Dec 2026, 28 Feb 2027 for deferred Enterprise/FedRAMP; My GPTs > Migrate to plugin; instructions to skill, knowledge files to reference files, apps carried; custom actions, model, drafts and sharing do not transfer; old chats kept), OpenAI Help "Plugins in ChatGPT" and Mixed coverage via search summaries. Migration button not checked on Prad's own account; flagged. 20 min x 5 x 48 = 80 hours/year is our labelled illustration. Hook type: tool + time payoff (how-to, dated trigger; flagged to Prad as close to a deadline topic, approved). Gemini n8n 55979 to 55981 (all clean first time, no lettering; 9:16 pushed but unused, 4:5 art used as hook art). Archer Conversational `eleven_v3`, one take per line (n8n 55982 to 55990), pauses capped at 0.3s, no time-stretch, loudnorm; HyperFrames `hyperframes/chatgpt-gpts-to-plugins/` (copied from `chatgpt-dots-subscription-watch`, steps scene added), 48.5s with subtitles, -12.8 LUFS, 7.8 MB; jsDelivr validated straight after push; no Higgsfield credits. Approved in session ("post"). WPvibe not checked, n8n publisher 55991: blog https://kaizenaiconsulting.com/chatgpt-gpts-to-plugins/ (URL from the GBP call to action), Google Business PROCESSING (localPosts/3133503457850119539). X `6b17b73837a877217b42ccd8` https://twitter.com/i/web/status/2130208866927271987 (4:5 image); Instagram reel `6b17b73c37a877217b42cce6` https://www.instagram.com/reel/DgrguEOuW0U/ (4:5 reel cover); TikTok `6b17b7407035f42d36e1f127` https://www.tiktok.com/@kaizenaiconsulting/video/7716838107236142358 (4:5 cover, AI-content disclosure on); all three confirmed published by 07:54 UTC. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-09 — hundred-and-eighth run (Wednesday, how-to day, LinkedIn day), dynamic how-to: "n8n: Describe a Job to Claude or ChatGPT Once and Win Back 120 Hours a Year" (slug `n8n-claude-builds-workflows`, service `/automate/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run passed first time. First draft was Zapier agent-built Zaps (1 Dec public beta; `*-zapier-agent-built-zaps*` files left in the repo, unused); **Prad: "We don't use Zapier anymore. Let's just switch to N8N instead of Zapier." Do not feature Zapier in future posts; prefer n8n for automation topics.** Sources: n8n blog "n8n's MCP server can now build workflows!" (read in full via n8n fetch 56003: build, validate, test, self-fix; every edition incl. free self-hosted Community Edition; public preview), n8n docs "Connect to n8n MCP server" (fetch 56004: Instance settings > Instance-level MCP > Enable MCP access, owner/admin, one-click setup for Claude.ai and ChatGPT), n8n pricing via search (Cloud Starter from about EUR 20/month annual, 2,500 executions), American Express / Small Business Saturday UK July 2026 via Startups Magazine (~11 h/week admin). 120 hours/year (2 x 15 min x 5 x 48) is our labelled illustration. We-claim: our content pipeline runs on n8n (stack confirmed 2026-10-21). Hook type: tool + time payoff (how-to) with we-claim. Gemini n8n 56001/56002 (both clean first time; reused for the n8n covers, no 9:16 on a carousel day). Carousel PDF 10 pages, carousel video 64.8s silent, 4.0 MB; no Higgsfield credits. Approved in session ("proceed"); no Kaizen reshare (default). WPvibe not checked, n8n publisher 56005: blog https://kaizenaiconsulting.com/n8n-claude-builds-workflows/ (URL from the GBP call to action), Google Business PROCESSING (localPosts/621990362627078442). LinkedIn personal carousel `6b190a00f23ebedcab176573` (https://www.linkedin.com/feed/update/urn:li:ugcPost:7536338520617971712/, documentTitle and firstComment set); X `6b190a35f23ebedcab176618` (https://twitter.com/i/web/status/2130572854865362956, 4:5 image); Instagram reel `6b190a386a3f00e3ef02b5a9` (https://www.instagram.com/reel/DguGPWDBFyT/, 4:5 reel cover); TikTok `6b190a3cf23ebedcab176630` (4:5 cover, AI-content disclosure on, empty platformPostUrl, normal); all four confirmed published with posts_get_post by 07:59 UTC. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-10 — hundred-and-ninth run (Thursday, Reactive day, no LinkedIn), dynamic topic: "Gemini's Nano Banana 3: Edit One Thing in Your Product Photo and Skip the £400 Reshoot" (slug `gemini-nano-banana-3-product-photos`, service `/grow/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run first failed only on a stale local `main`. Considered Claude Meetings (Team/Enterprise only), Gemini "minis" for Workspace (phased, Business customers first) and Emergent's agents. Sources: Google blog "Introducing Nano Banana 3 and a fresh new image experience in Gemini" (8 Dec 2026, read in full via n8n fetch 56015: object-level edits from a tap, doodle or text; custom styles from reference images, colours and fonts called with @mybrand and shareable; transparent backgrounds; 4 images per prompt, 10 on Pro/Ultra; all users 18+, limits vary by plan; SynthID + C2PA), Android Authority (global launch), Whito "Photography costs UK" Aug 2026 (half-day styled £350 to £425) and ASA "AI and deepfakes" via search summaries. 2 x £400 = ~£800/year is our labelled illustration; we-claim: our covers start in Gemini's image model. In-app button names and free-tier limits not verified; flagged. "@mybrand" removed from the Instagram caption (it would tag a real account). Hook type: tool + money payoff (how-to). Gemini n8n 56017 to 56019 (all clean first time, no lettering; 56016 was a wasted test call with prompt "x"); 3:2 art shrunk 74% bottom-left as `-3x2-art2.jpg` so the headline clears the tablet; 4:5 art used as hook art, 9:16 pushed but unused. Archer Conversational `eleven_v3`, one take per line (n8n 56020 to 56028), pauses capped at 0.3s, no time-stretch, loudnorm; HyperFrames `hyperframes/gemini-nano-banana-3-product-photos/` (copied from `chatgpt-gpts-to-plugins`), 53.0s with subtitles, -13.2 LUFS, 7.0 MB; jsDelivr validated straight after push; no Higgsfield credits. Approved in session ("proceed"). WPvibe not available, n8n publisher 56029: blog https://kaizenaiconsulting.com/gemini-nano-banana-3-product-photos/ (URL from the GBP call to action; `ignored` not read), Google Business PROCESSING (localPosts/1288888996649511086). X `6b1a51b4bc7661c2778198cb` https://twitter.com/i/web/status/2130924500824756282 (4:5 image); Instagram reel `6b1a51b8a720cd49bb5ab23a` https://www.instagram.com/reel/DgwmREqKJyv/ (4:5 reel cover); TikTok `6b1a51bd71274652a9e9805e` (4:5 cover, AI-content disclosure on); all three confirmed published with posts_list/posts_get_post by 07:19 UTC. Idempotency keys on every create; no 409s. No Sheet row (dynamic topic).
- 2026-12-11 — hundred-and-tenth run (Friday, case study #6, LinkedIn day): "Claude Case Study: An Electrician's New Website and Instant Quote Calculator, Built in One Day" (slug `claude-electrician-website-instant-quote`, service `/quote-calculators/`). No `PENDING-PUBLISH.md`; push dry-run first failed only on a stale local `main`. Kati (#5) still held (inputs unchanged since 2026-10-15, "not live yet"), so A Walsh Electrical (#6) from the `walsh` inputs doc: client anonymised (name, logo, phones, NAPIT member no. and town blurred; site never linked or named), Claude + Supabase + Vercel, 1 day, results unquantified ("more calls, quote requests, Google ranking, reviews"). Screenshots via thum.io through n8n media fetch 56038/56039 (GIF, last frame is the real render). Sources: Whito website costs (£3,000 to £6,000), Checkatrade renoflation (a third get written quotes over £500; 36% relied on online research), Checkatrade fuse box guide (~£485), Supabase/Vercel pricing, Claude Pro ~£18 (secondary). Prad added mid-session: the one-day build is possible because our Claude is set up with skills, connectors and lessons from earlier builds (added to blog, carousel slide 8, LinkedIn). Prad also asked for a LinkedIn carousel: `doc/...-r2.pdf` (9 slides, `shot` slides for the screenshots; r1 superseded). Gemini n8n 56040/56041 (clean first time; 3:2 art shrunk 74% bottom-left as `-3x2-art2.jpg`). HyperFrames `hyperframes/claude-electrician-website/`, Archer Conversational `eleven_v3`, one take per line (n8n 56042 to 56051), 0.3s gaps, no stretch, 50.4s, -13.0 LUFS, 10.5 MB. Hook type: we-claim + time/money payoff. Approved in session ("proceed"). WPvibe not available, n8n publisher 56058: blog https://kaizenaiconsulting.com/claude-electrician-website-instant-quote/, Google Business PROCESSING (localPosts/5907566332081202055). LinkedIn personal document `6b1bc2dcd65b315597c053f2` https://www.linkedin.com/feed/update/urn:li:ugcPost:7537086704130686976/ (documentTitle + firstComment set); Kaizen reshare `6b1bc324cc81463ca22a5afc` https://www.linkedin.com/feed/update/urn:li:ugcPost:7537086867712737280/; X `6b1bc302cc81463ca22a5a5f` https://twitter.com/i/web/status/2131321040718446691; Instagram reel `6b1bc305cc81463ca22a5a67` and TikTok `6b1bc308cc81463ca22a5a74` (4:5 covers, AI disclosure on TikTok): both confirmed published by 09:33 UTC, Instagram https://www.instagram.com/reel/DgzagcHq4mz/, TikTok published (empty platformPostUrl). Idempotency keys on every create; no 409s. No Sheet row (case study).

- 2026-12-12 — hundred-and-eleventh run (Saturday, no LinkedIn), dynamic topic: "Canva Cora: Build Your Whole January Sale Campaign From One Request and Skip a £250 Freelance Day" (slug `canva-cora-january-sale-campaign`, service `/grow/`). No `PENDING-PUBLISH.md`, no Pending Sheet rows (sample); push dry-run passed first time. Considered Claude Duet (left preview 10 Dec but UK/EEA billing excluded) and Gemini agent/minis in Workspace (phased). Sources: Canva newsroom "Meet Cora" (8 Dec; Cloudflare blocked the n8n fetch 56060, so facts via launch coverage and FAQ summaries: Free and Pro, Standard/Premium/Ultra with Ultra paid only, no separate charge, home page or C button, in-app waitlist, Brand Kit from website/PDF), The Next Web (paused earlier relaunch), ContentGrip hands-on, Prospects quoting 3Search (freelance social media manager £200 to £300 a day). 4 sales x 1 day = £800 to £1,200 a year is our labelled illustration. Flagged to Prad: third design-tool post in 10 days (12-02 Canva video, 12-05 Claude Design). Hook type: tool + money payoff (how-to). Gemini n8n 56061 to 56063 (clean, no lettering; 3:2 art mirrored and shrunk 72% bottom-left as `-3x2-art2.jpg`; 4:5 top band flattened to paper colour; 9:16 pushed but unused). Archer Conversational `eleven_v3`, one take per line (n8n 56064 to 56073), pauses capped at 0.3s, no stretch, loudnorm; HyperFrames `hyperframes/canva-cora-january-sale-campaign/` (copied from `gemini-nano-banana-3-product-photos`), 60.7s, -13.0 LUFS, 8.2 MB; no Higgsfield credits. Version-less jsDelivr video URL returned 403 for about 10 minutes after the push (the `@commit` form served fine) and validated at publish time. Approved in session ("proceed"). WPvibe not available, n8n publisher 56074: blog https://kaizenaiconsulting.com/canva-cora-january-sale-campaign/ (URL from the GBP call to action; `ignored` not read), Google Business PROCESSING (localPosts/8463064121512774780). X `6b1d083c143ea753a379fce1` https://twitter.com/i/web/status/2131670248218665339 (4:5 image); Instagram reel `6b1d0845be74532c2333d4a9` https://www.instagram.com/reel/Dg15SnsSZIw/ (4:5 reel cover); TikTok `6b1d0849143ea753a379fd1e` (4:5 cover, AI disclosure on); all three confirmed published by 08:41 UTC. Idempotency keys on the Instagram and TikTok creates; no 409s. No Sheet row (dynamic topic).

- 2026-12-31: build day for Wednesday 6 January, "Claude: Find Out Which of Your Jobs Actually Make Money" (slug `claude-which-jobs-make-money`, service `/quote-calculators/`, keyword RATE). Drafts only, nothing published or scheduled. No `PENDING-PUBLISH.md`. Push check first failed on a stale local `main`, passed with `HEAD:main`. No record of a 30 December run in the repository. Monday's tax package was still not scheduled in Zernio, so Prad was asked about both. Prompt asked again in a fresh chat on the same made-up records: same hourly rates, and a stronger ending (charge £145, a third of hedge customers can say no, same money, about 90 hours back), checked by us and used in the film. Sources (Checkatrade, trade2base, Claude help, Nottinghamshire council) read as search summaries only, because the session's network blocks those sites. Gemini n8n 56531 (3:2 art, clean first time). Voice n8n 56530, Archer Conversational `eleven_v3`, one take, 1.04x. Film 48.0s, 1,440 frames, -13.8 LUFS, speech checked with faster-whisper over the music. About 7 Higgsfield credits (2,075.70 to 2,068.72). Sound effects from the Higgsfield library, packed into one file in the sandbox and brought back through n8n.
- 2026-12-31 (same session, publish stage): Prad approved both packages ("Yes, both posts are approved"). Tax, n8n 56534: https://kaizenaiconsulting.com/claude-tax-return-what-have-i-missed/, Google Business PROCESSING (localPosts/8878393815640924762). Jobs, n8n 56535: https://kaizenaiconsulting.com/claude-which-jobs-make-money/, Google Business PROCESSING (localPosts/4556292148108696843). `ignored` empty on both. The jobs results table became a bulleted list, because no earlier article has used a table and the website's handling of one is untested. SCHEDULED, not yet verified, 08:30 UTC: 4 January LinkedIn personal `6b36058d69e5f1e479f61278`, X `6b36058fbefd39fc523f0312`, Instagram `6b360593e23cc23c28f8ea56`, TikTok `6b360596e23cc23c28f8ea6d`; 6 January LinkedIn personal `6b36059b69e5f1e479f612ac`, X `6b36059de23cc23c28f8ea9a`, Instagram `6b3605a2e23cc23c28f8eaad`, TikTok `6b3605a5befd39fc523f0327`. Check each with posts_get_post on the first run after its time. Keyword automations, each bound to its post: TAX Instagram `6b3605b1cffde3708f9a56fe`, TikTok `6b3605b2515d1a9ba2e01c2e`, LinkedIn `6b3605b4b5773a9558b82ca3`; RATE Instagram `6b3605b705ef0221f8b705d8`, TikTok `6b3605b8e31e8944e876eba5`, LinkedIn `6b3605bada27367087c53307`. Instagram and TikTok use `word`; LinkedIn uses `exact`, because our own first comment contains the word "tax" and answers to the question could too. No 409s. No Sheet row.
- 2027-01-02: build day for Friday 8 January, "Claude: Make a Moving Advert Without Filming Anything" (slug `claude-make-moving-advert-without-filming`, service `/build/`, keyword MAKE). Drafts only, nothing published or scheduled. No `PENDING-PUBLISH.md`; push check passed first time. All eight posts for 4 and 6 January still scheduled in Zernio. Insight: ask AI for a web page that moves, not a video, because you can change it. Simple prompt run twice in fresh sessions on Claude Sonnet, about half a minute each, both worked first time; the second is in the film unedited. Not tried on a free claude.ai account, and the detailed prompt has not been run. Sources (Claude help, Apple, Google, Whito) read as search summaries only. Gemini n8n 56551 (3:2 art clean first time, then mirrored and shrunk to 74% so the headline clears it). Voice n8n 56549, Archer Conversational `eleven_v3`, one take, 1.04x. Music from Higgsfield, effects from its library, packed in the sandbox and brought back through n8n 56550. Film 50.5s, 1,515 frames, -14.4 LUFS.
