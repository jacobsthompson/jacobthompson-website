import {useState, useEffect} from "react";
import Galaxy from "./Galaxy";
import Header from "./Header";
import Planets from "./Planet";
import Modal from "./Modal";
import {MobileInfoCards} from "./InfoCard";
import {JTWatermark} from "./Watermark";
import '../stylesheets/mainpage.css';
import {
    preloadImages, flattenImages,
    DuckImage, EllisTom,
    Fliers,
    Headshot,
    Logos, MoreClients,
    PASCImage,
    SocialMedia, StoryWorks,
    SunsetMediaWave,
    Thumbnails,
    ThumbnailShowcase
} from "./Images";


const srcs = [
    ['Daily Dominos', 'assets/planets/planet-Domino.png', 'A mexican train dominos inspired Web Daily Game. Connect all 16 dominos as quickly as possible. Intuitive user interactions, satisfying gameplay, clean UI/UX, and a comprehensive placement validation algorithm make this my best work. Programmed in React and Javascript.', '2026', 'https://dailydominos.com/', 'external', 'Coding'],
    ['Balloons and Burgers', 'assets/planets/planet-BK.png', 'A web project that links the live location of WindBorne Solution weather balloons with the geolocations of Burger Kings around the world. Programmed in Node.js, MapLibre GL, JSON, Python, and the WindBorne API.', '2025', 'https://balloons-and-burgers.vercel.app/', 'external', 'Coding'],
    ['Sunset Media Wave', 'assets/planets/planet-SMW.png', 'Sunset Media Wave is a non-profit youth program and the largest archive of high school art online. I have been a Web Developer and Design Consultant at SMW for 5 years. I design posts and improve categorization and searching. Programmed in WordPress, Elementor, and HTML/CSS.', '2021-', 'https://www.sunsetmediawave.org/', 'external', 'Coding'],
    ['PASC', 'assets/planets/planet-PASC.png', 'The Progress Assessment Scheduling Calendar is a proprietary application developed during my Capstone Internship, with the U.S Department of State Diplomacy Lab, as Project Manager, Frontend Developer, and UI/UX Designer. Programmed in React.JS, Electron, Flask Python, and PostgreSQL.', '2024', 'https://www.youtube.com/embed/2DXrCV1i6EI', 'internal', 'Coding'],
    ['Gotham City Outpost', 'assets/planets/planet-GCO.png', 'A full website redesign project for Gotham City Outpost, a third-space boutique in the Southside Mall in Oneonta, NY. Designed in Figma and implemented in Wordpress.',  '2026', 'https://gothamcityoutpost.com/', 'external', 'Coding'],
    ['UC Merced', 'assets/planets/planet-UCM.png', 'My portfolio of promotional assets I made as the Team Lead and Graphic Designer for the UC Merced Marketing Communications Social Media Team. Designs include fliers, logos, thumbnails, and social media posts. Made in Adobe Illustrator.', '2023-2025', null, 'internal', 'Design'],
    ['A Digital Duck', 'assets/planets/planet-Duck.png', 'My final project for my freshman year Creative Coding class. An interactive simulator of a AI duck that eats, swims, walks, and quacks. Pick up the ducks or feed them breadcrumbs. Programmed in Processing Java and P5.JS. Featured at the 2021 GAMWS Winter Showcase.', '2021', "https://editor.p5js.org/jacobsthompson/full/KRplqbcFJ", 'internal', 'Coding'],
    ['River Cleanup', 'assets/planets/planet-River.png', 'My final project for my sophomore year Biological Conservation class. A high-score game about the real life goal of filtering trash, oil, and diseases out of water while leaving fish and plant life alone. Programmed in Processing Java and P5.JS.', '2022', "https://editor.p5js.org/jacobsthompson/full/eJ2FqNfXT", 'internal', 'Coding'],
    ['Graphic Design', 'assets/planets/planet-Ai.png', 'My portfolio of freelance Graphic Design work made over the years for a wide variety of clients, including: Sunset Media Wave, Uncivilized, Swell Foop, Ellis Tom, etc. Made in Adobe Illustrator and Adobe Photoshop.', '2019-', null, 'internal', 'Design'],
    ['Video Projects', 'assets/planets/planet-Vid.png', 'A collection of videography projects made solo, including filming and editing. The two most recent projects are a promotional video for the Caroga Arts SPACE music program during my time as the AV Intern, and the NCTC Satellite acting program.', '2026', ['https://www.youtube.com/watch?v=oC9r0R37Pew','https://www.youtube.com/watch?v=mCjBlTg-3oo'], 'internal', 'Design']
];

