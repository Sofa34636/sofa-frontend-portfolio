import {Header} from "./layout/header/header";
import {Main} from "./sections/main/Main";
import {Skills} from "./sections/skills/Skills";
import {Works} from "./sections/works/Works";
import {Footer} from "./layout/footer/Footer";
import {Languages} from "./sections/languages/Languages";
import {Training} from "./sections/training/Training";
import {Contacts} from "./sections/contact/Contact";
import {Particle} from "./components/Particle.tsx";
import {GoTopBtn} from "./components/GoTopBtn.tsx";

function App() {
    return (
        <div className="App">
            <Particle/>
            <Header/>
            <Main/>
            <Training/>
            <Languages/>
            <Skills/>
            <Works/>
            {/*<Testimony/>*/}
            <Contacts/>
            <Footer/>
            <GoTopBtn/>
        </div>
    );
}

export default App;
