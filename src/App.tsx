import FormContato from './components/FormContato'
import ListaContatos from './containers/ListaContatos'
import EstiloGlobal, { Container, Titulo } from './styles'

function App() {
  return (
    <>
      <EstiloGlobal />
      <Container>
        <Titulo>Lista de Contatos</Titulo>
        <FormContato />
        <ListaContatos />
      </Container>
    </>
  )
}

export default App