const mobileSrcs = [
    srcs[4],
    srcs[9],
    srcs[0],
    srcs[5],
    srcs[1],
    srcs[3],
    srcs[2],
    srcs[6],
    srcs[7],
    srcs[8]
];


function isMobileDevice() {
    const hasCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const mobileUA = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(navigator.userAgent);

    const isIPadSafari = /macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1;

    const isDesktopUA = /windows nt|macintosh|linux x86_64/i.test(navigator.userAgent)
        && !/android|iphone|ipad/i.test(navigator.userAgent)
        && !isIPadSafari;

    if (isDesktopUA) return false;

    return hasCoarsePointer || mobileUA || isIPadSafari;
}

function usePageScale(maxWidth = 1663, maxHeight = 860, minWidth = 320, minHeight = 320, minScale = 0.325){
    const [scale, setScale] = useState(1);

    useEffect(() => {
        const calculateScale = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;

            const progressWidth = (width - minWidth) / (maxWidth - minWidth);
            const progressHeight = (height - minHeight) / (maxHeight - minHeight);
            const rawScaleWidth = minScale + (1 - minScale) * progressWidth;
            const rawScaleHeight = minScale + (1 - minScale) * progressHeight;
            setScale(Math.min(1, Math.max(minScale, Math.min(rawScaleWidth, rawScaleHeight))));
        };

        calculateScale(); // run on mount
        window.addEventListener('resize', calculateScale);
        return () => window.removeEventListener('resize', calculateScale);
    }, [maxWidth, minWidth, minScale]);

    return scale;
}

export default function MainPage() {
    const [toggleModal, setToggleModal] = useState(false);
    const [modalSrc, setModalSrc] = useState(null);
    const scale = usePageScale();

    const [isMobile, setIsMobile] = useState(isMobileDevice());

    const handleToggleModal = (src) => {
        setToggleModal(!toggleModal);
        setModalSrc(src);
    }

    const [doneLoading, setDoneLoading] = useState(false);

    useEffect(() => {
        const CloudShowcase = `https://res.cloudinary.com/dwrjdndw4/image/upload/f_webp,q_auto,w_1000`;
        const CloudCarousel = `https://res.cloudinary.com/dwrjdndw4/image/upload/f_webp,q_auto,w_500`;

        const allImages = flattenImages([
            PASCImage, DuckImage, Headshot,
            ...Fliers,
            ...Thumbnails,
            ...ThumbnailShowcase,
            ...Logos,
            ...SocialMedia,
            ...SunsetMediaWave,
            ...StoryWorks,
            ...EllisTom,
            ...MoreClients,
        ]);

        Promise.all([
            preloadImages(allImages.map(src => CloudShowcase + src)),
            preloadImages(allImages.map(src => CloudCarousel + src)),
        ]).then(() => setDoneLoading(true));
    }, []);

    return (
        <div className={`main-page ${isMobile}`}>
            <Header title={"jacob thompson"} subtitle={"web developer"}/>
            <div className={`center-content-container ${(isMobile && window.innerWidth <= 500)}`}>
                <Galaxy scale={scale} toggleModal={handleToggleModal} doneLoading={doneLoading}/>
                <Planets srcPlanets={srcs} toggleModal={handleToggleModal} isPaused={toggleModal} scale={scale}/>
            </div>
            { (isMobile) && (
                <div className="mobile-projects">
                    <MobileInfoCards srcs={mobileSrcs} toggleModal={handleToggleModal}/>
                </div>
            )}
            <Modal src={modalSrc} toggleModal={handleToggleModal} toggled={toggleModal}/>
            <JTWatermark/>
        </div>
    );
}