"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return; // Still loading
    if (!session) {
      router.push("/login");
    }
  }, [session, status, router]);

  if (status === "loading") {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">User Information</h2>
            <div className="space-y-2">
              <p>
                <strong>Name:</strong> {session.user.name}
              </p>
              <p>
                <strong>Email:</strong> {session.user.email}
              </p>
              <p>
                <strong>Role:</strong>
                <span
                  className={`ml-2 px-2 py-1 rounded text-sm font-medium ${
                    session.user.role === "admin"
                      ? "bg-red-100 text-red-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {session.user.role || "user"}
                </span>
              </p>
              <p>
                <strong>User ID:</strong> {session.user.id}
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Session Status</h2>
            <div className="space-y-2">
              <p>
                <strong>Status:</strong>{" "}
                <span className="text-green-600">Authenticated</span>
              </p>
              <p>
                <strong>Session Active:</strong> Yes
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">
            {session.user.role === "admin" ? "Admin Panel" : "Welcome Message"}
          </h2>
          {session.user.role === "admin" ? (
            <div className="space-y-4">
              <p className="text-gray-700">
                You have administrator privileges. You can access admin-only
                features and manage the application.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 p-4 rounded border border-red-200">
                  <h3 className="font-semibold text-red-800">
                    User Management
                  </h3>
                  <p className="text-sm text-red-600">Manage all users</p>
                </div>
                <div className="bg-red-50 p-4 rounded border border-red-200">
                  <h3 className="font-semibold text-red-800">
                    System Settings
                  </h3>
                  <p className="text-sm text-red-600">Configure application</p>
                </div>
                <div className="bg-red-50 p-4 rounded border border-red-200">
                  <h3 className="font-semibold text-red-800">Analytics</h3>
                  <p className="text-sm text-red-600">View system analytics</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-700">
              You are successfully logged in to your dashboard. This is a
              protected route that requires authentication to access. You can
              now navigate through the application with full access to your
              account.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
