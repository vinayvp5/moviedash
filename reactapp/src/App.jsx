
import { useState, useReducer, useCallback, useMemo, useEffect, useRef, createContext, useContext } from "react";

// ============================================================
// DESIGN TOKENS & THEME
// ============================================================
const THEME = {
  bg: "#0a0a0f",
  bgCard: "#12121a",
  bgCardHover: "#1a1a28",
  accent: "#e50914",
  accentGold: "#f5c518",
  accentBlue: "#00b4d8",
  text: "#f0f0f0",
  textMuted: "#8888a0",
  border: "#2a2a3e",
  gradient: "linear-gradient(135deg, #e50914 0%, #b00020 100%)",
};

// ============================================================
// MOCK DATA (OMDB-style)
// ============================================================
const MOCK_MOVIES = [
  { id: "tt0111161", title: "The Shawshank Redemption", year: "1994", genre: "Drama", rating: "9.3", poster: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg", plot: "Two imprisoned men bond over years, finding solace and eventual redemption.", director: "Frank Darabont", runtime: "142 min", votes: "2,700,000" },
  { id: "tt0068646", title: "The Godfather", year: "1972", genre: "Crime, Drama", rating: "9.2", poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg", plot: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.", director: "Francis Ford Coppola", runtime: "175 min", votes: "1,900,000" },
  { id: "tt0468569", title: "The Dark Knight", year: "2008", genre: "Action, Crime, Drama", rating: "9.0", poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg", plot: "When the menace known as the Joker wreaks havoc on Gotham City, Batman must accept one of the greatest tests.", director: "Christopher Nolan", runtime: "152 min", votes: "2,600,000" },
  { id: "tt0050083", title: "12 Angry Men", year: "1957", genre: "Crime, Drama", rating: "9.0", poster: "https://m.media-amazon.com/images/M/MV5BMWU4N2FjNzYtNTVkNC00NzQ0LTg0MjAtYTJlMjFhNGUxZDFmXkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_SX300.jpg", plot: "A jury holdout attempts to prevent a miscarriage of justice by forcing his colleagues to reconsider.", director: "Sidney Lumet", runtime: "96 min", votes: "800,000" },
  { id: "tt0167260", title: "The Lord of the Rings: The Return of the King", year: "2003", genre: "Action, Adventure, Drama", rating: "8.9", poster: "https://m.media-amazon.com/images/M/MV5BNzA5ZDJhZWMtOWQ5NS00NDg2LWIyOWYtYzZkODhmNGJmNTRlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg", plot: "Gandalf and Aragorn lead the World of Men against Sauron's army.", director: "Peter Jackson", runtime: "201 min", votes: "1,900,000" },
  { id: "tt0137523", title: "Fight Club", year: "1999", genre: "Drama", rating: "8.8", poster: "https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg", plot: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club.", director: "David Fincher", runtime: "139 min", votes: "2,100,000" },
  { id: "tt0109830", title: "Forrest Gump", year: "1994", genre: "Drama, Romance", rating: "8.8", poster: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg", plot: "The presidencies of Kennedy and Johnson, Vietnam, Watergate, and other history unfold through the perspective of an Alabama man.", director: "Robert Zemeckis", runtime: "142 min", votes: "2,100,000" },
  { id: "tt0133093", title: "The Matrix", year: "1999", genre: "Action, Sci-Fi", rating: "8.7", poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVlLTM5YTctZjEwM2M3ZTZmZWQyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg", plot: "A computer hacker learns from mysterious rebels about the true nature of his reality.", director: "Lana Wachowski", runtime: "136 min", votes: "1,900,000" },
  { id: "tt1375666", title: "Inception", year: "2010", genre: "Action, Adventure, Sci-Fi", rating: "8.8", poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg", plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task.", director: "Christopher Nolan", runtime: "148 min", votes: "2,400,000" },
  { id: "tt0120737", title: "The Lord of the Rings: The Fellowship of the Ring", year: "2001", genre: "Action, Adventure, Drama", rating: "8.8", poster: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg", plot: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the One Ring.", director: "Peter Jackson", runtime: "178 min", votes: "1,900,000" },
  { id: "tt0080684", title: "Star Wars: The Empire Strikes Back", year: "1980", genre: "Action, Adventure, Fantasy", rating: "8.7", poster: "https://m.media-amazon.com/images/M/MV5BYmU1NDRjNDgtMzhiMi00NjZmLTg5NGItZDNiZjU5NTU4OTE0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg", plot: "After the Rebels are overpowered by the Empire, Luke Skywalker begins Jedi training with Yoda.", director: "Irvin Kershner", runtime: "124 min", votes: "1,400,000" },
  { id: "tt0245429", title: "Spirited Away", year: "2001", genre: "Animation, Adventure, Family", rating: "8.6", poster: "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg", plot: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods.", director: "Hayao Miyazaki", runtime: "125 min", votes: "780,000" },
];

const GENRES = ["All", "Action", "Drama", "Crime", "Sci-Fi", "Adventure", "Animation", "Romance", "Fantasy"];
const SORT_OPTIONS = ["rating", "year", "title"];

// ============================================================
// SINGLETON: MovieService
// ============================================================
class MovieService {
  static instance = null;
  constructor() {
    if (MovieService.instance) return MovieService.instance;
    this.cache = new Map();
    MovieService.instance = this;
  }
  static getInstance() {
    if (!MovieService.instance) new MovieService();
    return MovieService.instance;
  }
  normalizeMovie(raw) {
    return {
      id: raw.id,
      title: raw.title,
      year: raw.year,
      genre: raw.genre,
      rating: parseFloat(raw.rating),
      poster: raw.poster,
      plot: raw.plot,
      director: raw.director,
      runtime: raw.runtime,
      votes: raw.votes,
    };
  }
  async search(query) {
    await new Promise(r => setTimeout(r, 400));
    const q = query.toLowerCase();
    const results = MOCK_MOVIES.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.genre.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q)
    );
    return results.map(m => this.normalizeMovie(m));
  }
  async getAll() {
    await new Promise(r => setTimeout(r, 300));
    return MOCK_MOVIES.map(m => this.normalizeMovie(m));
  }
}
const movieService = MovieService.getInstance();

// ============================================================
// COMMAND PATTERN
// ============================================================
class AddToWatchlistCommand {
  constructor(movie, dispatch) {
    this.movie = movie;
    this.dispatch = dispatch;
    this.type = "ADD";
  }
  execute() { this.dispatch({ type: "ADD_TO_WATCHLIST", payload: this.movie }); }
  undo() { this.dispatch({ type: "REMOVE_FROM_WATCHLIST", payload: this.movie.id }); }
}
class RemoveFromWatchlistCommand {
  constructor(movieId, movie, dispatch) {
    this.movieId = movieId;
    this.movie = movie;
    this.dispatch = dispatch;
    this.type = "REMOVE";
  }
  execute() { this.dispatch({ type: "REMOVE_FROM_WATCHLIST", payload: this.movieId }); }
  undo() { this.dispatch({ type: "ADD_TO_WATCHLIST", payload: this.movie }); }
}

// ============================================================
// REDUX-STYLE REDUCER
// ============================================================
const initialState = {
  watchlist: JSON.parse(localStorage.getItem("watchlist") || "[]"),
  commandHistory: [],
  searchQuery: "",
  filterGenre: "All",
  sortBy: "rating",
  error: null,
  selectedMovie: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_WATCHLIST": {
      if (state.watchlist.find(m => m.id === action.payload.id)) return state;
      const next = [...state.watchlist, action.payload];
      localStorage.setItem("watchlist", JSON.stringify(next));
      return { ...state, watchlist: next };
    }
    case "REMOVE_FROM_WATCHLIST": {
      const next = state.watchlist.filter(m => m.id !== action.payload);
      localStorage.setItem("watchlist", JSON.stringify(next));
      return { ...state, watchlist: next };
    }
    case "PUSH_COMMAND":
      return { ...state, commandHistory: [...state.commandHistory, action.payload] };
    case "POP_COMMAND":
      return { ...state, commandHistory: state.commandHistory.slice(0, -1) };
    case "SET_SEARCH":
      return { ...state, searchQuery: action.payload };
    case "SET_FILTER":
      return { ...state, filterGenre: action.payload };
    case "SET_SORT":
      return { ...state, sortBy: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "SELECT_MOVIE":
      return { ...state, selectedMovie: action.payload };
    default:
      return state;
  }
}

// ============================================================
// CONTEXT (Provider Pattern)
// ============================================================
const AppContext = createContext(null);
function useApp() { return useContext(AppContext); }

// ============================================================
// TANSTACK QUERY SIMULATION (hook)
// ============================================================
function useMoviesQuery(query) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setIsError(false);
    const fetch = query ? movieService.search(query) : movieService.getAll();
    fetch.then(res => {
      if (!cancelled) { setData(res); setIsLoading(false); }
    }).catch(() => {
      if (!cancelled) { setIsError(true); setIsLoading(false); }
    });
    return () => { cancelled = true; };
  }, [query]);

  return { data, isLoading, isError };
}

