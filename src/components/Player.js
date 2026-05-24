import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import PropTypes from "prop-types";

// Import animation
import { motion } from "framer-motion";

// Import des icônes
import {
  FaFutbol,
  FaFlag,
  FaTshirt,
  FaBirthdayCake,
} from "react-icons/fa";

// Composant Player
const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  rating,
  image,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.05,
        rotate: 1,
      }}
      transition={{
        duration: 0.5,
      }}
    >
      <Card
        style={{
          width: "18rem",

          background:
            "linear-gradient(145deg, rgba(15,23,42,0.95), rgba(49,46,129,0.95))",

          color: "white",

          borderRadius: "25px",

          overflow: "hidden",

          border: "1px solid rgba(255,255,255,0.15)",

          backdropFilter: "blur(10px)",

          boxShadow:
            "0 15px 35px rgba(0,0,0,0.5)",
        }}
      >
        {/* Image du joueur */}
        <div
          style={{
            overflow: "hidden",
          }}
        >
          <Card.Img
            variant="top"
            src={image}
            alt={name}
            style={{
              height: "320px",
              objectFit: "cover",
              transition: "0.4s",
            }}
          />
        </div>

        {/* Overlay lumineux */}
        <div
            style={{
                position: "absolute",
                top: "-50%",
                left: "-50%",
                width: "200%",
                height: "200%",

                background:
                "linear-gradient(120deg, transparent, rgba(255,0,0,0.15), transparent)",

                transform: "rotate(25deg)",

                animation: "shine 5s infinite",
            }}
        />

        <Card.Body>

            <div
                style={{
                    position: "absolute",
                    top: "15px",
                    right: "15px",

                    background:
                    "linear-gradient(to right, #ff0000, #7f0000)",

                    padding: "10px 15px",

                    borderRadius: "12px",

                    fontWeight: "bold",

                    fontSize: "1.2rem",

                    boxShadow:
                    "0 0 15px rgba(255,0,0,0.7)",
                }}
                >
                {rating}
            </div>

          {/* Nom */}
          <Card.Title
            style={{
              fontSize: "1.6rem",
              fontWeight: "700",
              color: "#facc15",
              textAlign: "center",
              marginBottom: "20px",
            }}
          >
            {name}
          </Card.Title>

          {/* Informations */}
          <Card.Text>
            <FaFutbol color="#60a5fa" />{" "}
            <strong>Club :</strong> {team}
          </Card.Text>

          <Card.Text>
            <FaFlag color="#34d399" />{" "}
            <strong>Nationalité :</strong>{" "}
            {nationality}
          </Card.Text>

          <Card.Text>
            <FaTshirt color="#f472b6" />{" "}
            <strong>Numéro :</strong> #
            {jerseyNumber}
          </Card.Text>

          <Card.Text>
            <FaBirthdayCake color="#f97316" />{" "}
            <strong>Âge :</strong> {age} ans
          </Card.Text>

          {/* Bouton */}
          <Button
            style={{
              width: "100%",
              border: "none",
              borderRadius: "12px",
              padding: "10px",

              background:
                "linear-gradient(to right, #2563eb, #7c3aed)",

              fontWeight: "bold",
            }}
          >
            Voir Profil
          </Button>
        </Card.Body>
      </Card>
    </motion.div>
  );
};

// Valeurs par défaut
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Club",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  rating: 80,
  image:
    "https://via.placeholder.com/300",
};

// Validation des props
Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.number,
  age: PropTypes.number,
  rating: PropTypes.number,
  image: PropTypes.string,
};

export default Player;