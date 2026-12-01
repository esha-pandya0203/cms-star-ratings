import { useEffect, useRef, useState } from 'react'

const measureGroups = [
    {
        name: 'Mortality',
        weight: 22,
        color: '#28547C',
        textColor: '#FFFFFF',
        description:
            '"Mortality measures examine death rates in the 30 days following a hospitalization."',
        question:
            'How well does the hospital help patients survive serious health conditions?', 
        source: 'Medicare Care Compare',
        sourceUrl: 
            'https://www.medicare.gov/care-compare/details/hospital/100314/view-all'
    },
    {
        name: 'Patient Experience',
        weight: 22,
        color: '#D9B36C',
        textColor: '#222222',
        description:
            'Patient Experience measure group is based on results from the HCAHPS Survey, a national, standardized public survey of patient\'s perspectives of hospital care.', 
        question:
            'How do patients experience the care they receive?', 
        source: 'Medicare Care Compare',
        sourceUrl: 
            'https://www.medicare.gov/care-compare/details/hospital/100314/view-all'
    },
    {
        name: 'Readmission',
        weight: 22,
        color: '#3A8E91',
        textColor: '#FFFFFF',
        description:
            '"Readmission measures examine returns to the hospital following a hospitalization."',
        question:
            'How often do patients need to return for hospital care?', 
        source: 'Medicare Care Compare',
        sourceUrl: 
            'https://www.medicare.gov/care-compare/details/hospital/100314/view-all'
    },
    {
        name: 'Safety of Care',
        weight: 22,
        color: '#BA6567',
        textColor: '#FFFFFF',
        description:
            '"Safety of Care measures examine potentially preventable injury and complications due to care provided during a hospitalization."', 
        question:
            'How well does the hospital protect patients from harm?', 
        source: 'Medicare Care Compare',
        sourceUrl: 
            'https://www.medicare.gov/care-compare/details/hospital/100314/view-all'
    },
    {
        name: 'Timely & Effective Care',
        weight: 12,
        color: '#779DBF',
        textColor: '#222222',
        description:
            '"Timely and Effective Care measures examine how often or how quickly hospitals provide care that research shows get the best results for patients.."',
        question:
            'Are patients receiving the right care at the right time?', 
        source: 'Medicare Care Compare',
        sourceUrl: 
            'https://www.medicare.gov/care-compare/details/hospital/100314/view-all'
    }
]

