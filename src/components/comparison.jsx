import { TableauViz } from '@tableau/embedding-api-react'

export default function Comparison() {
    return (
        <div className='comparison-container'>
            <h1 className='section-header'>Two Hospitals with the Same rating: Are They Actually the Same?</h1>
            <p className='content'>
                The overall star rating groups hospitals together thay may have different underlying factors. 
            </p>

            <p className='content'>
                As a patient living in Allegheny County, you want to ensure you receive the best care possible. 
                Looking at the hospitals in your insurance network, you find two hospitals that both recieved a 
                4-star quality rating: Allegheny Valley Hospital and UPMC Presbyterian Shadyside. 
            </p>

            <p className='content'>
                This seems reassuring, but how do you know which one suits your needs more? 
            </p>

            <div className='comparison-graph'>
                <TableauViz
                    src="https://public.tableau.com/views/TwoHospitalsSameScoreDifferentStrengths/Dashboard1"
                    width="100%"
                    height="500px"
                    device="desktop"
                    hideTabs
                    toolbar='hidden'
                    className='distribution-graph'
                />
                <p className='source-caption'>
                    Source: 
                    {' '}
                    <a
                        href="https://data.cms.gov/provider-data/dataset/xubh-q36u#data-table"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        CMS Hospital Quality Data
                    </a>
                </p>
            </div> 

            <h3>Understanding the difference between two similarly performing hospitals:</h3>

            <p className='content'>
                Here, we take a closer look into the individual measure group performance for each hospital for direct comparison. 
                We can see that Allegheny Valley Hospital scored higher in Safety and Timely & Effective Care, 
                while UPMC Presbyterian Shadyside scored higher for the Mortality, Readmission, and Patient Experience measures. 
            </p>

            <p className='content'>
                Depending on your personal healthcare needs, you may prioritize certain quality measures over others. 
                Examining these measures more closely can help you make a more informed decision about where to receive care. 
            </p>

            <div className='intro-transition'>
                <p className='transition-text'>
                    Some hospitals may receive the same CMS star rating, but the overall composition of those scores can differ greatly. 
                </p>

                <h2 className='section-question'>
                    Can a hospital with a low safety rating still achieve a high score? 
                </h2>
            </div>
        </div>
    )
}