import './App.css'
import D20Dock from './dice/D20Dock'
import HeroMonster from './HeroMonster'
import { AndroidIcon, AppleIcon, DiscordIcon } from './icons'
import AmbientLab from './lab/AmbientLab'
import LoopClip from './LoopClip'
import { SHOT_WIDTH, shotHeight, shotSrc, shotSrcSet } from './media'
import type { ClipName } from './media'
import StoreBar from './StoreBar'

const LINKS = {
  ios: 'https://apps.apple.com/us/app/habit-beast-monster-trainer/id6760268226',
  android: 'https://play.google.com/store/apps/details?id=com.socialsin.habitbeast',
  discord: 'https://discord.gg/4mQYnGkYw',
}

// The hero's two lines under the title. Every version is in the page and
// index.html picks one of each per visit before first paint; App.css shows
// it, and every roll of the D20 deals a new pair (src/lab/heroLines.ts). Keep each list at index.html's HERO_LINES (6) and every tagline
// readable next to every subhead.
const TAGLINES = [
  'Doctor! Train the monster. Dig your way out.',
  'Doctor! Ze monster vill not train itself.',
  'Train ze beast. Battle ze rivals. Escape ze lab.',
  'Doctor! Your monster is out of shape. Fix it.',
  'Do ze habit. Feed ze monster. Flee ze silo.',
  'Doctor! Ze silo is dark and ze monster is soft.',
]

// What the app is, in plain words, before the lab assistant's voice takes over.
const PITCH = 'A habit tracker where your habits train a monster. Free, no ads.'

const SUBHEADS = [
  'Your habits power the dig. Skip them and ze silo fights back.',
  'Every habit you finish becomes a battle move. Skip one and ze monster sulks.',
  'Skip a few days and ze termites get hungry, dahling.',
  'Over seventy habits, six stats, one very lazy monster.',
  'Finish ze habit, earn ze move, flatten your rivals.',
  'Ze lab is open, dahling. Ze monster is vaiting.',
]

// Hero demo clip — swap the file in public/ and update this one path.
const DEMO_VIDEO = '/DigDemo.mp4'

interface Clip {
  name: ClipName
  alt: string
}

interface Feature {
  label: string
  title: string
  description: string
  /** Short gameplay loops shown with the card (src/LoopClip.tsx). */
  clips?: Clip[]
}

// The Dig leads (players took to it more than PvP); habits stay the engine.
const DIG_FEATURE: Feature = {
  label: 'The Dig',
  title: 'Dig Your Way Out',
  description:
    'Your monster wants out of the lab. Tunnel up a pitch-black silo by the glow of a single light: carve paths, build ladders and supports, dodge falling boulders, and fight off termite packs that chew through everything you build. The Buried Six sleep in the dirt, each one a real ranked battle, and brain slugs hide in the deep. Stuck? Bail out and keep what you dug. Keep your habits and the dig gets easier. Skip a few days and it gets brutal.',
  clips: [
    { name: 'termite-fight', alt: 'A termite pack attacks in the dig: the monster builds a loadout, wins by knockout and clears the swarm' },
    { name: 'escape-levelup', alt: 'The monster climbs the last ladder out of the silo, escapes with its loot and levels up' },
  ],
}

