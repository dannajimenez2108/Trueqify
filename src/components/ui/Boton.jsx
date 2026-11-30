export default function Boton({ children, onClick, tipo = 'principal', submit = false }) {
  return (
    <button type={submit ? 'submit' : 'button'} className={`boton boton-${tipo}`} onClick={onClick}>
      {children}
    </button>
  );
}
