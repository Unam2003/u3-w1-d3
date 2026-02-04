import { Container, Row } from "react-bootstrap";
import SingleBook from "./SingleBook";

const BookList = ({ books }) => {
  return (
    <Container>
      <Row className="justify-content-center mt-3 g-3">
        {books.map((b) => (
          <SingleBook key={b.asin} book={b} />
        ))}
      </Row>
    </Container>
  );
};

export default BookList;
