import { FaRegArrowAltCircleDown } from "react-icons/fa";
import Intro from "./intro";

export default function Header() {
    const scrollToIntro = (e) => {
        e.preventDefault(); 

        document.getElementById('intro')?.scrollIntoView({behavior: 'smooth'}); 
    }; 

    return (
        <>
            <section className='hero'>
                <div className='hero-content'>
                    <h1 className='title'>Hidden in the Stars:</h1>
                    <h4 className='subtitle'>Hospital Star Ratings Generalize Quality</h4>
                </div>

                <a 
                    href='#intro'
                    className='arrow-icon'
                    onClick={scrollToIntro}
                    aria-label='Scroll to Intro Section'
                >
                    <FaRegArrowAltCircleDown />
                </a>
            </section>
            <section id='intro' className='intro'>
                <Intro /> 
            </section>
        </>
    ); 
}