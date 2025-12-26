import Head from 'next/head'
import Layout from '@/components/Layout'
import AnimatedText from '@/components/AnimatedText'
import Link from 'next/link'
import Image from 'next/image'
import { GithubIcon } from '@/components/Icons'
import { motion } from 'framer-motion'
import TransitionEffect from '@/components/TransitionEffect'

// Importing images exactly as they exist in the public folder
import medicalImg from '../../public/images/projects/multi organ segmentation.jpeg'
import upiImg from '../../public/images/projects/upi fraud detection.png'
import bostonImg from '../../public/images/projects/boston house pice prediction.jpeg'
import lungImg from '../../public/images/projects/lung cancer detection.jpeg'
import skinImg from '../../public/images/projects/skin cancer detection.jpeg'
import creditImg from '../../public/images/projects/credit score predictor.jpeg'
import spamImg from '../../public/images/projects/email classifier.jpeg'
import uavImg from '../../public/images/projects/uav road image.jpeg'
import faceImg from '../../public/images/projects/face and eye blink recognition.jpeg'
import foodImg from '../../public/images/projects/food recognition.jpeg'
import voteImg from '../../public/images/projects/vote secure.jpeg'
import chatbotImg from '../../public/images/projects/ai-faq-chatbot.png'

const FramerImage = motion(Image);

const FeaturedProject = ({ type, title, summary, img, link, github }) => {
    return (
        <article className='w-full flex items-center justify-between rounded-3xl rounded-br-2xl
        border border-solid border-dark bg-light shadow-2xl p-12 relative dark:bg-dark dark:border-light
        lg:flex-col lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4
        '>
            <div className='absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2.5rem] bg-dark rounded-br-3xl dark:bg-light xs:-right-2 sm:h-[102%] xs:w-full xs:rounded-[1.5rem]' />
            <Link href={link} target="_blank" className='w-1/2 cursor-pointer overflow-hidden rounded-lg lg:w-full'>
                <FramerImage src={img} alt={title} className="w-full h-auto"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    priority
                    sizes="(max-width: 768px) 100vw,
                (max-width: 1200px) 50vw,
                50vw"
                />
            </Link>

            <div className='w-1/2 flex flex-col items-start justify-between pl-6 lg:w-full lg:pl-0 lg:pt-6'>
                <span className='text-primary font-medium text-xl dark:text-primaryDark xs:text-base'>{type}</span>
                <Link href={link} target="_blank" className='hover:underline underline-offset-2'>
                    <h2 className='my-2 w-full text-left text-4xl font-bold dark:text-light sm:text-sm'>{title}</h2>
                </Link>
                <p className='my-2 font-medium text-dark dark:text-light sm:text-sm'>{summary}</p>
                <div className='mt-2 flex items-center'>
                    <Link href={github} target="_blank" className='w-10'> <GithubIcon /> </Link>
                    <Link href={link} target="_blank" className='ml-4 rounded-lg bg-dark text-light p-2 px-6 text-lg font-semibold
                    dark:bg-light dark:text-dark sm:px-4 sm:text-base'>Visit Project</Link>
                </div>
            </div>
        </article>
    )
}

const Project = ({ title, type, img, link, github }) => {
    return (
        <article className='w-full flex flex-col items-center justify-center rounded-2xl 
        border border-solid border-dark bg-light p-6 relative dark:bg-dark dark:border-light xs:p-4
        '>
            <div className='absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark rounded-br-3xl dark:bg-light md:-right-2 md:w-[101%] xs:h-[102%] xs:rounded-[1.5rem]' />
            <Link href={link} target="_blank" className='w-full cursor-pointer overflow-hidden rounded-lg'>
                <FramerImage src={img} alt={title} className="w-full h-auto"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                />
            </Link>

            <div className='w-full flex flex-col items-start justify-between mt-4'>
                <span className='text-primary font-medium text-xl dark:text-primaryDark lg:text-lg md:text-base'>{type}</span>
                <Link href={link} target="_blank" className='hover:underline underline-offset-2'>
                    <h2 className='my-2 w-full text-left text-3xl font-bold lg:text-2xl'>{title}</h2>
                </Link>
                <div className='w-full mt-2 flex items-center justify-between'>
                    <Link href={link} target="_blank" className='text-lg font-semibold underline md:text-base'>Visit</Link>
                    <Link href={github} target="_blank" className='w-8 md:w-6'> <GithubIcon /> </Link>
                </div>
            </div>
        </article>
    )
}

