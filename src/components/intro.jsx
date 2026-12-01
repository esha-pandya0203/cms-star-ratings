import { TableauViz } from '@tableau/embedding-api-react'

export default function Intro() {
    return (
        <>
            <div className='intro' id='intro'>
                <h1 className='section-header'>Understanding Hospital Star Ratings</h1>
                <div className='intro-content'>
                    <div className='intro-text'>
                        <p className='content'>
                            The Centers for Medicare & Medicaid Services (CMS) 
                            assigns hospitals an overall star rating based on five 
                            categories of healthcare quality measures.
                        </p>
                        <p className='content'>
                            Star ratings are useful to patients to evaluate hospital options 
                            and make informed choices about their place of care. A hospital's overall 
                            star rating is a useful starting point for comparing hospitals, but patients 
                            should also consider individual performance measures, their personal healthcare 
                            needs, and other personal factors before choosing where to receive care.
                        </p>
                    </div>
                    <div className='intro-graph'>
                        <TableauViz
                            src="https://public.tableau.com/views/MoreThanHalfofPennsylvaniasRatedHospitalsEarnFourorFiveStars/Dashboard1?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link"
                            width="100%"
                            height="350px"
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
                        <strong>56.15%</strong> of Pennsylvania's rated hospitals earn four or five stars. 
                    </p>
                    <h2 className='section-question'>
                        But what does a high star rating actually tell you about your care?
                    </h2>
                </div>
            </div>
        </>
    )
} 