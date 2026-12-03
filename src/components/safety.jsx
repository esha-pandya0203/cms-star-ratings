import { TableauViz } from '@tableau/embedding-api-react'

export default function Safety() {
    return (
        <div className='safety-container'>
            <h1 className='section-header'>High Rated Hospitals Don't Always Guarantee Safety</h1>
            <p className='content'>
                CMS is placing an extra emphasis on the Safety of Care measure group 
                when calculating overall hospital quality star ratings. 
                In 2026, hospitals in the lowest performing 25 percent in this measure 
                group can only earn a maximum of 4 out of 5 starts. Beginning in 2027, 
                hospitals in the lowest quartile of the Safety of Care measure group 
                will have its overall star rating reduced by 1 star for initial ratings 
                of 2-5 stars.
            </p>

            <div className='safety-policy'>
                <div className='policy-item'>
                    <h2 className='policy-year'>2026</h2>
                    <p className='content'>
                        Hospitals in the lowest-performing quartile of the Safety of Care measure group 
                        can receive a maximum of four stars. 
                    </p>
                </div>

                <div className='policy-item'>
                    <h2 className='policy-year'>2027</h2>
                    <p className='content'>
                        Hospitals in the lowest-performing quartile will have their overall rating 
                        reduced by one star, with a minimum rating of one star (a hospital cannot 
                        be rated zero stars). 
                    </p>
                </div>
            </div>

            <p className='source-caption'>
                Applies to hospitals assessed on at least three safety measures.
                {' '}Source: {' '}
                <a
                    href='https://www.cms.gov/newsroom/fact-sheets/calendar-year-2026-hospital-outpatient-prospective-payment-system-opps-ambulatory-surgical-center'
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    CMS CY 2026 Final Rule
                </a>
            </p>

            <div className='safety-content'>

                <div className='safety-stat'>

                    <div className='safety-percentage'>
                        9.7%
                    </div>

                    <h2 className='safety-stat-title'>
                        Nearly 1 in 10
                    </h2>

                    <p className='content'>
                        four- and five-star Pennsylvania hospitals
                        with available safety data had at least one
                        safety measure worse than the national
                        benchmark.
                    </p>

                    <p className='safety-count'>
                        7 out of 72 hospitals
                    </p>

                </div>

                <div className='safety-graph'>
                    <TableauViz
                        src="https://public.tableau.com/views/AHighlyRatedHospitalcanstillFailtoMeetSafetyBenchmarks/Dashboard1"
                        width="100%"
                        height="700px"
                        device="desktop"
                        hideTabs
                        toolbar="hidden"
                        className='distribution-graph'
                    />

                    <p className='source-caption'>
                        Source: {' '}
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

            <p className='content'>
                In the visualization above, we can see that a high rating alone does not 
                determine the safety of a hospital. 11.32% of hospitals with a 4-star 
                rating have at least 1 safety measure scoring below the CMS benchmark, 
                and 5.26% of 5 star rated hospitals do as well.
            </p>

            <h3>Revising UPMC Presbyterian Shadyside:</h3>

            <p className='content'>
                Despite receiving a 4 star overall rating, UPMC Presbyterian Shadyside 
                reported at least one safety measure performing worse than the national 
                benchmark. 
            </p>

            <p className='content'>
                This does not necessarily mean that the hospital is unsafe, but 
                it shows why you should take a closer look at the makeup of the rating 
                instead of relying only on the overall score. 
            </p>

            <div className='intro-transition'>
                <p className='transition-text'>
                    The limitations of hospital quality ratings include missing information, reporting periods, and differences in patients' healthcare needs.
                </p>

                <h2 className='section-question'>
                    Pause: Do you understand the limitations of the hospital quality star ratings? 
                </h2>
            </div>
        </div>
    )
}