const Projects = () => {
    return (
        <>
            <Head>
                <title>Shaik Mahammad Ali | Projects</title>
                <meta name="description" content="Projects by Shaik Mahammad Ali" />
            </Head>
            <TransitionEffect />
            <main className='w-full mb-16 flex flex-col items-center justify-center dark:text-light'>
                <Layout className='pt-16'>
                    <AnimatedText text="Imagination Trumps Knowledge!" className='mb-16 lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl' />

                    <div className='grid grid-cols-12 gap-24 gap-y-32 xl:gap-x-16 lg:gap-x-8 md:gap-y-24 sm:gap-x-0'>
                        <div className='col-span-12'>
                            <FeaturedProject
                                title="Medical Image Segmentation App"
                                img={medicalImg}
                                summary="A full-stack, AI-powered web application for medical image segmentation. Designed for high accuracy in healthcare diagnostics using deep learning models."
                                link="https://github.com/Gitali7/Medical-Image-Segmentation-App"
                                github="https://github.com/Gitali7/Medical-Image-Segmentation-App"
                                type="AI & Healthcare"
                            />
                        </div>
                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="UPI Fraud Detection"
                                img={upiImg}
                                link="https://github.com/Gitali7/UPI-FRAUD-TRANSACTION-DETECTION-USING-MACHINE-LEARNING"
                                github="https://github.com/Gitali7/UPI-FRAUD-TRANSACTION-DETECTION-USING-MACHINE-LEARNING"
                                type="Machine Learning"
                            />
                        </div>
                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="Boston Housing Predictor"
                                img={bostonImg}
                                link="https://github.com/Gitali7/Boston-Housing-Predictor-Instant-AI-Powered-Real-Estate-Estimations"
                                github="https://github.com/Gitali7/Boston-Housing-Predictor-Instant-AI-Powered-Real-Estate-Estimations"
                                type="Real Estate AI"
                            />
                        </div>

                        <div className='col-span-12'>
                            <FeaturedProject
                                title="Lung Cancer Federated Learning"
                                img={lungImg}
                                summary="A privacy-preserving Federated Learning system for detecting lung cancer from CT scans using TensorFlow/Keras. Simulates distributed training across multiple clients."
                                link="https://github.com/Gitali7/LungCancer-Federated-Learning-Descriptive-SEO-friendly-"
                                github="https://github.com/Gitali7/LungCancer-Federated-Learning-Descriptive-SEO-friendly-"
                                type="Federated Learning"
                            />
                        </div>
                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="Advanced Skin Lesion Analysis"
                                img={skinImg}
                                link="https://github.com/Gitali7/Advanced-Skin-Lesion-Analysis-System"
                                github="https://github.com/Gitali7/Advanced-Skin-Lesion-Analysis-System"
                                type="Deep Learning"
                            />
                        </div>
                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="Credit Score Predictor"
                                img={creditImg}
                                link="https://github.com/Gitali7/credit_score_predictor"
                                github="https://github.com/Gitali7/credit_score_predictor"
                                type="FinTech AI"
                            />
                        </div>

                        <div className='col-span-12'>
                            <FeaturedProject
                                title="Intelligent Spam Email Classifier"
                                img={spamImg}
                                summary="A high-performance machine learning project that uses the Naïve Bayes Algorithm to filter spam emails from legitimate ones, ensuring inbox cleanliness."
                                link="https://github.com/Gitali7/Intelligent-Spam-Email-Classifier"
                                github="https://github.com/Gitali7/Intelligent-Spam-Email-Classifier"
                                type="Machine Learning"
                            />
                        </div>

                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="UAV Road Monitoring"
                                img={uavImg}
                                link="https://github.com/Gitali7/UAV-road-monitoring"
                                github="https://github.com/Gitali7/UAV-road-monitoring"
                                type="Computer Vision"
                            />
                        </div>
                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="Face & Blink Recognition"
                                img={faceImg}
                                link="https://github.com/Gitali7/face_and_eye_blink_recognition"
                                github="https://github.com/Gitali7/face_and_eye_blink_recognition"
                                type="Real-Time Detection"
                            />
                        </div>

                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="AI NutriScan"
                                img={foodImg}
                                link="https://github.com/Gitali7/-AI-NutriScan-Food-Recognition-Calorie-Estimation"
                                github="https://github.com/Gitali7/-AI-NutriScan-Food-Recognition-Calorie-Estimation"
                                type="Health AI"
                            />
                        </div>
                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="VoteSecure Lite"
                                img={voteImg}
                                link="https://github.com/Gitali7/VoteSecure-Lite"
                                github="https://github.com/Gitali7/VoteSecure-Lite"
                                type="Blockchain/Secure Voting"
                            />
                        </div>
                        <div className='col-span-6 sm:col-span-12'>
                            <Project
                                title="AI FAQ Chatbot"
                                img={chatbotImg}
                                link="https://github.com/Gitali7/AI-BASED-FAQ-CHAT-BOT-WITH-VOICE-ASSISTANT-"
                                github="https://github.com/Gitali7/AI-BASED-FAQ-CHAT-BOT-WITH-VOICE-ASSISTANT-"
                                type="NLP & Voice"
                            />
                        </div>
                    </div>
                </Layout>
            </main>
        </>
    )
}

export default Projects
