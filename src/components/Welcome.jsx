import Alert from "react-bootstrap/Alert";
import Container from "react-bootstrap/Container";

const Welcome = function () {
  return (
    <>
      <Container>
        <Alert variant="secondary">
          <h1>Benvenuti in EpiBooks!</h1>
          <p>Il tuo negozio di libri digitale preferito.</p>
        </Alert>
      </Container>
    </>
  );
};

export default Welcome;
