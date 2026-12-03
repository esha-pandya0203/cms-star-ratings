const references = [
    {
        title: 'Calendar Year 2026 Hospital Outpatient Prospective Payment System (OPPS) and Ambulatory Surgical Center Final Rule (CMS-1834-FC) | CMS',
        date: '2026, November 4',
        url: 'https://www.cms.gov/newsroom/fact-sheets/calendar-year-2026-hospital-outpatient-prospective-payment-system-opps-ambulatory-surgical-center'
    },
    {
        title: 'Complications and Deaths—Hospital | Provider Data Catalog',
        retrieved: 'December 2, 2026',
        url: 'https://data.cms.gov/provider-data/dataset/ynj2-r877#data-table'
    },
    {
        title: 'Find Healthcare Providers: Compare Care Near You | Medicare',
        retrieved: 'November 28, 2026',
        url: 'https://www.medicare.gov/care-compare/details/hospital/100314/view-all'
    },
    {
        title: 'Healthcare Associated Infections—Hospital | Provider Data Catalog',
        retrieved: 'December 2, 2026',
        url: 'https://data.cms.gov/provider-data/dataset/77hc-ibv8#data-table'
    },
    {
        title: 'Hospital Compare Overall Ratings Data Collection',
        retrieved: 'December 2, 2026',
        url: 'https://qualitynet.cms.gov/outpatient/public-reporting/overall-ratings/data-collection'
    },
    {
        title: 'Hospital Compare Overall Ratings Resources',
        retrieved: 'November 18, 2026',
        url: 'https://qualitynet.cms.gov/inpatient/public-reporting/overall-ratings/resources'
    },
    {
        title: 'Hospital General Information | Provider Data Catalog',
        retrieved: 'November 16, 2026',
        url: 'https://data.cms.gov/provider-data/dataset/xubh-q36u#data-table'
    },
    {
        title: 'Hospitals—Overall hospital quality star rating | Provider Data Catalog',
        retrieved: 'November 16, 2026',
        url: 'https://data.cms.gov/provider-data/topics/hospitals/overall-hospital-quality-star-rating/'
    },
    {
        title: 'Patient survey (HCAHPS)—Hospital | Provider Data Catalog',
        retrieved: 'December 2, 2026',
        url: 'https://data.cms.gov/provider-data/dataset/dgck-syfz#data-table'
    },
    {
        title: 'Photo by Jay Brand on Pexels',
        publisher: 'Pexels',
        retrieved: 'November 27, 2026',
        url: 'https://www.pexels.com/photo/upmc-building-framed-by-lush-greenery-32982364/'
    },
    {
        title: 'Timely and Effective Care—Hospital | Provider Data Catalog',
        retrieved: 'December 2, 2026',
        url: 'https://data.cms.gov/provider-data/dataset/yv7e-xc69#data-table'
    },
    {
        title: 'Unplanned Hospital Visits—Hospital | Provider Data Catalog',
        retrieved: 'December 2, 2026',
        url: 'https://data.cms.gov/provider-data/dataset/632h-zaca#data-table'
    },
    {
        title: 'What Are Healthcare Star Ratings?',
        publisher: 'PointClickCare',
        retrieved: 'November 16, 2026',
        url: 'https://pointclickcare.com/glossary/healthcare-star-ratings/'
    }
]

export default function Footer() {
    return (
        <footer className='references-container' id='references'>
            <h1 className='section-header'>
                References
            </h1>

            <div className='reference-list'>
                {references.map((ref) => (
                    <p
                        className='reference-entry'
                        key={ref.url}
                    >
                        {ref.publisher === 'PointClickCare'
                            ? ref.title
                            : <em>{ref.title}</em>
                        }. ({ref.date || 'n.d.'}).

                        {ref.publisher && (
                            <> <em>{ref.publisher}</em>.</>
                        )}

                        {ref.retrieved && (
                            <> Retrieved {ref.retrieved}, from</>
                        )}
                        {' '}
                        <a
                            href={ref.url}
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            {ref.url}
                        </a>
                    </p>
                ))}

            </div>

            <div className='intro-transition footer-transition'>
                <p className='transition-text'>
                    Contact me at {' '}
                    <a href='mailto:epandya@andrew.cmu.edu'>
                        epandya@andrew.cmu.edu
                    </a>
                    {' '}for any follow-up questions!
                </p>

                <h2 className='section-question'>
                    Thank you!
                </h2>
            </div>
        </footer>
    )
}