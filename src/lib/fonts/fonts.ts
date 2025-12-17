import localFont from "next/font/local";


export const vazir = localFont({
    src: [
        {
            path: "../../../public/fonts/vazir/Vazir-Thin-FD-WOL.woff2",
            weight: "100",
            style: "normal",
        },
        {
            path: "../../../public/fonts/vazir/Vazir-Light-FD-WOL.woff2",
            weight: "300",
            style: "normal",
        },
        {
            path: "../../../public/fonts/vazir/Vazir-FD-WOL.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "../../../public/fonts/vazir/Vazir-Medium-FD-WOL.woff2",
            weight: "500",
            style: "normal",
        },
        {
            path: "../../../public/fonts/vazir/Vazir-Bold-FD-WOL.woff2",
            weight: "700",
            style: "normal",
        },
    ],
    variable: "--font-sans-persian",
    display: "swap",
});


export const latinSans = localFont({
    src: [
        {
            path: "../../../public/fonts/inter/Inter-Regular.woff2",
            weight: "400",
            style: "normal",
        },
    ],
    variable: "--font-sans-latin",
    display: "swap",
});
