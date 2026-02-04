import { Container, Row, Col } from "react-bootstrap";

const MyFooter = () => {
  return (
    <footer className="bg-dark text-white mt-5 p-3">
      <Container>
        <Row>
          <Col xs={6}>
            <h5>EpiBooks S.r.l</h5>
          </Col>
          <Col xs={6} className="text-end">
            <p>&copy; {new Date().getFullYear()}</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default MyFooter;
