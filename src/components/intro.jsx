import { TableauViz } from '@tableau/embedding-api-react'

export default function Intro() {
    return (
        <>
            <div className='intro' id='intro'>
                <h1 className='section-header'>Understanding Hospital Star Ratings</h1>
                <div className='intro-content'>
                    <div className='intro-text'>
                        <p className='content'>
                            The Centers for Medicare & Medicaid Services (CMS), a U.S. government agency, 
                            evaluates hospital quality and assigns elibile hospitals an overall rating 
                            on a scale of 1 to 5 stars. More stars generally indicates better overall performance 
                            on the quality measures used by CMS.  
                        </p>
                        <p className='content'>
                            Unlike online reviews, these ratings are based on several aspects of hospital care, 
                            including patient outcomes, safety, and patients' experiences. 
                        </p>
                        <p className='content'>
                            Star ratings can help you compare hospitals when deciding where to receive care. 
                            However, a hospital's overall rating does not tell you everything about the care 
                            you might receive. Your healthcare needs, insurance coverage, and the hospital's 
                            performance in specific areas are also important. 
                        </p>
                    </div>
                    <div className='intro-graph'>
                        <TableauViz
                            src="https://public.tableau.com/views/MoreThanHalfofPennsylvaniasRatedHospitalsEarnFourorFiveStars/Dashboard1?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link"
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
                                CMS Hospital General Information
                            </a>
                        </p>
                    </div>
                </div>
                <div className='intro-transition'>
                    <p className='transition-text'>
                        <strong>56%</strong> of Pennsylvania's rated hospitals earn four or five stars. 
                    </p>
                    <h2 className='section-question'>
                        But what does a high star rating actually tell you about your care?
                    </h2>
                </div>
            </div>
        </>
    )
} 