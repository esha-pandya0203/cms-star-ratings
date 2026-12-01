export default function Safety() {
    return (
        <div className='safety-container'>
            <h1 className='section-header'>4 and 5 Star Hospitals Don't Always Meet All Safety Benchmarks</h1>
            <p className='content'>
                CMS is placing an extra emphasis on the Safety of Care measure group. 
                In 2026, hospitals in the lowest performing 25 percent in this measure 
                group can only earn a maximum of 4 out of 5 starts. Beginning in 2027, 
                hospitals in the lowest quartile of the Safety of Care measure group 
                will have its overall star rating reduced by 1 star for initial ratings 
                of 2-5 stars.
            </p>

            <p className='content'>
                In the visualization above, we can see that a high rating alone does not 
                determine the safety of a hospital. 11.32% of hospitals with a 4-star 
                rating have at least 1 safety measure scoring below the CMS benchmark, 
                and 5.26% of 5 star rated hospitals do as well.
            </p>

            <p className='content'>
                UPMC Presbyterian Shadyside is actually one of the 4-star receiving 
                hospitals that has one safety measure performing worse than what is 
                required by CMS. So, before you decide to visit a hospital solely 
                based on score, take a closer look at the makeup of the rating.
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