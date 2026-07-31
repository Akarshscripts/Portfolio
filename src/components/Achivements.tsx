// 1st party dependency imports
import { useRef } from "react";

// 3rd party dependency imports
import { gsap, useGSAP } from "../gsap.config";

// import images
import ignisCert from "../assets/webpImages/ignisCert.png";
import mrpCert from "../assets/webpImages/mrpCert.png";
import leetcodeCert from "../assets/webpImages/leetcodeCert.png";
import hackathonCert from "../assets/webpImages/hackathonCert.png";

function Achivements() {
    // refrences
    const experienceContainerRef = useRef<HTMLDivElement | null>(null);
    const internshipIgnisRef = useRef<HTMLDivElement | null>(null);
    const leetcodeRef = useRef<HTMLDivElement | null>(null);
    const hackathonRef = useRef<HTMLDivElement | null>(null);
    const internshipMrpRef = useRef<HTMLDivElement | null>(null);
    const centeredTextRef = useRef<HTMLDivElement | null>(null);

    useGSAP(() => {
        // 0. Create timeline for the experiences
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: experienceContainerRef.current,
                start: "top 70%",
                end: "bottom 40%",
                scrub: 2,
                toggleActions: "play pause resume reset",
            },
        });

        // 1. create animation for the top-left experience div
        tl.fromTo(
            internshipIgnisRef.current,
            {
                yPercent: 80,
                ease: "none",
            },
            {
                yPercent: -10,
                ease: "power2.out",
            },
            0
        );

        // 2. create animation for the top-right experience div
        tl.fromTo(
            leetcodeRef.current,
            {
                yPercent: 80,
                ease: "none",
            },
            {
                yPercent: -10,
                ease: "power2.out",
            },
            0
        );

        // 3. create animation for the bottom-left experience div
        tl.fromTo(
            hackathonRef.current,
            {
                yPercent: 100,
                ease: "none",
            },
            {
                yPercent: 0,
                ease: "power2.out",
            },
            0
        );

        // 4. create animation for the bottom-right experience div
        tl.fromTo(
            internshipMrpRef.current,
            {
                yPercent: 100,
                ease: "none",
            },
            {
                yPercent: -10,
                ease: "power2.out",
            },
            0
        );

        // 5. create animation for the centered text
        gsap.from(centeredTextRef.current, {
            bottom: "25%",
            top: "100%",
            translateY: "70%",
            ease: "none",
            scrollTrigger: {
                trigger: experienceContainerRef.current,
                start: "top bottom",
                end: "+=70% 80%",
                scrub: 2,
                toggleActions: "play pause resume reset",
            },
        });
    });

    // return the component
    return (
        <div className="w-full min-h-[75vh] relative p-2 flex flex-col">
            {/* section title */}

            <h1
                className="font-primary-text text-[clamp(2rem,11vw,64px)] w-full absolute top-1/2 left-1/2 transform -translate-x-1/2 z-10 px-2 -translate-y-1/2 text-center"
                ref={centeredTextRef}
            >
                Experiences
            </h1>

            {/* experiences */}
            <div
                className="relative flex grow flex-col mt-4 md:min-h-[90vh]"
                ref={experienceContainerRef}
            >
                {/* Top achievements */}
                <div className="w-full flex grow justify-center items-center md:justify-evenly">
                    {/* Top right achievement */}
                    <div
                        className="w-1/2 p-4 flex flex-col text-center transform translate-y-[20%] max-w-[300px] xl:max-w-[350px]"
                        ref={internshipIgnisRef}
                    >
                        <img
                            src={ignisCert}
                            alt=""
                            className="h-auto object-cover"
                        />
                        <h1 className="font-primary-text text-xl leading-none tracking-wide">
                            Networks
                        </h1>
                    </div>

                    {/* Top left achievement */}
                    <div
                        className="w-1/2 p-4 flex flex-col text-center transform translate-y-[5%] max-w-[300px] xl:max-w-[350px]"
                        ref={leetcodeRef}
                    >
                        <img
                            src={leetcodeCert}
                            alt=""
                            className="h-auto object-cover transform"
                        />
                        <h1 className="font-primary-text text-xl leading-none tracking-wide">
                            Customer Reviews
                        </h1>
                    </div>
                </div>

                {/* Bottom achievements */}
                <div className="w-full flex grow justify-center items-center md:justify-evenly">
                    {/* Bottom left achievement */}
                    <div
                        className="w-1/2 p-4 flex flex-col text-center transform translate-y-[20%] max-w-[300px] xl:max-w-[350px]"
                        ref={hackathonRef}
                    >
                        <img
                            src={hackathonCert}
                            alt=""
                            className="h-auto object-cover transform"
                        />
                        <h1 className="font-primary-text text-xl leading-none tracking-wide">
                            Python PI
                        </h1>
                    </div>

                    {/* Bottom right achievement */}
                    <div
                        className="w-1/2 p-4 flex flex-col text-center transform translate-y-[8%] max-w-[300px] xl:max-w-[350px]"
                        ref={internshipMrpRef}
                    >
                        <img
                            src={mrpCert}
                            alt=""
                            className="h-auto object-cover transform"
                        />
                        <h1 className="font-primary-text text-xl leading-none tracking-wide">
                            Security
                        </h1>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Achivements;
