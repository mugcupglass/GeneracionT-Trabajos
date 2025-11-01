import { useState } from 'react';
import 'semantic-ui-css/semantic.min.css';
import { Container, Header, Button } from 'semantic-ui-react';
import ListaPersonajes from './components/ListaPersonajes';
import DetallePersonaje from './components/DetallePersonaje';

function App() {
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null);

  return (
    <Container style={{ marginTop: 24, marginBottom: 24 }}>
      <Header as="h1" textAlign="center">Rick and Morty</Header>

      {personajeSeleccionado ? (
        <>
          <Button basic icon="arrow left" content="Volver al listado" onClick={() => setPersonajeSeleccionado(null)} />
          <DetallePersonaje personaje={personajeSeleccionado} />
        </>
      ) : (
        <ListaPersonajes alSeleccionar={setPersonajeSeleccionado} />
      )}
    </Container>
  );
}

export default App;
