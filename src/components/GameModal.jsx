import "./GameModal.css";
import { useEffect } from "react";
import { X, Trophy, Clock, Users } from "lucide-react";

export function GameModal({ game, onClose, onStartGame }) {
  useEffect(() => {
    if (!game) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [game, onClose]);

  if (!game) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-btn" aria-label="Fechar modal" onClick={onClose}>
          <X size={18} />
        </button>

        <img src={game.banner} alt={game.title} className="modal-banner" />

        <div className="modal-body">
          <span className="modal-category">
            {game.category} · {game.year}
          </span>
          <h2>{game.title}</h2>
          <p className="description">{game.description}</p>

          <div className="game-stats">
            <div className="stat">
              <Trophy size={18} /> <span>Nota: {game.rating}</span>
            </div>
            <div className="stat">
              <Users size={18} /> <span>{game.players}</span>
            </div>
            <div className="stat">
              <Clock size={18} /> <span>Média: {game.hours}</span>
            </div>
          </div>

          <button
            type="button"
            className="start-game-btn"
            onClick={() => onStartGame(game)}
          >
            INICIAR JOGADA
          </button>
        </div>
      </div>
    </div>
  );
}
