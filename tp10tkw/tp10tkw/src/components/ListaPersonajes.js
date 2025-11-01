import { useEffect, useState } from 'react';
import { Grid, Card, Image, Loader, Message } from 'semantic-ui-react';

function ListaPersonajes({ alSeleccionar }) {
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let sigueMontado = true;
    async function traerPersonajes() {
      try {
        setCargando(true);
        const respuesta = await fetch('https://rickandmortyapi.com/api/character');
        if (!respuesta.ok) {
          throw new Error('Error al cargar personajes');
        }
        const datos = await respuesta.json();
        if (sigueMontado) setPersonajes(datos.results || []);
      } catch (err) {
        if (sigueMontado) setError(err.message || 'Error desconocido');
      } finally {
        if (sigueMontado) setCargando(false);
      }
    }
    traerPersonajes();
    return () => {
      sigueMontado = false;
    };
  }, []);

  if (cargando) return <Loader active inline="centered" content="Cargando personajes..." />;
  if (error) return <Message negative content={error} />;

  return (
    <Grid doubling stackable columns={4}>
      {personajes.map((personaje) => (
        <Grid.Column key={personaje.id}>
          <Card onClick={() => alSeleccionar(personaje)} link>
            <Image src={personaje.image} wrapped ui={false} alt={personaje.name} />
            <Card.Content>
              <Card.Header>{personaje.name}</Card.Header>
              <Card.Meta>{personaje.status} — {personaje.species}</Card.Meta>
              <Card.Description>Origen: {personaje.origin?.name}</Card.Description>
            </Card.Content>
          </Card>
        </Grid.Column>
      ))}
    </Grid>
  );
}

export default ListaPersonajes;


