// local imports
import { appConfig } from "../constants";

// declare types
interface props {
    navBarRef: React.RefObject<HTMLElement | null>;
}

function NavBar({ navBarRef }: props) {
    return (
        // Navigation bar container - fixed at top
        <nav
            className="w-full flex justify-around pt-4 fixed top-0 left-0 z-50"
            ref={navBarRef}
        >
            {/* Main content wrapper */}
            <div className="w-11/12 md:w-[98%] justify-between items-center flex">
                {/* Logo/Name section */}
                <div className="">
                    {/* Primary name heading */}
                    <h4 className="font-primary-text text-[clamp(1rem,3vw,20px)]">
                        {appConfig.userName}
                    </h4>
                    {/* Portfolio subtitle */}
                    <h6 className="font-secondary-text -mt-[1vh] text-[clamp(1rem,3vw,20px)] text-light-blue">
                        PORTFOLIO
                    </h6>
                </div>
                {/* Resume button */}
                <a
                    href={appConfig.resumePath}
                    download={appConfig.resumeDownloadName}
                >
                    <button className="custom-btn cursor-target text-[clamp(1rem,3vw,20px)]!">
                        Resume
                    </button>
                </a>
            </div>
        </nav>
    );
}

export default NavBar;
