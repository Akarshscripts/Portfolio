// local imports
import { appConfig } from "../constants";

function Contact() {
    return (
        <div className="p-2">
            {/* Header */}
            <h1 className="font-primary-text text-[clamp(1.5rem,6vw,36px)] w-fit mt-6">
                Get In <span className="font-secondary-text">TOUCH</span>
            </h1>

            {/* Collaborate section */}
            <div>
                <h1 className="font-primary-text text-[clamp(1.5rem,6vw,36px)] w-fit mt-6 md:mt-2 lg:mt-0">
                    Collaborate
                </h1>
                <p className="font-background-text mb-2 text-[clamp(1rem,2vw,18px)]! lg:w-1/2">
                    Thinking about an AI model, a backend system, or a
                    full-stack app but not sure how to bring it to life? Let’s
                    collaborate. I enjoy working with creative teams and
                    technical individuals to turn concepts into real, polished
                    solutions.
                </p>
                <a
                    href={`mailto:${appConfig.userEmail}?subject=${appConfig.collaborateMailSubject}&body=${appConfig.mailBody}`}
                >
                    <button className="cursor-target custom-btn text-[clamp(1rem,2vw,20px)]!">
                        Let's Collaborate!!
                    </button>
                </a>
            </div>

            {/* Company section */}
            <div className="mt-4">
                <p className="font-background-text mb-4 w-7/10 text-[clamp(1rem,2vw,18px)]! xl:w-3/5">
                    If your team needs a developer who can blend backend
                    engineering, machine learning, and clean frontend execution,
                    I’d love to be part of your journey. Let’s build solutions
                    that grow with your company.
                </p>
                <a
                    href={`mailto:${appConfig.userEmail}?subject=${appConfig.hireMailSubject}&body=${appConfig.mailBody}`}
                >
                    <button className="custom-btn cursor-target text-[clamp(1rem,2vw,20px)]!">
                        Hire Me
                    </button>
                </a>
            </div>

            {/* links to connect */}
            <div className="mt-4">
                <p className="font-background-text mb-2 w-7/10 text-[clamp(1rem,2vw,18px)]! lg:w-4/7">
                    You can reach me through any of my socials below or send me
                    a message. I’m always open to connecting, discussing
                    opportunities, or exploring how I can contribute to your
                    team.
                </p>

                {/* social links */}
                <ul className="flex gap-x-2 font-primary-text tracking-wider text-[clamp(1.25rem,5vw,26px)]">
                    <a href={appConfig.linkedInUrl}>
                        <li className="cursor-target underline-animate px-4 hover:text-blue-500 transition-all duration-200">
                            Linkedin
                        </li>
                    </a>
                    <a href={appConfig.githubUrl}>
                        <li className="underline-animate px-4 cursor-target hover:text-green-500 transition-all duration-200">
                            GitHub
                        </li>
                    </a>
                    <a
                        href={`mailto:${appConfig.userEmail}?subject=${appConfig.collaborateMailSubject}&body=${appConfig.mailBody}`}
                    >
                        <li className="underline-animate px-4 cursor-target hover:text-red-500 transition-all duration-200">
                            Email
                        </li>
                    </a>
                </ul>
            </div>
        </div>
    );
}

export default Contact;
