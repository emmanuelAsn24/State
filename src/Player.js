import React from 'react';
import Card from 'react-bootstrap/Card';
import PropTypes from 'prop-types';

const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image
}) => {
  const cardStyle = {
    width: '18rem',
    margin: '15px',
    display: 'inline-block',
    borderRadius: '12px',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #D4AF37 0%, #F8E473 60%, #D4AF37 100%)', // gold-tone gradient
    color: '#1E1E1E',
    boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
    border: '2px solid rgba(255,255,255,0.6)',
    position: 'relative',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer'
  };

  const overlayStyle = {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    background: 'radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 70%)',
    mixBlendMode: 'overlay'
  };

  const imgStyle = {
    height: '400px',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.3s ease'
  };

  const bodyStyle = {
    background: 'rgba(255,255,255,0.9)',
    padding: '12px',
    textAlign: 'center'
  };

  const handleMouseEnter = e => {
    e.currentTarget.style.transform = 'scale(1.06)';
    e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.6)';
  };

  const handleMouseLeave = e => {
    e.currentTarget.style.transform = 'scale(1)';
    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.4)';
  };

  return (
    <Card
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div style={overlayStyle} />
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={imgStyle}
      />
      <Card.Body style={bodyStyle}>
        <Card.Title style={{ fontSize: '1.4rem', fontWeight: '700', letterSpacing: '1px' }}>
          {name}
        </Card.Title>
        <Card.Text style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
          <strong>Team:</strong> {team}<br/>
          <strong>Nationality:</strong> {nationality}<br/>
          <strong>No.:</strong> {jerseyNumber}<br/>
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.number,
  age: PropTypes.number,
  image: PropTypes.string,
};


export default Player;
