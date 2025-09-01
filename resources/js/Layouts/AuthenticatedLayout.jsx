import { Link, usePage } from "@inertiajs/react";
import { useAppContext } from "../Contexts/AppContext";
import { FaHome, FaUser, FaUsers, FaCog, FaMoon, FaSun } from "react-icons/fa";

export default function AuthenticatedLayout({ children }) {
    const { auth } = usePage().props;
    const { darkMode, setDarkMode } = useAppContext();

    return (
        <div className={darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}>
            <div className="flex">
                {/* Sidebar */}
                <aside className={`${darkMode ? "bg-gray-800" : "bg-white"} w-64 min-h-screen p-4`}>
                    <h2 className="text-2xl font-bold mb-6">My Dashboard</h2>
                    <nav className="space-y-3">
                        <Link href="/dashboard" className="flex items-center space-x-2">
                            <FaHome /> <span>Dashboard</span>
                        </Link>
                        <Link href="/profile" className="flex items-center space-x-2">
                            <FaUser /> <span>Profile</span>
                        </Link>
                        <Link href="/users" className="flex items-center space-x-2">
                            <FaUsers /> <span>Users</span>
                        </Link>
                        <Link href="/settings" className="flex items-center space-x-2">
                            <FaCog /> <span>Settings</span>
                        </Link>
                    </nav>
                </aside>

                {/* Main */}
                <div className="flex-1">
                    {/* Topbar */}
                    <header className={`${darkMode ? "bg-gray-800" : "bg-white"} shadow p-4 flex justify-between items-center`}>
                        <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full">
                            {darkMode ? <FaSun /> : <FaMoon />}
                        </button>
                        <div className="flex items-center space-x-2">
                            <img src={`https://ui-avatars.com/api/?name=${auth.user.name}`} alt="avatar" className="w-8 h-8 rounded-full" />
                            <span>{auth.user.name}</span>
                        </div>
                    </header>

                    <main className="p-6">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