// ============================================================
// DEBOUNCE HOOK
// ============================================================
function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

// ============================================================
// ANALYTICS (Observer + useMemo)
// ============================================================
function useAnalytics(watchlist) {
  return useMemo(() => {
    if (!watchlist.length) return { count: 0, avgRating: 0, topGenre: "N/A", totalRuntime: 0 };
    const count = watchlist.length;
    const avgRating = (watchlist.reduce((s, m) => s + m.rating, 0) / count).toFixed(1);
    const genreMap = {};
    watchlist.forEach(m => {
      m.genre.split(", ").forEach(g => { genreMap[g] = (genreMap[g] || 0) + 1; });
    });
    const topGenre = Object.entries(genreMap).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
    const totalRuntime = watchlist.reduce((s, m) => {
      const mins = parseInt(m.runtime) || 0;
      return s + mins;
    }, 0);
    return { count, avgRating, topGenre, totalRuntime };
  }, [watchlist]);
}

// ============================================================
// STRATEGY PATTERN: Filter & Sort
// ============================================================
const filterStrategies = {
  All: (movies) => movies,
  Action: (movies) => movies.filter(m => m.genre.includes("Action")),
  Drama: (movies) => movies.filter(m => m.genre.includes("Drama")),
  Crime: (movies) => movies.filter(m => m.genre.includes("Crime")),
  "Sci-Fi": (movies) => movies.filter(m => m.genre.includes("Sci-Fi")),
  Adventure: (movies) => movies.filter(m => m.genre.includes("Adventure")),
  Animation: (movies) => movies.filter(m => m.genre.includes("Animation")),
  Romance: (movies) => movies.filter(m => m.genre.includes("Romance")),
  Fantasy: (movies) => movies.filter(m => m.genre.includes("Fantasy")),
};
const sortStrategies = {
  rating: (a, b) => b.rating - a.rating,
  year: (a, b) => parseInt(b.year) - parseInt(a.year),
  title: (a, b) => a.title.localeCompare(b.title),
};

