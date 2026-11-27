import { useEffect, useState } from "react";
import { Header } from "./components/Header.jsx";
import { Sidebar } from "./components/Sidebar.jsx";
import { gamesData } from "./data/games.js";
import { GameCard } from "./components/GameCard.jsx";
import { GameModal } from "./components/GameModal.jsx";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

const STORAGE_FAVS = "vortex:favorites:v1";
const STORAGE_RECENTS = "vortex:recents:v1";

function readStoredIds(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [activeTab, setActiveTab] = useState("jogos");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Todos");
  const [selectedGame, setSelectedGame] = useState(null);
  const [favorites, setFavorites] = useState(() => readStoredIds(STORAGE_FAVS, [1, 4, 11]));
  const [recentIds, setRecentIds] = useState(() => readStoredIds(STORAGE_RECENTS, [4, 7]));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVS, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RECENTS, JSON.stringify(recentIds));
    } catch {
      // ignore storage errors
    }
  }, [recentIds]);

  const categories = ["Todos", ...new Set(gamesData.map((game) => game.category))];

  const filteredGames = gamesData.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "Todos" || game.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const favoriteGames = gamesData.filter((game) => favorites.includes(game.id));
  const recentGames = recentIds
    .map((id) => gamesData.find((game) => game.id === id))
    .filter(Boolean);

  const totalHours = recentGames.reduce(
    (sum, game) => sum + (Number.parseInt(game.hours, 10) || 0),
    0
  );

  function handleSearchChange(value) {
    setSearch(value);
    if (value.trim() && activeTab === "dash") {
      setActiveTab("jogos");
    }
  }

  function handleOpenGame(game) {
    setSelectedGame(game);
    toast.info(`Detalhes de ${game.title}`, {
      toastId: `open-${game.id}`,
    });
  }

  function handleStartGame(game) {
    setRecentIds((prev) => [game.id, ...prev.filter((id) => id !== game.id)].slice(0, 4));
    setSelectedGame(null);
    toast.success(`Iniciando ${game.title}...`, {
      toastId: `start-${game.id}`,
    });
  }

  function toggleFavorite(game) {
    const isAlreadyFavorite = favorites.includes(game.id);

    if (isAlreadyFavorite) {
      setFavorites(favorites.filter((id) => id !== game.id));
      toast.info(`${game.title} removido dos favoritos`, {
        toastId: `favorite-${game.id}`,
      });
    } else {
      setFavorites([...favorites, game.id]);
      toast.success(`${game.title} adicionado aos favoritos`, {
        toastId: `favorite-${game.id}`,
      });
    }
  }

  function handleNotificationsClick() {
    toast.info(
      `Você tem ${favorites.length} favorito(s) e ${recentGames.length} jogo(s) recentes.`,
      { toastId: "vortex-notifs" }
    );
  }

  return (
    <div className="vortex-app">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="vortex-main">
        <Header
          search={search}
          setSearch={handleSearchChange}
          onNotificationsClick={handleNotificationsClick}
          recentCount={recentGames.length}
        />

        <div className="vortex-content">
          {activeTab === "dash" && (
            <>
              <h2 className="section-title">Dashboard</h2>

              <div className="dash-stats">
                <div className="dash-stat-card">
                  <span className="dash-stat-label">Catálogo total</span>
                  <strong className="dash-stat-value">{gamesData.length}</strong>
                </div>
                <div className="dash-stat-card">
                  <span className="dash-stat-label">Favoritos</span>
                  <strong className="dash-stat-value">{favoriteGames.length}</strong>
                </div>
                <div className="dash-stat-card">
                  <span className="dash-stat-label">Jogados recentemente</span>
                  <strong className="dash-stat-value">{recentGames.length}</strong>
                </div>
                <div className="dash-stat-card">
                  <span className="dash-stat-label">Tempo estimado</span>
                  <strong className="dash-stat-value">{totalHours}h</strong>
                </div>
              </div>

              <div className="dash-section-header">
                <h3 className="dash-subtitle">Jogados recentemente</h3>
                <button
                  type="button"
                  className="dash-link-btn"
                  onClick={() => setActiveTab("jogos")}
                >
                  Ver catálogo completo →
                </button>
              </div>

              <div className="vortex-grid">
                {(recentGames.length > 0 ? recentGames : gamesData.slice(0, 4)).map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    isFavorite={favorites.includes(game.id)}
                    onFavorite={() => toggleFavorite(game)}
                    onPlay={() => handleOpenGame(game)}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === "jogos" && (
            <>
              <h2 className="section-title">Meus Jogos ({filteredGames.length})</h2>

              <div className="category-pills">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`category-pill ${categoryFilter === cat ? "active" : ""}`}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="vortex-grid">
                {filteredGames.length > 0 ? (
                  filteredGames.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      isFavorite={favorites.includes(game.id)}
                      onFavorite={() => toggleFavorite(game)}
                      onPlay={() => handleOpenGame(game)}
                    />
                  ))
                ) : (
                  <p className="empty-message">Nenhum jogo encontrado com esse filtro.</p>
                )}
              </div>
            </>
          )}

          {activeTab === "perfil" && (
            <>
              <h2 className="section-title">Meus Favoritos ({favoriteGames.length})</h2>

              {favoriteGames.length > 0 ? (
                <div className="vortex-grid">
                  {favoriteGames.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      isFavorite={favorites.includes(game.id)}
                      onFavorite={() => toggleFavorite(game)}
                      onPlay={() => handleOpenGame(game)}
                    />
                  ))}
                </div>
              ) : (
                <p className="empty-message">
                  Você ainda não adicionou nenhum jogo aos favoritos.
                </p>
              )}
            </>
          )}
        </div>
      </main>

      {selectedGame && (
        <GameModal
          game={selectedGame}
          onClose={() => setSelectedGame(null)}
          onStartGame={handleStartGame}
        />
      )}

      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </div>
  );
}

export default App;
