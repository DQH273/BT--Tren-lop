import Gallery from "./components/Gallery";
import {Profile, Profile2} from './components/Gallery';
// import ViDU1 from "./components/ViDU1";
// import ViDu2 from "./ViDu2";
import Header from "./components/Header";
import Bai2 from "./components/Bai2";
import { Container } from "react-bootstrap";
function App() {
  return (
    <>
    {/* <ViDU1/>
    <hr/>
    <ViDu2/> */}
    {/* <Gallery/>
    <Profile2 /> */}
    <Container>
      <Header/>
      <Bai2/>
    </Container>
    </>
  );
}

export default App;
