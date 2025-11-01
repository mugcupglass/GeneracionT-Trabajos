import { Segment, Header, Image, List, Label } from 'semantic-ui-react';

function DetallePersonaje({ personaje }) {
  if (!personaje) return null;
  return (
    <Segment raised>
      <Header as="h2">
        <Image circular src={personaje.image} alt={personaje.name} />
        <Header.Content style={{ marginLeft: 12 }}>
          {personaje.name}
          <Header.Subheader>
            <Label color={personaje.status === 'Alive' ? 'green' : personaje.status === 'Dead' ? 'red' : 'grey'} basic>
              {personaje.status}
            </Label>{' '}
            {personaje.species}
          </Header.Subheader>
        </Header.Content>
      </Header>
      <List relaxed>
        <List.Item>
          <List.Header>Género</List.Header>
          {personaje.gender}
        </List.Item>
        <List.Item>
          <List.Header>Origen</List.Header>
          {personaje.origin?.name}
        </List.Item>
        <List.Item>
          <List.Header>Ubicación</List.Header>
          {personaje.location?.name}
        </List.Item>
        <List.Item>
          <List.Header>Episodios</List.Header>
          {personaje.episode?.length}
        </List.Item>
      </List>
    </Segment>
  );
}

export default DetallePersonaje;