// ============================================================
// ICONS (SVG inline)
// ============================================================
const Icons = {
  Search: () => (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  ),
  Star: ({ filled }) => (
    <svg width="14" height="14" fill={filled ? "#f5c518" : "none"} stroke="#f5c518" strokeWidth="2" viewBox="0 0 24 24">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  Plus: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14"/>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Trash: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
    </svg>
  ),
  Undo: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M3 7v6h6"/><path d="M3 13A9 9 0 1 0 6 6.7L3 10"/>
    </svg>
  ),
  Film: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>
    </svg>
  ),
  Clock: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  List: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  ),
  Close: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  Chart: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  ),
};

// ============================================================
// RATING STARS
// ============================================================
function RatingStars({ rating }) {
  const full = Math.floor(rating / 2);
  return (
    <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
      {[...Array(5)].map((_, i) => <Icons.Star key={i} filled={i < full} />)}
      <span style={{ color: THEME.accentGold, fontSize: 12, marginLeft: 4, fontWeight: 700 }}>{rating}</span>
    </div>
  );
}

// ============================================================
// LOADING SKELETON
// ============================================================
function SkeletonCard() {
  return (
    <div style={{
      background: THEME.bgCard,
      borderRadius: 16,
      overflow: "hidden",
      border: `1px solid ${THEME.border}`,
      animation: "pulse 1.5s ease-in-out infinite",
    }}>
      <div style={{ height: 280, background: "#1e1e2e" }} />
      <div style={{ padding: 16 }}>
        <div style={{ height: 16, background: "#1e1e2e", borderRadius: 8, marginBottom: 8, width: "80%" }} />
        <div style={{ height: 12, background: "#1e1e2e", borderRadius: 8, width: "50%" }} />
      </div>
    </div>
  );
}

