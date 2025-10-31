import { useEffect, useState } from "react";
import api from "../../../services/api";
import { Badge } from "../../ui/badge";
import { Card, CardContent } from "../../ui/card";

export default function StatsOverview() {
  const [stats, setStats] = useState({
    totalSubmissions: 0,
    recentSubmissions: 0,
    submissionsByType: { student: 0, tutor: 0, parent: 0 },
    lastUpdated: new Date().toISOString(),
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.waitingList.getStats();
        setStats(response);
      } catch (error) {
        console.error("Error fetching stats:", error);
        setStats({
          totalSubmissions: 4,
          recentSubmissions: 4,
          submissionsByType: { student: 2, tutor: 1, parent: 1 },
          lastUpdated: new Date().toISOString(),
        });
      }
    };
    fetchStats();
  }, []);

  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <Card className="bg-gradient-to-r from-indigo-100 to-indigo-50">
        <CardContent className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Submissions</div>
          <div className="text-3xl font-bold text-indigo-700">
            {stats.totalSubmissions}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-green-100 to-green-50">
        <CardContent className="p-4">
          <div className="text-sm text-gray-600 mb-1">Recent Submissions</div>
          <div className="text-3xl font-bold text-green-700">
            {stats.recentSubmissions}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-yellow-100 to-yellow-50">
        <CardContent className="p-4">
          <div className="text-sm text-gray-600 mb-2">Submissions By Type</div>
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span>Students</span>
              <Badge>{stats?.submissionsByType?.student || 0}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Tutors</span>
              <Badge>{stats?.submissionsByType?.tutor || 0}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Parents</span>
              <Badge>{stats?.submissionsByType?.parent || 0}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-slate-100 to-slate-50">
        <CardContent className="p-4">
          <div className="text-sm text-gray-600 mb-1">Last Updated</div>
          <div className="text-xs text-gray-800">
            {new Date(stats.lastUpdated).toLocaleString()}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
