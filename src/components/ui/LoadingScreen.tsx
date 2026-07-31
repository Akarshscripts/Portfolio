// 1st party imports
import { useEffect, useState, useRef } from "react";

// 3rd party imports
import { gsap } from "../../gsap.config";

// Define the props interface for the LoadingScreen component
interface LoadingScreenProps {
    isLoading: boolean; // Indicates whether assets are still loading
    onLoadingComplete: () => void; // Callback function when loading animation completes
}

/**
 * LoadingScreen Component
 * Displays a loading screen with progress indicator while assets are being loaded.
 * Animates out once loading is complete and progress reaches 100%.
 */
const LoadingScreen = ({
    isLoading,
    onLoadingComplete,
}: LoadingScreenProps) => {
    // State to track loading progress percentage (0-100)
    const [progress, setProgress] = useState(0);

    // State to control visibility of the loading screen
    const [isVisible, setIsVisible] = useState(true);

    // Ref to prevent multiple exit animations from triggering
    const hasAnimatedOut = useRef(false);

    /**
     * Effect: Handle exit animation
     * Triggers the slide-up animation when loading is complete and progress reaches 100%
     * Only runs once due to hasAnimatedOut ref guard
     */
    useEffect(() => {
        // Check if loading is complete, progress is at 100%, and animation hasn't run yet
        if (!isLoading && progress >= 100 && !hasAnimatedOut.current) {
            // Mark animation as triggered to prevent re-runs
            hasAnimatedOut.current = true;

            // Create GSAP timeline for exit animation
            const tl = gsap.timeline({
                onComplete: () => {
                    // Hide the component after animation completes
                    setIsVisible(false);
                    // Notify parent component that loading is complete
                    onLoadingComplete();
                },
            });

            // Animate the loading screen sliding up and out of view
            tl.to(".loading-screen", {
                yPercent: -100,
                duration: 0.8,
                ease: "power3.inOut",
                delay: 0.3, // Small delay before animation starts
            });
        }
    }, [isLoading, progress, onLoadingComplete]);

    /**
     * Effect: Handle progress animation
     * Simulates loading progress with different speeds:
     * - While loading: slower progression up to 90%
     * - After loading: faster progression from 90% to 100%
     */
    useEffect(() => {
        // Set target progress based on loading state
        const targetProgress = isLoading ? 90 : 100;

        // Set animation speed (ms between updates) - faster when finishing
        const speed = isLoading ? 50 : 30;

        // Set increment step - larger steps when finishing for snappier completion
        const step = isLoading ? 1 : 5;

        // Create interval to increment progress
        const interval = setInterval(() => {
            setProgress((prev) => {
                // Stop interval when target is reached
                if (prev >= targetProgress) {
                    clearInterval(interval);
                    return targetProgress;
                }
                // Increment progress, capped at target
                return Math.min(prev + step, targetProgress);
            });
        }, speed);

        // Cleanup: clear interval on unmount or dependency change
        return () => clearInterval(interval);
    }, [isLoading]);

    // Don't render anything if loading screen should be hidden
    if (!isVisible) return null;

    return (
        // Main loading screen container - fixed position, full screen, highest z-index
        <div className="loading-screen fixed inset-0 z-9999 bg-black flex flex-col items-center justify-center">
            {/* Content wrapper with vertical layout */}
            <div className="flex flex-col items-center gap-8">
                {/* Logo/initials section with progress bar */}
                <div className="relative">
                    {/* Main logo text */}
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-wider">
                        PS
                    </h1>
                    {/* Progress bar container */}
                    <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-white/20">
                        {/* Animated progress bar fill */}
                        <div
                            className="h-full bg-white transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
                {/* Status text - changes when loading completes */}
                <p className="text-white/60 text-sm tracking-widest uppercase">
                    {progress < 100 ? "Loading..." : "Welcome"}
                </p>
                {/* Percentage display */}
                <span className="text-white/40 text-xs font-mono">
                    {Math.min(progress, 100)}%
                </span>
            </div>
        </div>
    );
};

export default LoadingScreen;