export default function RatingBreakdown() {

    const [activeIndex, setActiveIndex] = useState(0)
    const stepRefs = useRef([])

    // detect which measure group is currently visible
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveIndex(Number(entry.target.dataset.index))
                    }
                })
            },
            {
                root: null,
                rootMargin: '-40% 0px -40% 0px',
                threshold: 0
            }
        )

        stepRefs.current.forEach(step => {
            if (step) observer.observe(step)
        })

        return () => observer.disconnect()
    }, [])

    // generate each pie slice
    const createSlice = (start, end) => {
        const center = 150
        const radius = 140

        const startAngle = start * 3.6 - 90
        const endAngle = end * 3.6 - 90

        const x1 = center + radius * Math.cos(startAngle * Math.PI / 180)
        const y1 = center + radius * Math.sin(startAngle * Math.PI / 180)

        const x2 = center + radius * Math.cos(endAngle * Math.PI / 180)
        const y2 = center + radius * Math.sin(endAngle * Math.PI / 180)

        const largeArc = end - start > 50 ? 1 : 0

        return `
            M ${center} ${center}
            L ${x1} ${y1}
            A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
            Z
        `
    }

    let cumulativeWeight = 0

    return (
        <section className='rating-breakdown container' id='rating-breakdown'>
            <h1 className='section-header'>Five Categories, One Star Rating</h1>

            <p className='content'>
                A hospital's overall star rating combines five
                categories of healthcare quality. Each category
                contributes a different weight to the calculation.
                Scroll to explore what each category measures.
            </p>

            <div className='breakdown-layout'>
                <div className='breakdown-visual'>
                    <div className='sticky-chart'>
                        <svg
                            viewBox='0 0 300 300'
                            className='rating-pie'
                            role='img'
                            aria-label='Standard hospital quality measure group weights'
                        >
                            {/* unrevealed portion */}
                            <circle
                                cx='150'
                                cy='150'
                                r='140'
                                fill='#E9EDF0'
                            />

                            {measureGroups.map((group, index) => {

                                const start = cumulativeWeight
                                const end = start + group.weight

                                cumulativeWeight = end

                                const middleAngle = ((start + end) / 2) * 3.6 - 90
                                const labelX = 150 + 94 * Math.cos(middleAngle * Math.PI / 180)
                                const labelY = 150 + 94 * Math.sin(middleAngle * Math.PI / 180)

                                return (
                                    <g
                                        key={group.name}
                                        className={
                                            index <= activeIndex
                                                ? 'pie-slice visible'
                                                : 'pie-slice'
                                        }
                                        aria-hidden={index > activeIndex}
                                    >
                                        <path
                                            d={createSlice(start, end)}
                                            fill={group.color}
                                            stroke='#FFFFFF'
                                            strokeWidth='2'
                                        />

                                        <text
                                            x={labelX}
                                            y={labelY}
                                            fill={group.textColor}
                                            textAnchor='middle'
                                            dominantBaseline='middle'
                                            className='pie-label'
                                        >
                                            {group.weight}%
                                        </text>
                                    </g>
                                )
                            })}
                        </svg>

                        <div className='pie-progress'>
                            {measureGroups
                                .slice(0, activeIndex + 1)
                                .reduce(
                                    (total, group) => total + group.weight,
                                    0
                                )}% of the standard summary score
                        </div>

                        <div className='measure-legend'>
                            {measureGroups.map((group, index) => (
                                <div
                                    key={group.name}
                                    className={
                                        index <= activeIndex
                                            ? 'legend-item revealed'
                                            : 'legend-item'
                                    }
                                >
                                    <span
                                        className='legend-color'
                                        style={{
                                            backgroundColor: group.color
                                        }}
                                    />

                                    <span>{group.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* scrolling descriptions on the right */}
                <div className='breakdown-steps'>
                    {measureGroups.map((group, index) => (
                        <div
                            key={group.name}
                            ref={element => {
                                stepRefs.current[index] = element
                            }}
                            data-index={index}
                            className='measure-step'
                        >
                            <div className='measure-weight' style={{ color: group.color }}>
                                {group.weight}%
                            </div>

                            <h2 className='measure-title'>{group.name}</h2>
                            <p className='content'>{group.description} </p>
                            <p className='measure-question'>{group.question}</p>
                            <p className='source-caption'>
                                Source: {' '}
                                <a
                                    href={group.sourceUrl}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                >
                                    {group.source}
                                </a>
                            </p>
                        </div>
                    ))}
                </div>

            </div>

            <p className='source-caption'>
                Source: CMS Overall Hospital Quality Star Rating
                methodology. Standard weights are shown for hospitals
                with all five measure groups available.
                {' '}
                <a
                    href='https://public.tableau.com/views/FiveCategoriesOneStarRating/Dashboard1'
                    target='_blank'
                    rel='noopener noreferrer'
                >
                    View the original visualization
                </a>
            </p>

            <p className='content'>
                If a hospital has no measure in one of these categories, 
                the percentages are redistributed proportionally to the other 
                measure groups. The overall rating is a summary of different 
                aspects of quality, which can hide low, individual measures. 
            </p>

            <div className='intro-transition'>
                <p className='transition-text'>
                    A hospital's overall star summarizes several dimensions of quality. 
                </p>

                <h2 className='section-question'>
                    But can two hospitals with the same number of stars perform differently on individual measures? 
                </h2>
            </div>
        </section>
    )
}