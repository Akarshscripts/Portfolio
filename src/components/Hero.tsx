// 1st party imports
import { useRef } from "react";

// 3rd party imports
import { gsap, useGSAP } from "../gsap.config";

// local imports
import { appConfig } from "../constants";

function Hero() {
    // constants
    const headerRef = useRef<HTMLHeadingElement | null>(null);

    // setup animations
    useGSAP(
        () => {
            // 1. animate the top heading
            gsap.to(".heading-1", {
                duration: 0.75,
                ease: "power1",
                scrambleText: {
                    text: "Python",
                    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                    tweenLength: true,
                    speed: 1,
                },
            });

            // 2. animate the middle heading
            gsap.to(".heading-2", {
                duration: 1,
                ease: "power1",
                scrambleText: {
                    text: "&nbsp;- Full Stack",
                    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                    tweenLength: true,
                    speed: 1,
                },
            });

            // 3. animate the bottom heading
            gsap.to(".heading-3", {
                duration: 1.5,
                ease: "power1",
                scrambleText: {
                    text: "AND AI / ML Developer",
                    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                    tweenLength: true,
                    speed: 1,
                },
            });
        },
        { scope: headerRef }
    );

    return (
        <div className="w-full min-h-screen flex flex-col">
            {/* Hero Content Container */}
            <div className="grow flex flex-col justify-end pb-[4vh]">
                {/* Hero Content */}
                <div className="px-[2vw]">
                    {/* Main Heading */}
                    <div
                        className="text-[clamp(2rem,11vw,52px)] flex-col"
                        ref={headerRef}
                    >
                        {/* 1. Top Heading */}
                        <div className="flex w-fit">
                            <h1 className="font-primary-text leading-none heading-1">
                                Python
                            </h1>
                            <h1 className="font-secondary-text leading-none heading-2">
                                &nbsp;- Full Stack
                            </h1>
                        </div>

                        {/* Bottom heading */}
                        <h1 className="font-primary-text leading-none heading-3">
                            AND AI / ML Developer
                        </h1>
                    </div>

                    {/* Bio Description */}
                    <p className="font-background-text tracking-tighter leading-4 md:leading-6 text-[clamp(1rem,2vw,24px)]">
                        A Python engineer with a strong foundation in AI/ML and
                        full stack development. I've gained handson experience
                        with tools like LangChain, LangGraph, and model
                        training, which have deepened my understanding of AI/ML
                        workflows. For me, the journey of learning and creating
                        is never-ending.
                    </p>

                    {/* Tagline */}
                    <h1 className="font-primary-text text-[clamp(2rem,5vw,42px)] md:leading-none">
                        I Create, Therefore
                        <span className="font-secondary-text text-[clamp(2rem,7vw,64px)]">
                            &nbsp; I am.
                        </span>
                    </h1>

                    {/* Call to Action Buttons */}
                    <div className="flex gap-x-[2vw]">
                        {/* collaborate button */}
                        <a
                            href={`mailto:${appConfig.userEmail}?subject=${appConfig.collaborateMailSubject}&body=${appConfig.mailBody}`}
                        >
                            <h4 className="custom-btn cursor-target tracking-wider text-[clamp(1rem,2vw,24px)]!">
                                LET'S COLLABORATE
                            </h4>
                        </a>

                        {/* hire me button */}
                        <a
                            href={`mailto:${appConfig.userEmail}?subject=${appConfig.hireMailSubject}&body=${appConfig.mailBody}`}
                        >
                            <h4 className="custom-btn cursor-target tracking-wider text-[clamp(1rem,2vw,24px)]!">
                                HIRE ME
                            </h4>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
