import AuthenticatedLayout from "../Layouts/AuthenticatedLayout";
import { useAppContext } from "../Contexts/AppContext";

export default function Settings() {
    const { darkMode, setDarkMode, lang, setLang } = useAppContext();

    return (
        <AuthenticatedLayout>
            <h1 className="text-2xl font-bold mb-4">Settings</h1>

            <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-md">
                <div className="mb-4">
                    <label className="mr-2 font-semibold">Dark Mode:</label>
                    <input
                        type="checkbox"
                        checked={darkMode}
                        onChange={() => setDarkMode(!darkMode)}
                    />
                </div>

                <div>
                    <label className="mr-2 font-semibold">Language:</label>
                    <select
                        value={lang}
                        onChange={(e) => setLang(e.target.value)}
                        className="border p-1 dark:bg-gray-700"
                    >
                        <option value="EN">English</option>
                        <option value="FR">Français</option>
                    </select>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
