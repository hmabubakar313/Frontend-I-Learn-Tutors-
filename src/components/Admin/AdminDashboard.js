import { useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { AdminOverview } from "./components/AdminOverview";
import RevenueDashboard from "./components/RevenueDashboard";
import { TutorApplications } from "./components/TutorsApplications";
import AdminEmailTab from "./EmailsTab/AdminEmailsTab";
import ProfilesDashboard from "./ProfilesDashboard/ProfilesDashboard";
import PageLayout from "@/app-layout/PageLayout";
import TutorApplicationManager from "../TutorApplicationManager";
import GamificationPage from "./Gamification/Page";
import MathKingdomPage from "./Gamification/MathKingdom/Page";

const AdminDashboard = () => {
	const [currentView, setCurrentView] = useState("overview");

	// const menuItems = [
	//   { id: "overview", label: "Dashboard Overview", path: "/admin" },
	//   {
	//     id: "tutor-applications",
	//     label: "Tutor Applications",
	//     path: "/admin/applications",
	//   },
	//   { id: "tutor-management", label: "Active Tutors", path: "/admin/tutors" },
	//   { id: "revenue", label: "Revenue Analytics", path: "/admin/revenue" },
	//   { id: "sessions", label: "Live Sessions", path: "/admin/sessions" },
	//   { id: "waiting-list", label: "Waiting List", path: "/admin/waiting-list" },
	//   { id: "emails", label: "Emails", path: "/admin/emails" },
	// ];

	return (
		<Routes>
			<Route path="/dashboard" element={<AdminOverview />} />
			<Route path="/revenue" element={<RevenueDashboard />} />
			<Route path="/applications" element={<TutorApplications />} />
			<Route path="/tutors" element={<TutorApplicationManager />} />

			{/* <Route path="/create-tutor" element={<ManualTutorCreation  />} /> */}
			<Route path="/students" element={<StudentManagement />} />
			<Route path="/sessions" element={<SessionManagement />} />
			<Route path="/analytics" element={<AdminAnalytics />} />
			<Route path="/settings" element={<AdminSettings />} />
			<Route path="/waiting-list" element={<ProfilesDashboard />} />
			<Route path="/emails" element={<AdminEmailTab />} />
			<Route path="/gamification">
				<Route index element={<GamificationPage />} />
				<Route path="math-kingdom" element={<MathKingdomPage />} />
			</Route>
		</Routes>
	);
};

// Other components (TutorManagement, StudentManagement, etc.) would be implemented similarly
const TutorManagement = () => (
	<div className="p-8">
		<h1 className="text-3xl font-bold text-gray-900 mb-4">Tutor Management</h1>
		<p className="text-gray-600">Manage active tutors and their performance</p>
		{/* Tutor management content */}
	</div>
);

const StudentManagement = () => (
	<div className="p-8">
		<h1 className="text-3xl font-bold text-gray-900 mb-4">Student Management</h1>
		<p className="text-gray-600">View and manage student accounts</p>
		{/* Student management content */}
	</div>
);

const SessionManagement = () => (
	<PageLayout title="Session Management">
		<p className="text-gray-600">Monitor and manage tutoring sessions</p>
		{/* Session management content */}
	</PageLayout>
);

const AdminAnalytics = () => (
	<div className="p-8">
		<h1 className="text-3xl font-bold text-gray-900 mb-4">Analytics</h1>
		<p className="text-gray-600">Platform performance and insights</p>
		{/* Analytics content */}
	</div>
);

const AdminSettings = () => (
	<div className="p-8">
		<h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
		<p className="text-gray-600">Platform configuration and settings</p>
		{/* Settings content */}
	</div>
);

export default AdminDashboard;
