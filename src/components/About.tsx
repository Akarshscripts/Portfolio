// 1st party imports
import { useRef } from "react";

// 3rd party imports
import { gsap, useGSAP } from "../gsap.config";

// import images
import AboutImage from "../assets/webpImages/About.webp";

// declare interfaces
interface AboutProps {
    aboutRef?: React.RefObject<HTMLDivElement | null>;
}

function About({ aboutRef }: AboutProps) {
    // constants
    const imageRef = useRef<HTMLImageElement | null>(null);
    const imageContainerRef = useRef<HTMLDivElement | null>(null);

    // animations
    useGSAP(() => {
        // 1. Parallax tween (image moves while scrolling between start/end)
        gsap.fromTo(
            imageRef.current,
            { yPercent: 0 },
            {
                yPercent: 10,
                ease: "power2.out",
                scale: 2,
                scrollTrigger: {
                    trigger: imageContainerRef.current,
                    start: "top 40%",
                    end: "bottom 20%",
                    scrub: 2,
                    toggleActions: "play complete reverse reset",
                },
            }
        );
    }, []);

    // return
    return (
        <div
            className="w-full px-[2vw] pt-[4vh] pb-4 lg:flex lg:items-start lg:gap-x-4"
            ref={aboutRef}
        >
            {/* Image and heading */}
            <div className="flex flex-col">
                {/* Section Title */}
                <h1 className="font-primary-text text-[clamp(2rem,11vw,52px)] w-fit">
                    About <span className="font-secondary-text">Me</span>
                </h1>

                {/* Profile Image */}
                <div
                    className="overflow-hidden border border-white h-full flex grow"
                    ref={imageContainerRef}
                >
                    <img
                        src={AboutImage}
                        alt=""
                        ref={imageRef}
                        className="object-cover scale-175 h-full"
                    />
                </div>
            </div>

            {/* Descriptions*/}
            <div className="lg:flex lg:flex-col lg:grow">
                {/* Bio Description */}
                <p className="font-background-text leading-4 pt-[2vh] text-[clamp(1rem,1.5vw,24px)] lg:pt-20 lg:leading-5">
                    Namaste, I'm Aakarsh muskan, A passionate developer who
                    loves bringing ideas to life through code. I started my
                    journey with a deep curiosity for how things work, and that
                    curiosity has only grown stronger.
                    <br />
                    <br />
                    Over the years, I've explored everything from Python and
                    JavaScript to backend engineering, AI/ML pipelines, agents,
                    and even building tools like audio fingerprinting systems
                    and gesture-controlled interfaces.
                    <br />
                    <br />
                    I love diving into challenging problems — whether it's
                    crafting a clean full-stack experience, training AI models,
                    building custom authentication systems, or experimenting
                    with GSAP animations.
                    <br />
                    <br />
                    Every project teaches me something new, and every new skill
                    opens the door to something even bigger.
                    <br />
                    <br />
                </p>

                {/* Fun Fact Section */}
                <div className="leading-4">
                    <h1 className="font-primary-text text-2xl">Fun Fact: </h1>
                    <p className="font-background-text">
                        When I'm not buried in code, you'll probably find me
                        reverse engineering systems just to understand what
                        makes them tick.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default About;