const FEATURES: Feature[] = [
  {
    label: 'You Are the Doctor',
    title: 'Train Your Monster',
    description:
      'Roll the D20 for one of nine lovably out-of-shape creatures, no account needed. Name it, dress it in hand-drawn gear from hats to silo suits to a class tool (a bone saw, perhaps), and drag it into shape through daily habits. Your monster is hopeless without you.',
    clips: [{ name: 'closet', alt: 'The closet: swapping hats and outfits on a monster, slot by slot' }],
  },
  {
    label: '70+ Habits',
    title: 'Six Stats. Real Stakes.',
    description:
      'Train across Exercise, Health, Clean, Community, Creativity, and Mental. 70+ habits with up to five tiers each — every completion earns XP and battle moves, a few in one stat stack into a combo bonus, and harder tiers unlock stronger moves.',
    clips: [{ name: 'habit-combo', alt: 'A habit timer logs a session, then a HABIT COMBO bursts over the home screen' }],
  },
  {
    label: 'Arsenal',
    title: 'Then Challenge Your Rivals',
    description:
      'Build a loadout from hundreds of possible moves and take on real players, lab-bred bots and the bosses under the silo. Ranked battles burn the moves you use, win or lose — go earn them back. Save an at-risk habit in time and your monster walks into its next fight behind a Storm Shield.',
    clips: [{ name: 'boss-fight', alt: 'A buried boss awakens: the monster builds a loadout, fights it turn by turn and wins' }],
  },
  {
    label: 'Ze D20',
    title: 'Roll for Trouble',
    description:
      'Every so often a twenty-sided die peeks into the lab. Roll it for one of over two dozen random encounters: a mimic that grows teeth, a surprise ambush, a brain swap, a wardrobe malfunction. Land a critical success and a bounty goes up on one of your habits, worth a brain slug if your monster finishes it within the hour.',
    clips: [{ name: 'd20', alt: 'Rolling the D20 on the home screen and landing a ZE FORGE IS HOT encounter' }],
  },
  {
    label: 'Hands-Free',
    title: 'Ze Lab Takes Dictation',
    description:
      'Speak your to-dos and the lab assistant writes them down. Hands busy mid-plank? Tell the habit timer START, STOP or LOG and it obeys. Link a song to any habit and its timer cues up your anthem.',
    clips: [{ name: 'voice-timer', alt: 'A rucking timer starts and stops by voice, flashing HEARD: START and HEARD: STOP' }],
  },
  {
    label: 'No Tricks',
    title: 'Habits, Not Purchases',
    description:
      'No ads, ever, and every piece of art is hand-drawn by humans. Free to play through level 9; a membership unlocks level 10 and beyond, the full habit library, and the complete battle arsenal.',
  },
]

