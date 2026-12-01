export default function Explorer() {
    return (
        <div className='call-to-action-container'>
            <h1 className='section-header'>How can you make an informed decision?</h1>
            <p className='content'>
                <ol>
                    <li>Look up hospitals in your insurance plan to ensure that you receive at least partially covered care.</li>
                    <li>Select from the hospitals below to understand each part of the star rating.</li>
                    <li>Prioritize the measure groups that you value the most before choosign where to receive care.</li>
                </ol>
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