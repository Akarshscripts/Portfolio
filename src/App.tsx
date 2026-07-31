// 1st party dependency imports
import { useEffect, useRef, useState, useCallback } from "react";

// 3rd party dependency imports
import { gsap, useGSAP } from "./gsap.config";

// import sub components
import NavBar from "./sub_components/navBar";
import TargetCursor from "./components/ui/targetCursor";
import { MorphingText } from "@/components/ui/morphing-text";
import LoadingScreen from "./components/ui/LoadingScreen";

// import components
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import Projects from "./components/Projects";
import Achivements from "./components/Achivements";

// import images
import HeroImage from "./assets/webpImages/Hero.webp";
import contactCoverImg from "./assets/webpImages/silverSurferBg.webp";

function App() {
    // loading state
    const [isLoading, setIsLoading] = useState(true);
    const [loadingComplete, setLoadingComplete] = useState(false);

    // refrences
    const navBarRef = useRef<HTMLElement | null>(null);
    const aboutSectionRef = useRef<HTMLDivElement | null>(null);
    const heroImageRef = useRef<HTMLImageElement | null>(null);
    const projectsSectionRef = useRef<HTMLDivElement | null>(null);
    const achivementsSectionRef = useRef<HTMLDivElement | null>(null);
    const heroImageContainerRef = useRef<HTMLDivElement | null>(null);
    const achivementVideoContainerRef = useRef<HTMLDivElement | null>(null);

    // loading complete callback
    const handleLoadingComplete = useCallback(() => {
        setLoadingComplete(true);
    }, []);

    // preload assets
    useEffect(() => {
        // assests to preload
        const imagesToPreload = [HeroImage, contactCoverImg];
        const videoToPreload = "/humanoid.mp4";

        // promises
        const promises: Promise<void>[] = [];

        // Preload images
        imagesToPreload.forEach((src) => {
            promises.push(
                new Promise((resolve) => {
                    const img = new Image();
                    img.onload = () => resolve();
                    img.onerror = () => resolve(); // Continue even if image fails
                    img.src = src;
                })
            );
        });

        // Preload video
        promises.push(
            new Promise((resolve) => {
                const video = document.createElement("video");
                video.oncanplaythrough = () => resolve();
                video.onerror = () => resolve(); // Continue even if video fails
                video.src = videoToPreload;
                video.load();
            })
        );

        // Wait for fonts to be ready
        promises.push(document.fonts.ready.then(() => {}));

        // Wait for all assets with a timeout fallback
        Promise.race([
            Promise.all(promises),
            new Promise((resolve) => setTimeout(resolve, 8000)), // 8s timeout
        ]).then(() => {
            setIsLoading(false);
        });
    }, []);

    // useEffect
    useEffect(() => {
        // navbar hide/show on scroll
        let lastScrollY = window.scrollY;

        // handle scroll function
        const handleScroll = () => {
            // get the current scroll position
            const currentScrollY = window.scrollY;

            // check if the user is scrolling down
            if (currentScrollY > lastScrollY) {
                // scrolling down - hide navbar
                gsap.to(navBarRef.current, {
                    yPercent: -100,
                    duration: 0.3,
                    ease: "power2.out",
                });
            } else {
                // scrolling up - show navbar
                gsap.to(navBarRef.current, {
                    yPercent: 0,
                    duration: 0.3,
                    ease: "power2.out",
                });
            }

            // update current scroll position
            lastScrollY = currentScrollY;
        };

        // add the event listener
        window.addEventListener("scroll", handleScroll);

        // remove the event listener
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // useGsap Hook
    useGSAP(() => {
        // 1. background movement & scale (small translate)
        gsap.to(heroImageRef.current, {
            scale: 1.25,
            ease: "none",
            yPercent: -10,
            scrollTrigger: {
                trigger: aboutSectionRef.current,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 2,
                anticipatePin: 1,
                toggleActions: "play pause reverse reset",
                pin: heroImageContainerRef.current,
            },
        });

        // 2. create a timeline for the humanoid video
        const humanoidVideoTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: projectsSectionRef.current,
                start: "bottom bottom",
                endTrigger: achivementsSectionRef.current,
                end: "bottom 20%",
                scrub: 2,
                anticipatePin: 1,
                toggleActions: "play pause reverse reset",
            },
        });

        // 3. animate the humanoid video
        humanoidVideoTimeline.fromTo(
            achivementVideoContainerRef.current,
            {
                yPercent: -50,
                ease: "none",
            },
            {
                yPercent: 50,
                ease: "none",
            },
            0
        );
    }, []);

    // return the app
    return (
        <>
            {/* Loading Screen */}
            <LoadingScreen
                isLoading={isLoading}
                onLoadingComplete={handleLoadingComplete}
            />

            <main
                className={`text-white max-w-screen relative bg-black z-10 ${
                    !loadingComplete ? "overflow-hidden h-screen" : ""
                }`}
            >
                {/* Target Cursor */}
                <TargetCursor />

                {/* Navigation Bar */}
                <NavBar navBarRef={navBarRef} />

                {/* Hero and About */}
                <section className="relative">
                    {/* Background Hero Image */}
                    <Hero />

                    {/* About Section */}
                    <About aboutRef={aboutSectionRef} />

                    {/* Hero Image Container */}
                    <div
                        ref={heroImageContainerRef}
                        className="w-full h-screen overflow-hidden absolute top-0 left-0 -z-10"
                    >
                        <img
                            src={HeroImage}
                            alt=""
                            ref={heroImageRef}
                            className="object-cover w-full h-full"
                        />
                    </div>
                </section>

                {/* Projects section */}
                <section className="relative h-fit">
                    {/* main projects component */}
                    <Projects projectsRef={projectsSectionRef} />
                </section>

                {/* Achivements */}
                <section
                    className="relative overflow-hidden flex flex-col bg-black"
                    ref={achivementsSectionRef}
                >
                    {/* Humanoid video container */}
                    <div
                        className="w-full min-h-[75vh] absolute top-0 left-0 flex"
                        ref={achivementVideoContainerRef}
                    >
                        {/* video */}
                        <video
                            src="/humanoid.mp4"
                            preload="none"
                            className="w-auto object-cover brightness-75 flex grow"
                            muted
                            playsInline
                            autoPlay
                            webkit-playsinline="true"
                            loop
                            controls={false}
                        />
                    </div>

                    {/* Achivements */}
                    <Achivements />
                </section>

                {/* Contact Section */}
                <section className="-z-30 relative">
                    {/* Contact Component */}
                    <Contact />

                    {/* Background Image */}
                    <div className="w-screen h-screen fixed top-0 left-0 -z-20 overflow-hidden">
                        <img
                            src={contactCoverImg}
                            alt=""
                            className="w-full h-full object-cover xl:object-bottom"
                        />
                    </div>
                </section>

                {/* Name Animation */}
                <div className="bg-black flex justify-center items-center">
                    <MorphingText
                        texts={[
                            "Aakarsh muskan",
                            "AI/ML Developer",
                            "Fullstack Developer",
                        ]}
                        className="text-[clamp(1.25rem,7vw,32px)] flex grow justify-center items-center"
                    />
                </div>
            </main>
        </>
    );
}

export default App;
