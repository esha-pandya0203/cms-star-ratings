import { TableauViz } from '@tableau/embedding-api-react'

export default function Explorer() {
    return (
        <div className='call-to-action-container'>
            <h1 className='section-header'>How can you make an informed decision?</h1>
             <p className='content'>
                Choosing a hospital involves more than comparing 
                star ratings. Consider these three steps when 
                deciding where to receive care.
            </p>

            <ol className='action-list'>
                <li><strong>Check Your Coverage:</strong> Identify hospitals within your insurance network and confirm coverage for the services you need.</li>
                <li><strong>Compare Hospitals:</strong> Explore the Pennsylvania hospitals below to understand how their performance differs across the five areas of healthcare quality.</li>
                <li><strong>Prioritize Your Needs:</strong> Consider the quality measures that matter the most to you, alongside your personal healthcare needs and other factors.</li>
            </ol>

            <p className='content'>
                Select two hospitals using the dropdowns below to compare their performance across the five categories. 
                You can also use the map to discover hospitals in your area. Click on a hospital and select which hospital profile you would like to update. 
            </p>

            <div className='explorer-graph'>

                <h2 className='explorer-header'>
                    Explore Pennsylvania's Hospitals
                </h2>

                <p className='content'>
                    Select two hospitals using the dropdowns below to compare their quality profiles.
                </p>

                <div className='explorer-dashboard'>
                    <TableauViz
                        src="https://public.tableau.com/shared/PWXHKCH7G"
                        width="100%"
                        height="900px"
                        device="desktop"
                        hideTabs
                        toolbar="hidden"
                        className='distribution-graph'
                    />
                </div>

                <p className='source-caption'>
                    Source: {' '}
                    <a
                        href="https://data.cms.gov/provider-data/topics/hospitals"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        CMS Hospital Quality Data
                    </a>
                </p>

                <p className='source-caption'>
                    Scores represent average percentile-based performance on selected quality measures 
                    relative to rated Pennsylvania acute-care hospitals. Higher scores indicate better 
                    relative performance. The number of available measures may vary by hospital. These scores 
                    are not official CMS measure group ratings.
                </p>
            </div>

            <div className='intro-transition explorer-conclusion'>
                <p className='transition-text'>
                    A hospital's overall star rating is a useful starting point, not a complete picture of healthcare quality. 
                </p>

                <h2 className='section-question'>
                    Choose care that matters to you!
                </h2>
            </div>
        </div>
    )
}