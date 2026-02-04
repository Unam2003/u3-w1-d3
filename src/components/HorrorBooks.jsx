import { Container, Row, Col, Card } from "react-bootstrap";
import books from "../data/horror.json";

const HorrorBooks = function () {
  return (
    <Container>
      <Row className="justify-content-center mt-3 g-3">
        {/* inizio card */}
        {books.map((book) => (
          <Col xs={12} md={4} lg={3} key={book.asin}>
            <Card className="h-100 mb-3 shadow">
              <Card.Img variant="top" src={book.img} />
              <Card.Body>
                <Card.Title>{book.title}</Card.Title>
                <Card.Text>
                  {book.category} - {book.price}€
                </Card.Text>
              </Card.Body>
            </Card>
            {/* fine card */}
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default HorrorBooks;
