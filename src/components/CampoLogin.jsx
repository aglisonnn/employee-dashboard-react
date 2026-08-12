function CampoLogin({ id, rotulo, tipo, valor, aoMudar }) {
  return (
    <div className="campo-login">
      <label htmlFor={id}>{rotulo}</label>
      <input
        type={tipo}
        id={id}
        name={id}
        value={valor}
        onChange={(event) => aoMudar(event.target.value)}
      />
    </div>
  );
}

export default CampoLogin
