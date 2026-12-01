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

            <p className='content'>
                Here, we take a closer look into the star rating breakdowns for each hospital for direct comparison. 
                We can see that Allegheny Valley Hospital scored higher in some categories (e.g. Timely & Effective Care, 
                Patient Experience), while UPMC Presbyterian Shadyside scored higher in others (e.g. Safety, Mortality). 
                If you strongly prioritize your experience at a hospital, you'd likely visit Allegheny Valley Hospital. 
                However, if you are facing a more serious condition, it's better to visit UPMC Presbyterian Shadyside. 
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