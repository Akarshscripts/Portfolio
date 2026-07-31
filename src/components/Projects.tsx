// 1st party imports
import { useRef, useState, useEffect } from "react";

// 3rd party imports
import { gsap, useGSAP } from "../gsap.config";

// import sub components
import IconCloud from "./ui/icon-cloud";
import CardAnimated from "./ui/cardAnimated";

// import constants
import { appConfig } from "../constants";
import { type projectDetail } from "../types";

// declare interface
interface ProjectProps {
    projectsRef?: React.RefObject<HTMLDivElement | null>;
}

function Projects({ projectsRef }: ProjectProps) {
    // refrences
    const skillsContainerRef = useRef<HTMLDivElement | null>(null);
    const skillsInnerContainerRef = useRef<HTMLDivElement | null>(null);

    // constants
    const baseText =
        "Every time I sit down to build, I'm not just writing code — I'm discovering. I chase ideas, test wild possibilities, mess up, try again, and learn something new each step of the way. In the end, watching the final version take shape is what makes the whole process worth it.";
    const baseHeader1 = "Created";
    const baseHeader2 = "&nbsp; Projects";

    // get all the skills
    const accumulatedSkills = Object.values(appConfig.mySkills);

    // states
    const [currentText, setCurrentText] = useState<string>(baseText);
    const [currentHeader1, setCurrentHeader1] = useState<string>(baseHeader1);
    const [currentHeader2, setCurrentHeader2] = useState<string>(baseHeader2);
    const [currentActiveSkills, setCurrentActiveSkills] = useState<string[]>(
        []
    );

    // setup the component at start
    useEffect(() => {
        // set all the skills as current active skills
        setCurrentActiveSkills(accumulatedSkills);
    }, []);

    // set up the functions to run on mouse enter
    const handleProjectEnter = (project: projectDetail) => {
        // create the first name and last name
        let [projectFirstName, ...rest_name] = project.name.split(" ");
        let projectLastName = rest_name.join(" ");

        // update states
        setCurrentText(project.description);
        setCurrentHeader1(projectFirstName);
        setCurrentHeader2("&nbsp;" + projectLastName);
        setCurrentActiveSkills(project.skills);
    };

    // set up the function to run on mouse leave
    const handleProjectLeave = () => {
        // update states
        setCurrentText(baseText);
        setCurrentHeader1(baseHeader1);
        setCurrentHeader2(baseHeader2);
        setCurrentActiveSkills(accumulatedSkills);
    };

    // create the animation with no dependencies
    useGSAP(() => {
        // 1. animate the box to come up
        gsap.from(skillsContainerRef.current, {
            yPercent: 60,
            ease: "none",
            opacity: 0,
            scrollTrigger: {
                trigger: projectsRef?.current,
                start: "top bottom",
                end: "+=200px 60%",
                scrub: 2,
                toggleActions: "play pause reverse reset",
            },
        });
    }, []);

    // create the animation with dependencies
    useGSAP(
        () => {
            // 1. Change the first name of the project
            gsap.to(".project-first-name", {
                duration: 1,
                ease: "power4.out",
                scrambleText: {
                    text: currentHeader1,
                    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                    tweenLength: true,
                    speed: 1,
                },
            });

            // 2. Change the last name of the project
            gsap.to(".project-last-name", {
                duration: 1,
                ease: "power4.out",
                scrambleText: {
                    text: currentHeader2,
                    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                    tweenLength: true,
                    speed: 1,
                },
            });

            // 3. Change the description of the project
            gsap.to(".project-description", {
                duration: 1,
                ease: "power4.out",
                scrambleText: {
                    text: currentText,
                    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                    tweenLength: true,
                    speed: 1,
                },
            });
        },
        { dependencies: [currentHeader1] }
    );

    // return the component
    return (
        <div
            ref={projectsRef}
            className="px-2 flex flex-col overflow-hidden relative bg-black pb-2 lg:flex-row-reverse"
        >
            <div className="lg:w-2/5">
                {/* skills circle */}
                <div
                    className="w-full py-4 flex justify-center overflow-hidden"
                    ref={skillsContainerRef}
                >
                    {/* internal container */}
                    <div ref={skillsInnerContainerRef} className="">
                        {/* create the icon cloud inside the card */}
                        <CardAnimated
                            textArr={[
                                "echo Aakarsh --skills",
                                "echo Aakarsh --projects",
                            ]}
                        >
                            <IconCloud images={currentActiveSkills} />
                        </CardAnimated>
                    </div>
                </div>
            </div>

            {/* Text and project */}
            <div className="lg:w-3/5 lg:flex lg:flex-col lg:items-end lg:justify-start lg:mb-4 lg:gap-y-2">
                {/* Main Content Container */}
                <div className="grow flex flex-col justify-end">
                    {/* Section Title */}
                    <div className="flex w-full justify-start items-center text-[clamp(2rem,11vw,52px)] leading-none">
                        {/* The first name of the project */}
                        <h1 className="font-primary-text project-first-name">
                            {currentHeader1}
                        </h1>

                        {/* The last name of the project */}
                        <span className="font-secondary-text project-last-name">
                            &nbsp;{currentHeader2}
                        </span>
                    </div>

                    {/* Section Description */}
                    <p className="font-background-text leading-4 project-description h-[12vh] text-[clamp(1rem,2vw,24px)] md:max-h-16 lg:max-h-28 xl:max-h-32 xl:leading-6">
                        {currentText}
                    </p>
                </div>

                {/* Project Gallery */}
                <div className="w-full flex justify-center pt-4 md:pt-0">
                    <ul className="flex gap-x-[2vw] justify-center w-full lg:justify-start">
                        {/* Map the projects*/}
                        {appConfig.myProjects.map((proj, index) => (
                            <li
                                key={index}
                                className="hover:scale-110 transition-all duration-300 border custom-btn cursor-target p-0! max-w-[100px]"
                                onMouseEnter={() => {
                                    handleProjectEnter(proj);
                                }}
                                onMouseLeave={() => {
                                    handleProjectLeave();
                                }}
                            >
                                <a
                                    href={proj.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cursor-none"
                                >
                                    <img
                                        src={proj.image}
                                        alt={proj.name}
                                        className="w-[22.5vw] object-cover h-full"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Projects;
