// 1st party imports
import { type ReactNode } from "react";

// sub components import
import { TypingAnimation } from "@/components/ui/typing-animation";

// create types
interface AnimateCardProps {
    children: ReactNode;
    textArr: string[];
}

function CardAnimated({ children, textArr }: AnimateCardProps) {
    return (
        <div className="w-full h-full ui-card relative">
            <div className="flex items-center absolute top-4 left-4 gap-x-2">
                <span className="p-1.25 bg-[#ff605c] rounded-full w-1 h-1"></span>
                <span className="p-1.25 bg-[#ffbd44] rounded-full w-1 h-1"></span>
                <span className="p-1.25 bg-[#00ca4e] rounded-full w-1 h-1"></span>
            </div>
            {children}
            <span className="absolute bottom-4 left-4 text-green-400 font-background-text text-[clamp(0.5rem,3.5vw,20px)]">
                ${" "}
                <TypingAnimation
                    className="font-background-text leading-0"
                    cursorStyle={"underscore"}
                    showCursor={true}
                    blinkCursor={true}
                    loop={true}
                    words={textArr}
                />
            </span>
        </div>
    );
}

export default CardAnimated;
