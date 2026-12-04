import { TableauViz } from '@tableau/embedding-api-react'

export default function Comparison() {
    return (
        <div className='comparison-container'>
            <h1 className='section-header'>Two Hospitals with the Same rating: Are They Actually the Same?</h1>
            <p className='content'>
                The overall star rating groups hospitals together that may have different underlying factors. 
                Two hospitals can earn the same overall star rating while performing differently in 
                individual areas of care. 
            </p>

            <p className='content'>
                Imagine you live in Allegheny County, and you want to ensure you receive the best care possible. 
                Looking at the hospitals in your insurance network, you find two hospitals that both received a 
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

            <p className='content'>
                Each score in the graph compares a hospital's performance on selected quality measures with other related 
                Pennsylvania hospitals. The higher the score, the better the hospital performance in that category. 
            </p>

            <h3>Understanding the difference between two similarly performing hospitals:</h3>

            <p className='content'>
                Although both hospitals receive four stars, their performance profiles tell different stories. 
                We can see that Allegheny Valley Hospital scored higher in Safety and Timely & Effective Care, 
                while UPMC Presbyterian Shadyside scored higher for the Mortality, Readmission, and Patient Experience measures. 
            </p>

            <p className='content'>
                Depending on your personal healthcare needs, you may prioritize certain quality measures over others. 
                Examining these measures more closely can help you make a more informed decision about where to receive care. 
                Looking beyond the overall rating can help you identify questions to ask your healthcare provider before 
                deciding where to receie care. 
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