// Phone screenshots, served as resized WebP from public/img (src/media.ts):
// 400w fills the desktop columns, 800w the full-width mobile layout.
// width/height reserve the space so nothing jumps.
function Shot({ name, alt, sizes, className }: { name: string; alt: string; sizes: string; className?: string }) {
  return (
    <img
      src={shotSrc(name)}
      srcSet={shotSrcSet(name)}
      sizes={sizes}
      width={SHOT_WIDTH}
      height={shotHeight(name)}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}

const PRIMARY_SIZES = '(max-width: 768px) 100vw, 170px'
const SECONDARY_SIZES = '(max-width: 768px) 100vw, 340px'

// Previewed on the site only — store listings describe just the shipped build.
const COMING_SOON = {
  label: 'Next From Ze Lab · In Development',
  title: 'Organ Trail',
  description:
    'A new minigame loosely inspired by a certain 90s pioneer classic. Trade battle moves for supplies, haul your monster across a strange and shifting landscape, haggle with a very familiar shopkeeper in a brand-new hat, hunt and fish to stay fed, earn brain slugs, and fight whatever crawls out of the fog.',
}

export default function App() {
  return (
    <div className="app">
      <AmbientLab />
      <header className="site-header">
        <span className="company-name">Social Sin LLC</span>
        <nav className="header-nav" aria-label="Download links">
          <a href={LINKS.ios} className="header-link" target="_blank" rel="noopener noreferrer">
            <AppleIcon size={14} />
            <span>App Store</span>
          </a>
          <a href={LINKS.android} className="header-link" target="_blank" rel="noopener noreferrer">
            <AndroidIcon size={14} />
            <span>Google Play</span>
          </a>
          <a href={LINKS.discord} className="header-link header-link--discord" target="_blank" rel="noopener noreferrer">
            <DiscordIcon size={14} />
            <span>Discord</span>
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <p className="hero-eyebrow">Available Now</p>
          <div className="hero-title-row">
            <h1 className="game-title">
              HABIT{' '}
              <br />
              BEAST
            </h1>
            <HeroMonster />
          </div>
          <p className="hero-pitch">{PITCH}</p>
          <p className="tagline">
            {TAGLINES.map((line, i) => (
              <span key={i} className="hero-line" data-line={i}>
                {line}
              </span>
            ))}
          </p>
          <p className="hero-subheadline">
            {SUBHEADS.map((line, i) => (
              <span key={i} className="hero-line" data-line={i}>
                {line}
              </span>
            ))}
          </p>
          {/* Both stores are in the page; App.css shows the visitor's phone's
              as the one big button and the other as a small link
              (<html data-platform>, src/platform.ts). Desktops get both. */}
          <div className="hero-cta">
            <a
              href={LINKS.ios}
              className="btn btn-primary"
              data-store="ios"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AppleIcon />
              Get it free on the App Store
            </a>
            <a
              href={LINKS.android}
              className="btn btn-primary"
              data-store="android"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AndroidIcon />
              Get it free on Google Play
            </a>
          </div>
          <p className="hero-other-store">
            <a href={LINKS.android} data-store="android" target="_blank" rel="noopener noreferrer">
              On Android? Get it on Google Play
            </a>
            <a href={LINKS.ios} data-store="ios" target="_blank" rel="noopener noreferrer">
              On iPhone? Get it on the App Store
            </a>
          </p>
        </div>
      </section>

      <section className="media-section">
        <div className="media-row media-row--primary">
          <div className="media-col">
            <Shot
              name="home-bio"
              alt="A Habit Beast monster in a wizard hat on the home screen of a bio lab, ringed by its six stats with the day's habits below"
              sizes={PRIMARY_SIZES}
              className="media-img"
            />
          </div>
          <div className="media-col">
            <Shot
              name="habit-combo"
              alt="A HABIT COMBO bursting over the home screen: +9 XP for four Exercise habits in one day"
              sizes={PRIMARY_SIZES}
              className="media-img"
            />
            <p className="media-label">Every habit feeds ze beast</p>
          </div>
          <div className="media-col media-col--video">
            <video
              className="media-video"
              src={DEMO_VIDEO}
              poster="/img/dig-demo-poster.jpg"
              width={480}
              height={960}
              aria-label="Gameplay: a habit combo, then the monster digs up the silo, knocks out a termite pack, beats a buried boss and escapes"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="media-col">
            <Shot
              name="boss-loadout"
              alt="DEEPGAZE AVAKENS: building a loadout from the arsenal before a buried boss fight, with its projected impact"
              sizes={PRIMARY_SIZES}
              className="media-img"
            />
            <p className="media-label">Habits become weapons</p>
          </div>
          <div className="media-col">
            <Shot
              name="boss-replay"
              alt="A battle replay against the boss Dreadloam, turn 5 of 6, with shields, burns and a type advantage hit"
              sizes={PRIMARY_SIZES}
              className="media-img"
            />
          </div>
        </div>

        <div className="media-row media-row--secondary">
          <div className="media-col">
            <div className="media-frame">
              <Shot
                name="monster-record"
                alt="A monster's record: combat stats, weight history, and a heatmap of active habits"
                sizes={SECONDARY_SIZES}
              />
            </div>
            <p className="media-label">Every streak, on ze record</p>
          </div>
          <div className="media-col">
            <div className="media-frame">
              <Shot
                name="rivals-leaderboard"
                alt="Leaderboard of rival monsters ranked by level and battle record"
                sizes={SECONDARY_SIZES}
              />
            </div>
            <p className="media-label">Your rivals are already training</p>
          </div>
          <div className="media-col">
            <div className="media-frame">
              <Shot
                name="habit-history"
                alt="Habit history heatmaps with streaks for gym, planks, cooking for others, and more"
                sizes={SECONDARY_SIZES}
              />
            </div>
            <p className="media-label">Your full monster record</p>
          </div>
        </div>
      </section>

      <section className="lab-quote-section">
        <div className="lab-quote-card">
          <span className="lab-card-label">LAB NOTES</span>
          <img
            src="/img/lab-assistant-240.webp"
            width={240}
            height={240}
            alt="The lab assistant in a lab coat, taking notes on a clipboard"
            className="lab-assistant-img"
            loading="lazy"
            decoding="async"
          />
          <blockquote className="lab-quote-text">
            <p>
              "Ze monster is digging again&hellip; it is a disgrace! Every habit you skip, ze silo grows
              meaner, dahling. And your rivals? Zey do not rest. Ve cannot have zis!"
            </p>
          </blockquote>
        </div>
      </section>

      <section className="features-section" aria-labelledby="features-heading">
        <h2 id="features-heading" className="sr-only">What's in ze lab</h2>
        <div className="features-inner">
          <FeatureCard feature={DIG_FEATURE} wide />
          {FEATURES.map((f) => (
            <FeatureCard key={f.label} feature={f} />
          ))}
          <div className="feature-card" style={{ gridColumn: '1 / -1' }}>
            <span className="feature-label">From the Developer</span>
            <h3 className="feature-title">Built for Brains That Hate Boring Trackers</h3>
            <p className="feature-desc">
              I have ADHD, and every habit app I tried turned into a chore list I quietly abandoned. So I
              built the one I'd keep opening: a monster that needs me, a silo to dig out of, rivals who
              notice when I slack, and goofy animations as a reward. If streak counters have never worked
              on you, this might.
            </p>
            <p className="feature-desc">— Michael, Social Sin LLC</p>
          </div>
          <div className="feature-card" style={{ gridColumn: '1 / -1' }}>
            <span className="feature-label">{COMING_SOON.label}</span>
            <h3 className="feature-title">{COMING_SOON.title}</h3>
            <p className="feature-desc">{COMING_SOON.description}</p>
          </div>
        </div>
      </section>

      <section className="download-section">
        <h2 className="section-title">Get the Game</h2>
        <p className="section-sub">
          Join the founding community. Shape the game from the ground up.
        </p>
        <div className="download-cards">
          <div className="dl-card">
            <div className="dl-card-icon">
              <AppleIcon size={32} />
            </div>
            <h3>iOS</h3>
            <a
              href={LINKS.ios}
              className="btn btn-primary full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download on the App Store
            </a>
          </div>
          <div className="dl-card">
            <div className="dl-card-icon">
              <AndroidIcon size={32} />
            </div>
            <h3>Android</h3>
            <a
              href={LINKS.android}
              className="btn btn-primary full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get it on Google Play
            </a>
          </div>
          <div className="dl-card">
            <div className="dl-card-icon">
              <DiscordIcon size={32} />
            </div>
            <h3>Community</h3>
            <a
              href={LINKS.discord}
              className="btn btn-primary full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join our Discord
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Social Sin LLC. All rights reserved.</p>
        <a href="/privacy/" rel="privacy-policy">
          Privacy Policy
        </a>
      </footer>

      <D20Dock links={LINKS} />
      <StoreBar links={LINKS} />
    </div>
  )
}

// A wide card puts its clips beside the text; a grid card stacks a clip on top.
function FeatureCard({ feature, wide }: { feature: Feature; wide?: boolean }) {
  const clips = feature.clips ?? []
  const className = ['feature-card', wide && 'feature-card--wide', clips.length > 0 && 'feature-card--clip']
    .filter(Boolean)
    .join(' ')
  return (
    <div className={className} style={wide ? { gridColumn: '1 / -1' } : undefined}>
      {clips.length > 0 && (
        <div className="feature-clips">
          {clips.map((clip) => (
            <LoopClip key={clip.name} name={clip.name} alt={clip.alt} className="feature-clip" />
          ))}
        </div>
      )}
      <div className="feature-text">
        <span className="feature-label">{feature.label}</span>
        <h3 className="feature-title">{feature.title}</h3>
        <p className="feature-desc">{feature.description}</p>
      </div>
    </div>
  )
}