// ============================================================
// MOVIE CARD
// ============================================================
function MovieCard({ movie }) {
  const { state, dispatch } = useApp();
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const inWatchlist = state.watchlist.some(m => m.id === movie.id);

  const handleWatchlist = useCallback(() => {
    if (inWatchlist) {
      const cmd = new RemoveFromWatchlistCommand(movie.id, movie, dispatch);
      cmd.execute();
      dispatch({ type: "PUSH_COMMAND", payload: cmd });
    } else {
      const cmd = new AddToWatchlistCommand(movie, dispatch);
      cmd.execute();
      dispatch({ type: "PUSH_COMMAND", payload: cmd });
    }
  }, [inWatchlist, movie, dispatch]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => dispatch({ type: "SELECT_MOVIE", payload: movie })}
      style={{
        background: hovered ? THEME.bgCardHover : THEME.bgCard,
        borderRadius: 16,
        overflow: "hidden",
        border: `1px solid ${hovered ? "#3a3a5e" : THEME.border}`,
        cursor: "pointer",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered ? "0 20px 60px rgba(229,9,20,0.2)" : "0 4px 20px rgba(0,0,0,0.4)",
        position: "relative",
      }}
    >
      {/* Poster */}
      <div style={{ position: "relative", height: 280, background: "#0d0d1a", overflow: "hidden" }}>
        {!imgError ? (
          <img
            src={movie.poster}
            alt={movie.title}
            onError={() => setImgError(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s", transform: hovered ? "scale(1.05)" : "scale(1)" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8, color: THEME.textMuted }}>
            <Icons.Film /><span style={{ fontSize: 12 }}>{movie.title}</span>
          </div>
        )}
        {/* Gradient overlay */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(transparent, rgba(18,18,26,0.95))" }} />
        {/* Rating badge */}
        <div style={{
          position: "absolute", top: 12, right: 12,
          background: "rgba(245,197,24,0.15)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(245,197,24,0.4)",
          borderRadius: 8, padding: "4px 8px",
          display: "flex", alignItems: "center", gap: 4,
        }}>
          <Icons.Star filled />
          <span style={{ color: THEME.accentGold, fontSize: 12, fontWeight: 800 }}>{movie.rating}</span>
        </div>
        {/* In watchlist badge */}
        {inWatchlist && (
          <div style={{
            position: "absolute", top: 12, left: 12,
            background: "rgba(229,9,20,0.8)", backdropFilter: "blur(8px)",
            borderRadius: 8, padding: "4px 8px",
            fontSize: 10, fontWeight: 700, color: "#fff", letterSpacing: 1,
          }}>SAVED</div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "14px 16px 16px" }}>
        <h3 style={{ color: THEME.text, fontSize: 14, fontWeight: 700, marginBottom: 4, lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {movie.title}
        </h3>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ color: THEME.textMuted, fontSize: 12 }}>{movie.year}</span>
          <span style={{ color: THEME.accentBlue, fontSize: 11, background: "rgba(0,180,216,0.1)", border: "1px solid rgba(0,180,216,0.2)", borderRadius: 4, padding: "1px 6px" }}>
            {movie.genre.split(", ")[0]}
          </span>
        </div>
        <button
          onClick={e => { e.stopPropagation(); handleWatchlist(); }}
          style={{
            width: "100%", padding: "8px 0",
            background: inWatchlist ? "rgba(229,9,20,0.1)" : "rgba(229,9,20,0.85)",
            border: `1px solid ${inWatchlist ? THEME.accent : "transparent"}`,
            borderRadius: 8, cursor: "pointer",
            color: inWatchlist ? THEME.accent : "#fff",
            fontSize: 13, fontWeight: 600,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            transition: "all 0.2s",
          }}
        >
          {inWatchlist ? <><Icons.Check /> In Watchlist</> : <><Icons.Plus /> Add to Watchlist</>}
        </button>
      </div>
    </div>
  );
}

// ============================================================
// MOVIE DETAIL MODAL
// ============================================================
function MovieModal() {
  const { state, dispatch } = useApp();
  const movie = state.selectedMovie;
  if (!movie) return null;
  const inWatchlist = state.watchlist.some(m => m.id === movie.id);

  return (
    <div
      onClick={() => dispatch({ type: "SELECT_MOVIE", payload: null })}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: THEME.bgCard,
          border: `1px solid ${THEME.border}`,
          borderRadius: 24, overflow: "hidden",
          maxWidth: 760, width: "100%",
          maxHeight: "90vh", overflowY: "auto",
          boxShadow: "0 40px 120px rgba(0,0,0,0.8)",
        }}
      >
        <div style={{ display: "flex", gap: 0 }}>
          {/* Poster */}
          <div style={{ width: 240, minHeight: 360, flexShrink: 0, position: "relative" }}>
            <img src={movie.poster} alt={movie.title} style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 360 }} onError={e => e.target.style.display = "none"} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent 60%, rgba(18,18,26,1))" }} />
          </div>
          {/* Content */}
          <div style={{ flex: 1, padding: "32px 32px 32px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <h2 style={{ color: THEME.text, fontSize: 22, fontWeight: 800, lineHeight: 1.2, marginBottom: 4 }}>{movie.title}</h2>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ color: THEME.textMuted, fontSize: 13 }}>{movie.year}</span>
                  <span style={{ color: THEME.textMuted, fontSize: 13 }}>•</span>
                  <span style={{ color: THEME.textMuted, fontSize: 13, display: "flex", alignItems: "center", gap: 4 }}><Icons.Clock />{movie.runtime}</span>
                </div>
              </div>
              <button onClick={() => dispatch({ type: "SELECT_MOVIE", payload: null })} style={{ background: "rgba(255,255,255,0.05)", border: "none", borderRadius: 8, padding: 6, cursor: "pointer", color: THEME.textMuted }}>
                <Icons.Close />
              </button>
            </div>

            <div style={{ margin: "16px 0" }}>
              <RatingStars rating={movie.rating} />
              <span style={{ color: THEME.textMuted, fontSize: 12, marginLeft: 8 }}>{movie.votes} votes</span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
              {movie.genre.split(", ").map(g => (
                <span key={g} style={{ background: "rgba(0,180,216,0.1)", border: "1px solid rgba(0,180,216,0.25)", borderRadius: 6, padding: "3px 10px", color: THEME.accentBlue, fontSize: 12, fontWeight: 600 }}>{g}</span>
              ))}
            </div>

            <p style={{ color: "#aaa", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{movie.plot}</p>

            <div style={{ marginBottom: 24, padding: "12px 16px", background: "rgba(255,255,255,0.03)", borderRadius: 10, border: `1px solid ${THEME.border}` }}>
              <span style={{ color: THEME.textMuted, fontSize: 12 }}>Director: </span>
              <span style={{ color: THEME.text, fontSize: 13, fontWeight: 600 }}>{movie.director}</span>
            </div>

            <button
              onClick={() => {
                if (inWatchlist) {
                  const cmd = new RemoveFromWatchlistCommand(movie.id, movie, dispatch => dispatch);
                  dispatch({ type: "REMOVE_FROM_WATCHLIST", payload: movie.id });
                } else {
                  dispatch({ type: "ADD_TO_WATCHLIST", payload: movie });
                }
              }}
              style={{
                padding: "12px 28px",
                background: inWatchlist ? "transparent" : THEME.gradient,
                border: `2px solid ${THEME.accent}`,
                borderRadius: 10, cursor: "pointer",
                color: inWatchlist ? THEME.accent : "#fff",
                fontSize: 14, fontWeight: 700,
                display: "inline-flex", alignItems: "center", gap: 8,
                transition: "all 0.2s",
              }}
            >
              {inWatchlist ? <><Icons.Check /> In Watchlist</> : <><Icons.Plus /> Add to Watchlist</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ANALYTICS PANEL
// ============================================================
function AnalyticsPanel({ analytics, watchlist }) {
  const stats = [
    { label: "Saved Films", value: analytics.count, color: THEME.accent },
    { label: "Avg Rating", value: analytics.avgRating, color: THEME.accentGold },
    { label: "Top Genre", value: analytics.topGenre, color: THEME.accentBlue },
    { label: "Total Runtime", value: analytics.totalRuntime > 0 ? `${Math.floor(analytics.totalRuntime / 60)}h ${analytics.totalRuntime % 60}m` : "0h", color: "#a78bfa" },
  ];

  return (
    <div style={{
      background: THEME.bgCard,
      border: `1px solid ${THEME.border}`,
      borderRadius: 16, padding: 20, marginBottom: 24,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <Icons.Chart />
        <h3 style={{ color: THEME.text, fontSize: 14, fontWeight: 700, margin: 0 }}>Watchlist Analytics</h3>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {stats.map(s => (
          <div key={s.label} style={{ textAlign: "center", padding: "12px 8px", background: "rgba(255,255,255,0.02)", borderRadius: 10, border: `1px solid ${THEME.border}` }}>
            <div style={{ color: s.color, fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{s.value}</div>
            <div style={{ color: THEME.textMuted, fontSize: 11, fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// WATCHLIST PANEL
// ============================================================
function WatchlistPanel({ watchlist, analytics }) {
  const { dispatch, state } = useApp();

  const handleUndo = () => {
    const last = state.commandHistory[state.commandHistory.length - 1];
    if (last) { last.undo(); dispatch({ type: "POP_COMMAND" }); }
  };

  return (
    <div style={{ position: "sticky", top: 24 }}>
      <AnalyticsPanel analytics={analytics} watchlist={watchlist} />

      <div style={{ background: THEME.bgCard, border: `1px solid ${THEME.border}`, borderRadius: 16, overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${THEME.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icons.List />
            <h3 style={{ color: THEME.text, fontSize: 14, fontWeight: 700, margin: 0 }}>My Watchlist</h3>
            <span style={{ background: THEME.accent, color: "#fff", fontSize: 11, fontWeight: 700, borderRadius: 20, padding: "1px 8px" }}>{watchlist.length}</span>
          </div>
          {state.commandHistory.length > 0 && (
            <button onClick={handleUndo} style={{ background: "rgba(255,255,255,0.05)", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: THEME.textMuted, display: "flex", alignItems: "center", gap: 4, fontSize: 12, transition: "all 0.2s" }}>
              <Icons.Undo /> Undo
            </button>
          )}
        </div>

        <div style={{ maxHeight: 480, overflowY: "auto" }}>
          {watchlist.length === 0 ? (
            <div style={{ padding: 32, textAlign: "center", color: THEME.textMuted }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🎬</div>
              <div style={{ fontSize: 13 }}>Your watchlist is empty</div>
              <div style={{ fontSize: 12, marginTop: 4, opacity: 0.6 }}>Add movies to track them</div>
            </div>
          ) : watchlist.map(movie => (
            <div key={movie.id} style={{ padding: "12px 20px", borderBottom: `1px solid ${THEME.border}`, display: "flex", alignItems: "center", gap: 12, transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = THEME.bgCardHover}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <img src={movie.poster} alt={movie.title} style={{ width: 40, height: 56, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} onError={e => e.target.style.opacity = 0} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: THEME.text, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{movie.title}</div>
                <div style={{ color: THEME.accentGold, fontSize: 12, display: "flex", alignItems: "center", gap: 3, marginTop: 2 }}>
                  <Icons.Star filled />{movie.rating}
                  <span style={{ color: THEME.textMuted, marginLeft: 4 }}>{movie.year}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  const cmd = new RemoveFromWatchlistCommand(movie.id, movie, dispatch);
                  cmd.execute();
                  dispatch({ type: "PUSH_COMMAND", payload: cmd });
                }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#ff4444", padding: 4, opacity: 0.7, transition: "opacity 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.7}
              >
                <Icons.Trash />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SEARCH & FILTER BAR
// ============================================================
function SearchBar() {
  const { state, dispatch } = useApp();
  const [inputVal, setInputVal] = useState(state.searchQuery);
  const debounced = useDebounce(inputVal, 400);

  useEffect(() => {
    dispatch({ type: "SET_SEARCH", payload: debounced });
  }, [debounced]);

  return (
    <div style={{ position: "relative", flex: 1, maxWidth: 500 }}>
      <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: THEME.textMuted, pointerEvents: "none" }}>
        <Icons.Search />
      </div>
      <input
        value={inputVal}
        onChange={e => setInputVal(e.target.value)}
        placeholder="Search movies, directors, genres..."
        style={{
          width: "100%", paddingLeft: 44, paddingRight: 16, paddingTop: 12, paddingBottom: 12,
          background: THEME.bgCard, border: `1px solid ${THEME.border}`,
          borderRadius: 12, color: THEME.text, fontSize: 14, outline: "none",
          transition: "border-color 0.2s", boxSizing: "border-box",
        }}
        onFocus={e => e.target.style.borderColor = THEME.accent}
        onBlur={e => e.target.style.borderColor = THEME.border}
      />
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function MovieExplorerDashboard() {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const debouncedSearch = useDebounce(state.searchQuery, 400);
  const { data: movies, isLoading, isError } = useMoviesQuery(debouncedSearch);
  const analytics = useAnalytics(state.watchlist);

  // Strategy: filter + sort (memoized — does NOT mutate state)
  const filteredMovies = useMemo(() => {
    const strategy = filterStrategies[state.filterGenre] || filterStrategies.All;
    const sortFn = sortStrategies[state.sortBy] || sortStrategies.rating;
    return strategy([...movies]).sort(sortFn);
  }, [movies, state.filterGenre, state.sortBy]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <div style={{ minHeight: "100vh", background: THEME.bg, color: THEME.text, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        {/* Ambient background */}
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
          <div style={{ position: "absolute", top: -200, left: -200, width: 600, height: 600, background: "radial-gradient(circle, rgba(229,9,20,0.06) 0%, transparent 70%)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: -200, right: -200, width: 500, height: 500, background: "radial-gradient(circle, rgba(0,180,216,0.05) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>

        {/* HEADER */}
        <header style={{
          position: "sticky", top: 0, zIndex: 100,
          background: "rgba(10,10,15,0.85)", backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${THEME.border}`,
          padding: "0 32px",
        }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", gap: 24, height: 64 }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
              <div style={{ width: 36, height: 36, background: THEME.gradient, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icons.Film />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: THEME.text, letterSpacing: "-0.5px" }}>MovieExplorer</div>
                <div style={{ fontSize: 10, color: THEME.textMuted, letterSpacing: 1.5, textTransform: "uppercase" }}>Dashboard</div>
              </div>
            </div>

            {/* Search */}
            <SearchBar />

            {/* Sort */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              <span style={{ color: THEME.textMuted, fontSize: 12 }}>Sort:</span>
              {SORT_OPTIONS.map(opt => (
                <button key={opt} onClick={() => dispatch({ type: "SET_SORT", payload: opt })}
                  style={{
                    padding: "6px 12px", borderRadius: 8, border: "none", cursor: "pointer",
                    background: state.sortBy === opt ? THEME.accent : "rgba(255,255,255,0.05)",
                    color: state.sortBy === opt ? "#fff" : THEME.textMuted,
                    fontSize: 12, fontWeight: 600, textTransform: "capitalize", transition: "all 0.2s",
                  }}
                >{opt}</button>
              ))}
            </div>

            {/* Watchlist count */}
            <div style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", background: "rgba(229,9,20,0.1)", border: "1px solid rgba(229,9,20,0.25)", borderRadius: 10 }}>
              <Icons.List />
              <span style={{ color: THEME.text, fontSize: 13, fontWeight: 600 }}>{state.watchlist.length}</span>
              <span style={{ color: THEME.textMuted, fontSize: 12 }}>saved</span>
            </div>
          </div>
        </header>

        {/* GENRE FILTERS */}
        <div style={{ background: "rgba(18,18,26,0.8)", borderBottom: `1px solid ${THEME.border}`, padding: "0 32px" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 6, overflowX: "auto", padding: "10px 0", scrollbarWidth: "none" }}>
            {GENRES.map(g => (
              <button key={g} onClick={() => dispatch({ type: "SET_FILTER", payload: g })}
                style={{
                  padding: "6px 16px", borderRadius: 20, border: "none", cursor: "pointer", flexShrink: 0,
                  background: state.filterGenre === g ? THEME.gradient : "rgba(255,255,255,0.04)",
                  color: state.filterGenre === g ? "#fff" : THEME.textMuted,
                  fontSize: 13, fontWeight: 600, transition: "all 0.2s",
                  boxShadow: state.filterGenre === g ? "0 4px 16px rgba(229,9,20,0.3)" : "none",
                }}
              >{g}</button>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT */}
        <main style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 32px", display: "grid", gridTemplateColumns: "1fr 320px", gap: 32, position: "relative", zIndex: 1 }}>
          {/* Movies Grid */}
          <div>
            {/* Status bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <div style={{ color: THEME.textMuted, fontSize: 13 }}>
                {isLoading ? "Loading movies..." : isError ? "Failed to load" : `${filteredMovies.length} movies found`}
                {state.searchQuery && <span style={{ color: THEME.accentBlue, marginLeft: 8 }}>for "{state.searchQuery}"</span>}
              </div>
              {state.filterGenre !== "All" && (
                <span style={{ color: THEME.accent, fontSize: 13 }}>Genre: {state.filterGenre}</span>
              )}
            </div>

            {/* Error State */}
            {isError && (
              <div style={{ textAlign: "center", padding: "60px 32px", background: THEME.bgCard, borderRadius: 16, border: `1px solid ${THEME.border}` }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>⚠️</div>
                <div style={{ color: THEME.text, fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Something went wrong</div>
                <div style={{ color: THEME.textMuted, fontSize: 14 }}>Failed to load movies. Please try again.</div>
              </div>
            )}

            {/* Movie Grid */}
            {!isError && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 20 }}>
                {isLoading
                  ? [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
                  : filteredMovies.length === 0
                    ? (
                      <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0", color: THEME.textMuted }}>
                        <div style={{ fontSize: 48, marginBottom: 12 }}>🎬</div>
                        <div style={{ fontSize: 16, fontWeight: 600, color: THEME.text }}>No movies found</div>
                        <div style={{ fontSize: 13, marginTop: 4 }}>Try a different search or filter</div>
                      </div>
                    )
                    : filteredMovies.map(movie => <MovieCard key={movie.id} movie={movie} />)
                }
              </div>
            )}
          </div>

          {/* Watchlist Sidebar */}
          <aside>
            <WatchlistPanel watchlist={state.watchlist} analytics={analytics} />
          </aside>
        </main>

        {/* Movie Detail Modal */}
        <MovieModal />

        {/* CSS animations */}
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          * { margin: 0; padding: 0; box-sizing: border-box; }
          ::-webkit-scrollbar { width: 6px; height: 6px; }
          ::-webkit-scrollbar-track { background: transparent; }
          ::-webkit-scrollbar-thumb { background: #2a2a3e; border-radius: 3px; }
          input::placeholder { color: #555570; }
          body { background: #0a0a0f; }
        `}</style>
      </div>
    </AppContext.Provider>
  );
}
