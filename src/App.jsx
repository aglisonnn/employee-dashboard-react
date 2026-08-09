import './App.css'

function TituloLogin({texto}){
  return(
    <h1>{texto}</h1>
  );
}
// o id conecta o label ao input, permitindo focar o campo ao clicar no rótulo.
function CampoLogin({id,rotulo, tipo}){
  return(
    <div>
    <label htmlFor={id}>{rotulo}</label>
    <input type={tipo} id={id}  />
    </div>
  );
}

function App() {

  return (
    <main>

      <TituloLogin texto="Login"/>
      <CampoLogin id="email" tipo="email" rotulo="Email"/>
      <CampoLogin id="senha" tipo="password" rotulo="Senha"/>

    </main>
  )
}

export default App
