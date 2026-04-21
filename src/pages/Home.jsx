import React from 'react'
import Hero from '../components/Hero'
import WhyChooseUs from '../components/WhyChooseUs'
import OurPartner from '../components/OurPartner'
import OurServices from '../components/OurServices'
import Industries from '../components/Industries'
import FadeInSection from "../components/FadeInSection";

const Home = () => {
  return (
    <div className="text-2xl font-bold ">
      <FadeInSection>
        <Hero/>
        </FadeInSection>

        <FadeInSection>
        <OurServices/>
        </FadeInSection>

        <FadeInSection>
        <OurPartner/>
        </FadeInSection>

        <FadeInSection>
        <WhyChooseUs/>
        </FadeInSection>

        <FadeInSection>
        <Industries/>
        </FadeInSection>
    </div>
  )
}

export default Home