import React from "react";
import { Navbar, Nav, Container, Card, Button } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">Mon Projet React</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#">Accueil</Nav.Link>
              <Nav.Link href="#">Services</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Header */}
        <Container className="mt-4">
          <h1 className="text-center">Bienvenue sur mon application React</h1>
        </Container>

        {/* Cards */}
        <Container className="d-flex justify-content-around mt-4">
          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Carte 1</Card.Title>
              <Card.Text>
                Ceci est la première carte.
              </Card.Text>
              <Button variant="primary">Voir plus</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Carte 2</Card.Title>
              <Card.Text>
                Ceci est la deuxième carte.
              </Card.Text>
              <Button variant="success">Voir plus</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Carte 3</Card.Title>
              <Card.Text>
                Ceci est la troisième carte.
              </Card.Text>
              <Button variant="warning">Voir plus</Button>
            </Card.Body>
          </Card>
        </Container>

      </div>
    </>
  );
}

export default App;