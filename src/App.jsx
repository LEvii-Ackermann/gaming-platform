import { platform } from './config/platform.js';
import { games } from './data/games.js';

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GameCard({ game, index }) {
  const CardElement = game.url ? 'a' : 'article';
  return (
    <CardElement
      className={`game-card game-${game.id} group ${game.url ? '' : 'game-card-unavailable'}`}
      {...(game.url ? { href: game.url, target: '_self' } : {})}
      aria-label={game.url ? `Play ${game.name}` : `${game.name} is coming soon`}
      aria-disabled={!game.url}
    >
      <div className="game-art">
        <img src={game.thumbnail} alt="" className="game-art-image" />
        <span className="art-index">0{index + 1}</span>
        <span className="availability"><span aria-hidden="true" />{game.status}</span>
      </div>
      <div className="game-details">
        <div className="game-copy">
          <p className="game-genre">{game.genre}</p>
          <h3>{game.name}</h3>
          <p className="game-description">{game.description}</p>
        </div>
        <span className="play-link">
          <span>{game.url ? 'Play game' : 'Coming soon'}</span>
          <span className="play-arrow"><ArrowIcon /></span>
        </span>
      </div>
    </CardElement>
  );
}

export default function App() {
  const availableCount = games.filter((game) => Boolean(game.url)).length;
  return (
    <main className="min-h-screen">
      <header className="site-header">
        <a className="wordmark" href="#" aria-label={`${platform.name} home`}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>{platform.name}<span className="wordmark-period">.</span></span>
        </a>
        <a className="header-link" href="#games">
          <span>Explore games</span>
          <ArrowIcon />
        </a>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <div className="intro-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{platform.eyebrow}</p>
          <h1 id="page-title">A good game<br />is its own <em>world.</em></h1>
          <p className="intro-description">
            Distinct ideas, made to be played. Find your next favorite in a growing collection of original games.
          </p>
        </div>
        <div className="collection-note" aria-label={`${games.length} games in the collection`}>
          <span className="note-number">{String(games.length).padStart(2, '0')}</span>
          <span className="note-rule" />
          <span className="note-label">Games in<br />collection</span>
        </div>
        <div className="intro-orbit" aria-hidden="true">
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
          <span className="orbit-core" />
        </div>
      </section>

      <section className="catalogue" id="games" aria-labelledby="catalogue-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 id="catalogue-title">Choose your game</h2>
          </div>
          <span className="collection-count">{String(availableCount).padStart(2, '0')} <span>/</span> AVAILABLE</span>
        </div>
        <div className="game-grid">
          {games.map((game, index) => <GameCard key={game.id} game={game} index={index} />)}
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#">{platform.name}<span className="wordmark-period">.</span></a>
        <p>Independent games. Made to be played.</p>
        <span className="footer-status"><span aria-hidden="true" />More worlds in the making</span>
      </footer>
    </main>
  );
}
