import React from 'react'
import HeroSection from '../Sections/HeroSection'
// import AboutUsSection from '../Sections/AboutUs'
import ContactPage from '../Sections/ContactSection'
// import OrganisationSection from '../Sections/OrganisationSection'
// import PurposeSection from '../Sections/PurposeSection'
// import DatesVenueSection from '../Sections/DatesVenueSection'
// import EligibilitySection from '../Sections/EligibilitySection'
// import SelectionJurySection from '../Sections/SelectionJurySection'
// import RegulationsSection from '../Sections/RegulationsSection'
import Program from '../Sections/Program'
import Partners from '../Sections/Partners'
import Media from '../Sections/Media'
import Delegates from '../Sections/Deligates'
import AboutSection from '../Sections/AboutUs'
import FAQSection from '../Sections/FaqSection'
import Bhubaneswar from '../Sections/Bhubaneswar'
import Mission from '../Sections/Mission'
import Vision from '../Sections/Vision'
import Contact from '../Sections/Contact'

function Home() {
  return (
    <>
    <HeroSection/>
    <AboutSection/>
    <Bhubaneswar/>
     <Vision/>
    <Mission/>
   
    {/* <Program/> */}
    {/* <ContactPage/> */}
    <FAQSection/>
    <Contact/>
    
    
    {/* <AboutUsSection/>
   
    <OrganisationSection/>
    <PurposeSection/>
    <DatesVenueSection/>
    <EligibilitySection/>
    <SelectionJurySection/>
    <RegulationsSection/>
    <ContactPage/> */}
    </>
  )
}

export default Home