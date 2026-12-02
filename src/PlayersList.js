import { Col, Container, Row } from 'react-bootstrap';
import Player from './Player';
import players from './players';

const PlayersList = () => {
  return (
    <Container className="py-5">
      <h1 className="text-center mb-2">FIFA Player Cards</h1>
      <p className="text-center text-muted mb-5">
        A simple collection of player cards built with React and React Bootstrap.
      </p>

      <Row className="g-4">
        {players.map((player) => (
          <Col key={player.name} xs={12} sm={6} lg={4}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;
