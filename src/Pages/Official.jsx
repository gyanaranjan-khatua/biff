import React from 'react'
import AwardsAndCompetitions from '../Sections/AwardsAndCompetitions'
import AwardForAiCinema from '../Sections/AwardForAiCinema'
import InternationalCompetition from './InternationalCompetition'
import IndianPanorama from '../Sections/IndianPanorama'
import ShortFilms from '../Sections/ShortFIlms'
import Odiacinema from './Odiacinema'

function Official() {
  return (
<>
<AwardsAndCompetitions/>

<InternationalCompetition/>
<IndianPanorama/>
<Odiacinema/>
<AwardForAiCinema/>
<ShortFilms/>
</>
  )
}

export default Official