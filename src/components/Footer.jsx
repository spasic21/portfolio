import StrawHat from "./StrawHat.jsx";

const Footer = () => (
    <footer className="c-space pt-4 pb-10">
        <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-black-500"/>
            <StrawHat className="w-7"/>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-black-500"/>
        </div>
        <p className="mt-4 text-center font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white-500">
            End of Log &middot; &copy; {new Date().getFullYear()} Aleksandar Spasic
        </p>
    </footer>
);

export default Footer;
