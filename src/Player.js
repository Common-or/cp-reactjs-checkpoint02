import { Card } from 'react-bootstrap';
import placeholderImage from './assets/player-placeholder.svg';

// Default values for every player attribute.
// Destructuring defaults are used because React 19 ignores defaultProps
// on function components.
const defaultPlayer = {
  name: 'Unknown Player',
  team: 'Free Agent',
  nationality: 'Unknown',
  jerseyNumber: 0,
  age: 0,
  image: placeholderImage,
};

const styles = {
  card: {
    maxWidth: '22rem',
    margin: '0 auto',
    border: '1px solid #dee2e6',
  },
  image: {
    height: '270px',
    objectFit: 'cover',
    objectPosition: 'center top',
  },
};

const handleImageError = (event) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = placeholderImage;
};

const Player = ({
  name = defaultPlayer.name,
  team = defaultPlayer.team,
  nationality = defaultPlayer.nationality,
  jerseyNumber = defaultPlayer.jerseyNumber,
  age = defaultPlayer.age,
  image = defaultPlayer.image,
}) => {
  return (
    <Card className="h-100 shadow-sm" style={styles.card}>
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={styles.image}
        onError={handleImageError}
      />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Subtitle className="mb-3 text-muted">{team}</Card.Subtitle>
        <Card.Text>
          <strong>Nationality:</strong> {nationality}
          <br />
          <strong>Jersey Number:</strong> {jerseyNumber}
          <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
