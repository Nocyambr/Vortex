import './Header.css';
import { Bell, Zap, Search } from 'lucide-react';

export function Header({ search, setSearch, onNotificationsClick, recentCount }) {
  return (
    <header className="vortex-header">
      <div className="user-info">
        <h3>
          Bem-vindo, <span className="destaque">Maycon</span>
        </h3>
        <p>Status: Online</p>
      </div>

      <div className="search-bar">
        <Search size={16} />
        <input
          type="text"
          placeholder="Buscar jogos..."
          aria-label="Buscar jogos"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="header-actions">
        <div className="badge">
          <Zap size={14} />
          <span>PRO PLAYER</span>
        </div>

        <button
          type="button"
          className="notificacoes"
          aria-label="Ver notificações"
          onClick={onNotificationsClick}
        >
          <Bell size={20} />
          {recentCount > 0 && <span className="notif-count">{recentCount}</span>}
        </button>
      </div>
    </header>
  );
}
