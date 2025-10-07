import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header className="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center">
            <h1 className="text-2xl font-bold">AI Product Analyzer</h1>
            <nav>
                <Link to="/" className="mr-4 hover:underline">
                    Home
                </Link>
                <Link to="/history" className="hover:underline">
                    History
                </Link>
            </nav>
        </header>
    );
};

export default Header;
