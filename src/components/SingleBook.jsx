import { Component } from "react";
import { Card, Col } from "react-bootstrap";

class SingleBook extends Component {
  state = {
    selected: false,
  };

  render() {
    const { book } = this.props;
    return (
      <Col xs={12} md={4} lg={3}>
        <Card
          className="h-100 mb-3 shadow-sm"
          style={{
            border: this.state.selected ? "3px solid red" : "none",
            cursor: "pointer",
          }}
          onClick={() => this.setState({ selected: !this.state.selected })}
        >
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
    );
  }
}

export default SingleBook;
