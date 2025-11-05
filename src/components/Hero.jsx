import { motion } from "motion/react"

const Hero = () => {
    return (
        <div className="hero-section h-full relative">
            <div className="container py-6 px-6 mx-auto">
                <div className="mt-24 text-center">
                    <motion.h1
                        initial={{ y: 70, opacity: 0, }}
                        animate={{ y: 0, opacity: 1, }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-center text-8xl max-w-5xl max-md:text-5xl mx-auto font-TitlingGothicFB text-white tracking-wide leading-none uppercase">THE
                        FIRST STREAMING APP DEDICATED TO <span
                            className="bg-gradient-to-r from-Orange-200 to-Orange-100 text-transparent bg-clip-text">ROCK & METAL!</span>
                    </motion.h1>
                    <motion.p
                        initial={{ y: 70, opacity: 0, }}
                        animate={{ y: 0, opacity: 1, }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-4 font-Poppins-Regular text-center tracking-normal leading-[32px] max-md:text-[16px] max-md:leading-[28px] text-xl max-w-[520px] mx-auto text-black-50">
                        Music streaming platform <span className="text-Orange-200">BY</span> the metal community, <span
                            className="text-Orange-200">FOR</span> the metal community
                    </motion.p>
                    <br />
                    <motion.div
                        initial={{ y: 30, opacity: 0, }}
                        animate={{ y: 0, opacity: 1, }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="mt-16 max-md:mt-10 relative">
                        <div className="relative text-center">
                            <a
                                href="https://services.rokk-api.com/"
                                className="inline-flex flex-col items-center justify-center 
               shadow-xl shadow-Orange-200/20 hover:shadow-Orange-200/30 
               font-Poppins-Bold max-md:py-4 max-md:px-8 max-md:text-sm 
               py-5 px-12 rounded-[9999px] bg-Orange-200 
               text-white tracking-[3px] uppercase text-lg hover:text-black-400 
               hover:bg-gradient-to-r hover:from-Orange-200 hover:to-Orange-100 
               transition-all text-center leading-tight"
                            >
                                <span className="md:inline">START YOUR FREE TRIAL</span>
                            </a>
                        </div>




                        <p className="mt-12 max-md:mt-8 max-md:text-sm font-Poppins-Regular text-black-150 text-md text-center">
                            Get 30-days Free Trial. Create your Account Now!
                        </p>

                        <p className="mt-3 max-md:mt-2 max-md:text-sm font-Poppins-Regular text-black-150 text-md text-center">
                            Already have an account?
                            <a href="https://web.rokk.app" className="text-Orange-200 font-Poppins-Medium hover:underline ml-1">
                                Login here
                            </a>
                        </p>

                    </motion.div>


                </div>
            </div>
        </div>
    )
}
export default Hero
