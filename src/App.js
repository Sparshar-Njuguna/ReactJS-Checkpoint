import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Container, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">My React Checkpoint</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4 text-center">
          <h1>Welcome to My First React App</h1>
          <p className="text-muted">Powered by React and Bootstrap 💥</p>
        </Container>

        {/* Cards */}
        <Container className="mt-5">
          <Row>
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180" />
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>This is the first card. React is kinda magical, huh?</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180" />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>Bootstrap makes styling a breeze. No stress, just flex.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180" />
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>You're officially a React dev now. Celebrate that win! 🎉</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
