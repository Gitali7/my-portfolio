import React, { useRef } from 'react'
import { motion, useScroll } from "framer-motion"
import LiIcon from './LiIcon'

const Details = ({ name, issuer, date, info }) => {
    const ref = useRef(null);
    return <li ref={ref} className='my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-center justify-between md:w-[80%]'>

        <LiIcon reference={ref} />
        <motion.div
            initial={{ y: 50 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.5, type: "spring" }}
        >
            <h3 className='capitalize font-bold text-2xl sm:text-xl xs:text-lg'>
                {name}
            </h3>
            <span className='capitalize font-medium text-dark/75 dark:text-light/75 xs:text-sm'>
                {issuer} | {date}
            </span>
            <p className='font-medium w-full md:text-sm'>
                {info}
            </p>
        </motion.div>
    </li>
}

const Certifications = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center start"]
    })
    return (
        <div className='my-64'>
            <h2 className='font-bold text-8xl mb-32 w-full text-center md:text-6xl xs:text-4xl md:mb-16'>Certifications</h2>

            <div ref={ref} className='w-[75%] mx-auto relative lg:w-[90%] md:w-full'>

                <motion.div
                    style={{ scaleY: scrollYProgress }}
                    className='absolute left-9 top-0 w-[4px] h-full bg-dark origin-top dark:bg-light
            md:w-[2px] md:left-[30px] xs:left-[20px]
            '  />

                <ul className='w-full flex flex-col items-start justify-between ml-4 xs:ml-2'>
                    <Details
                        name="Python for Data Science and AI (IBM)"
                        issuer="IBM"
                        date="Sep 2025"
                        info="Completed industry‑recognized training covering Python fundamentals, data analysis, visualization, and AI applications. Credential ID: 8c3a7450‑70c4‑489d‑b238‑d0e5aaae7274"
                    />
                    <Details
                        name="Python for Data Science, AI & Development (IBM)"
                        issuer="IBM"
                        date="Sep 2025"
                        info="Practical training in Python programming, AI workflows, and backend development. Credential ID: 7ELF62NP250J"
                    />
                    <Details
                        name="SQL (Intermediate)"
                        issuer="HackerRank"
                        date="Sep 2025"
                        info="Validated hands‑on expertise in SQL queries, database management, and analytics."
                    />
                    <Details
                        name="Career Essentials in Data Analysis"
                        issuer="Microsoft & LinkedIn"
                        date="Aug 2025"
                        info="Gained practical skills in data analysis, visualization, and storytelling for business impact."
                    />
                    <Details
                        name="Python for Data Science"
                        issuer="Reliance Foundation Skilling Academy"
                        date="Aug 2025"
                        info="Focused on Python programming for analytics and machine learning workflows."
                    />
                    <Details
                        name="Data Analytics Job Simulation"
                        issuer="Deloitte Australia – Forage"
                        date="Jul 2025"
                        info="Completed a real‑world simulation project applying data analytics techniques to business problems. Credential ID: 74vLN8G7N5SYC9B7k"
                    />
                    <Details
                        name="Introduction to Career Skills in Data Analytics"
                        issuer="LinkedIn Learning"
                        date="Jul 2025"
                        info="Learned foundational career skills for data analytics roles, including problem‑solving and communication."
                    />
                </ul>
            </div>
        </div>
    )
}

export default Certifications
