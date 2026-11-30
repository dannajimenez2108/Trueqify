export default function Boton({
  children,
  onClick,
  tipo = 'principal',
  submit = false,
  disabled = false,
}) {
  return (
    <button
      type={submit ? 'submit' : 'button'}
      className={`boton boton-${tipo}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
