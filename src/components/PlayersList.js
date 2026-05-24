import React, { useState } from "react";

import players from "../data/players";
import Player from "./Player";

import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";

// Composant principal
const PlayersList = () => {
  // Etat pour la recherche
  const [search, setSearch] = useState("");

  // Etat pour le filtre club
  const [clubFilter, setClubFilter] = useState("");

  // Filtrage dynamique
  const filteredPlayers = players.filter((player) => {
    return (
      player.name
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      player.team
        .toLowerCase()
        .includes(clubFilter.toLowerCase())
    );
  });

  return (
    <Container fluid>
      {/* Barre de recherche */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* Recherche */}
        <Form.Control
          type="text"
          placeholder="Rechercher un joueur..."
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            maxWidth: "300px",
            background: "#111",
            color: "white",
            border: "1px solid red",
            padding: "12px",
          }}
        />

        {/* Filtre club */}
        <Form.Control
          type="text"
          placeholder="Filtrer par club..."
          onChange={(e) =>
            setClubFilter(e.target.value)
          }
          style={{
            maxWidth: "300px",
            background: "#111",
            color: "white",
            border: "1px solid red",
            padding: "12px",
          }}
        />
      </div>

      {/* Affichage des cartes */}
      <Row className="g-4 justify-content-center">
        {filteredPlayers.map((player, index) => (
          <Col
            key={index}
            xs={12}
            sm={6}
            md={4}
            lg={3}
            className="d-flex justify-content-center"
          >
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;