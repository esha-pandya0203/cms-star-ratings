import { TableauViz } from '@tableau/embedding-api-react'

export default function Safety() {
    return (
        <div className='safety-container'>
            <h1 className='section-header'>Highly Rated Hospitals Don't Always Guarantee Safety</h1>
            <p className='content'>
                Patient safety is an important part of hospital quality. However, strong 
                performance in other areas can sometimes overshadow weaknesses in safety. 
                To address this issue, CMS is placing an extra emphasis on patient safety 
                when assigning overall hospital quality star ratings. 
            </p>

            <div className='safety-policy'>
                <div className='policy-item'>
                    <h2 className='policy-year'>2026</h2>
                    <p className='content'>
                        Hospitals in the bottom 25% for overall safety 
                        can receive a maximum of four stars. 
                    </p>
                </div>

                <div className='policy-item'>
                    <h2 className='policy-year'>2027</h2>
                    <p className='content'>
                        Hospitals in the bottom 25% for overall safety will lose 
                        one star from their overall rating, with a minimum rating of one star (a hospital cannot 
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

                    <p className='content'>
                        A national benchmark is a reference point used to evaluate hospital 
                        performance. For example, hospitals may be compared with a national 
                        reference level for certain healthcare-associated infections. 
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
                Even among highly rated hospitals, some performed worse than the national benchmark 
                on individual safety measures. This was observed among both four-star and five-star hospitals.
                This does not mean that these hospitals are necessarily unsafe. Rather, it shows that a 
                high overall rating can coexist with weaker performance in specific areas of patient safety. 
            </p>

            <div className='intro-transition'>
                <p className='transition-text'>
                    The limitations of hospital quality ratings include missing information, reporting periods, and differences in patients' healthcare needs.
                </p>

                <h2 className='section-question'>
                    How can you use this information to make a more informed decision? 
                </h2>
            </div>
        </div>
    )
}