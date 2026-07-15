// import Navbar from "./Navbar/Navbar"

import { Route, Routes } from "react-router-dom"
import Navbar from "./Navbar/Navbar"
import Topnavbar from "./Navbar/TopNavbar"
import Home from "./Pages/Home"
import FooterBIFF from "./Sections/FooterBIFF"
// import OdiaCinemaPanorama from "./Pages/Odiacinemapano"
import AIFilmFestival from "./Pages/AIFilmFestival"
import InternationalCompetition from "./Pages/InternationalCompetition"
import SpecialScreening from "./Pages/SpecialScreening"
import UnheardIndia from "./Pages/UnheardIndia"
import GeneralGuideline from "./Pages/GeneralGuideline"
import Archive from "./Pages/Archive"
import GuideLines from "./Pages/GuideLines"
import LogoDescription from "./Pages/LogoDescription"
import SubmissionForm from "./Pages/SubmissionForm"
import TermsandCondition from "./Pages/TermsandCondition"
import Odiacinema from "./Pages/Odiacinema"
import Theme from "./Pages/Theme"
import DatesVenueSection from "./Sections/DatesVenueSection"
import Jury from "./Pages/Jury"
import Official from "./Pages/Official"
import NationalCompetition from "./Pages/NationalCompetition"
import InternationalAi from "./Pages/InternationalAi"
import WomenDirector from "./Pages/WomenDirector"
import ShortFilm from "./Pages/ShortFilm"
import Tribal from "./Pages/Tribal"
import ChildrensFilm from "./Pages/ChildrensFilm"
import Heritage from "./Pages/Heritage"
import Unregistered from "./Pages/Unregistered"
import EarthAndEnvironment from "./Pages/EarthAndEnvironment"
import Retrospectives from "./Pages/Retrospectives"
import AboutPage from "./Pages/AboutPage"
import Contact from "./Sections/Contact"
import Awards from "./Pages/Awards"
import Schedule from "./Pages/Schedule"
import DelegateRegistration from "./Pages/DelegateRegistration"
import OurMembers from "./Pages/OurMembers"
import FloatingPaymentButton from "./Components/FloatingPaymentButton"


function App() {
  
  return (
    <>
    {/* <Topnavbar/> */}
<Navbar/>
<Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/aboutpage" element={<AboutPage/>} />
    <Route path="/contact" element={<Contact/>} />
    <Route path="/odiacinema" element={<Odiacinema/>} />
    <Route path="/aifilm" element={<AIFilmFestival/>} />
    <Route path="/internationalCompetition" element={<InternationalCompetition/>}/>
    <Route path="/nationalCompetition" element={<NationalCompetition/>}/>
    <Route path="/internationalAi" element={<InternationalAi/>}/>
    <Route path="/odiaPanorama" element={<Odiacinema/>}/>
    <Route path="/WomenDirector" element={<WomenDirector/>}/>
    <Route path="/shortFilm" element={<ShortFilm/>}/>
    <Route path="/tribal" element={<Tribal/>}/>
    <Route path="/childrens" element={<ChildrensFilm/>}/>
    <Route path="/heritage" element={<Heritage/>}/>
    <Route path="/specialscreening" element={<SpecialScreening/>}/>
    <Route path="/unregistered" element={<Unregistered/>}/>
    <Route path="/earthAndEnvironment" element={<EarthAndEnvironment/>}/>
    <Route path="/retrospectives" element={<Retrospectives/>}/>
    <Route path="/unheardindia" element={<UnheardIndia/>}/>
    <Route path="/generalguideline" element={<GeneralGuideline/>}/>
    <Route path="/archive" element={<Archive/>}/>
    <Route path="/guidelines" element={<GuideLines/>}/>
    <Route path="/submission-guidelines" element={<SubmissionForm/>}/>
    <Route path="/termsandcondition" element={<TermsandCondition/>}/>
    <Route path="/logoDescription" element={<LogoDescription/>}/>
    <Route path="/theme" element={<Theme/>}/>
    <Route path="/dates" element={<DatesVenueSection/>}/>
    <Route path="/jury" element={<Jury/>}/>
    <Route path="/official" element={<Official/>}/>
    <Route path="/awards" element={<Awards/>}/>
    <Route path="/schedule" element={<Schedule/>}/>
    <Route path="/delegate-registration" element={<DelegateRegistration/>}/>
    <Route path="/our-members" element={<OurMembers/>}/>
    
</Routes>
<FloatingPaymentButton/>
   <FooterBIFF/>

     
    </>
  )
}

export default App
