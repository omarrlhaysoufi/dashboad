import AuthenticatedLayout from "../Layouts/AuthenticatedLayout";
import { usePage } from "@inertiajs/react";

export default function Profile() {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout>
            <h1 className="text-2xl font-bold mb-4">Profile</h1>

            <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-md">
                <p className="mb-2"><strong>Name:</strong> {auth.user.name}</p>
                <p className="mb-2"><strong>Email:</strong> {auth.user.email}</p>
                <p><strong>Joined:</strong> {new Date(auth.user.created_at).toLocaleDateString()}</p>
            </div>
        </AuthenticatedLayout>
    );
}
