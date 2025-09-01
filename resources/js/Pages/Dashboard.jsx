import AuthenticatedLayout from "../Layouts/AuthenticatedLayout";
import { FaUsers, FaUserCheck, FaChartLine } from "react-icons/fa";

export default function Dashboard({ stats, latestUsers }) {
    return (
        <AuthenticatedLayout>
            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>


                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-white dark:bg-gray-800 shadow rounded flex items-center space-x-3">
                    <FaUsers className="text-3xl text-blue-500" />
                    <div>
                        <p className="text-gray-500 dark:text-gray-300">Total Users</p>
                        <p className="text-xl font-bold">{stats.totalUsers}</p>
                    </div>
                </div>

                <div className="p-4 bg-white dark:bg-gray-800 shadow rounded flex items-center space-x-3">
                    <FaUserCheck className="text-3xl text-green-500" />
                    <div>
                        <p className="text-gray-500 dark:text-gray-300">Active Users</p>
                        <p className="text-xl font-bold">{stats.activeUsers}</p>
                    </div>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 shadow rounded flex items-center space-x-3">
                    <FaChartLine className="text-3xl text-purple-500" />
                    <div>
                        <p className="text-gray-500 dark:text-gray-300">Growth</p>
                        <p className="text-xl font-bold">{stats.growth}</p>
                    </div>
                </div>
            </div>


            <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
                <h2 className="text-lg font-bold mb-4">Latest Users</h2>
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-200 dark:bg-gray-700">
                            <th className="p-2">Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {latestUsers.map(user => (
                            <tr key={user.id} className="border-b">
                                <td className="p-2">{user.name}</td>
                                <td>{user.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}

