import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import MyNav from "./components/MyNav";
import Welcome from "./components/Welcome";
import MyFooter from "./components/MyFooter";
import BookList from "./components/BookList";
import books from "./data/horror.json";

function App() {
  return (
    <>
      <MyNav title="EpiBooks" />
      <Welcome />
      <BookList books={books} />
      <MyFooter />
    </>
  );
}

export default App;
