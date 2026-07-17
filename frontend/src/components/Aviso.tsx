interface AvisoProps {
  tipo: "erro" | "sucesso";
  mensagem: string;
  onFechar?: () => void;
}

export function Aviso({ tipo, mensagem, onFechar }: AvisoProps) {
  return (
    <div className={`aviso aviso--${tipo}`} role="alert">
      <span>{mensagem}</span>
      {onFechar && (
        <button type="button" className="aviso__fechar" onClick={onFechar} aria-label="Fechar aviso">
          ×
        </button>
      )}
    </div>
  );
}