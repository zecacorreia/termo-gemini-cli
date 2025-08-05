type HowToPlayModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function HowToPlayModal({ isOpen, onClose }: HowToPlayModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Como Jogar</h2>
        <p>Adivinhe a palavra em 6 tentativas.</p>
        <p>Cada tentativa deve ser uma palavra válida de 5 letras.</p>
        <p>Após cada tentativa, a cor das letras mudará para indicar o quão perto você está da palavra correta.</p>

        <div className="example-grid">
          <div className="row">
            <div className="tile correct">T</div>
            <div className="tile">E</div>
            <div className="tile">R</div>
            <div className="tile">M</div>
            <div className="tile">O</div>
          </div>
          <p>A letra T está na palavra e na posição correta.</p>

          <div className="row">
            <div className="tile">P</div>
            <div className="tile present">A</div>
            <div className="tile">Z</div>
            <div className="tile">E</div>
            <div className="tile">S</div>
          </div>
          <p>A letra A está na palavra, mas na posição errada.</p>

          <div className="row">
            <div className="tile">F</div>
            <div className="tile">O</div>
            <div className="tile absent">R</div>
            <div className="tile">T</div>
            <div className="tile">E</div>
          </div>
          <p>A letra R não está na palavra em nenhuma posição.</p>
        </div>

        <button onClick={onClose} className="close-modal-button">Fechar</button>
      </div>
    </div>
  );
}
