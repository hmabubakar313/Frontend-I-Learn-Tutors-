import PageLayout from "@/app-layout/PageLayout";

export default function GamesPage() {
	const authToken = localStorage.getItem("authToken");
	return (
		<PageLayout title="Games">
			<iframe src={`http://localhost:5173?token=${authToken}`} style={{ width: "100%", height: "auto", aspectRatio: 16 / 9 }}></iframe>
		</PageLayout>
	);
}
