import {
  DollarSign,
  Edit,
  Eye,
  MousePointer,
  Pause,
  Play,
  Plus,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const AdDashboard = () => {
  const [dashboardStats, setDashboardStats] = useState({
    totalAds: 0,
    activeAds: 0,
    totalImpressions: 0,
    totalClicks: 0,
    overallCTR: 0,
    totalRevenue: 0,
  });

  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sample data for demonstration
  const sampleAds = [
    {
      id: "1",
      title: "Khan Academy Plus",
      description: "Advanced math courses for students",
      placement: "banner",
      category: "education",
      active: true,
      impressions: 15420,
      clicks: 340,
      ctr: 2.21,
      revenue: 156.78,
      priceModel: "cpm",
      price: 2.5,
    },
    {
      id: "2",
      title: "Oxford Reading Tree",
      description: "Digital reading program",
      placement: "sidebar",
      category: "reading",
      active: true,
      impressions: 8930,
      clicks: 210,
      ctr: 2.35,
      revenue: 89.3,
      priceModel: "cpm",
      price: 1.8,
    },
    {
      id: "3",
      title: "Scratch Programming",
      description: "Learn coding through projects",
      placement: "popup",
      category: "programming",
      active: false,
      impressions: 3200,
      clicks: 95,
      ctr: 2.97,
      revenue: 285.0,
      priceModel: "cpc",
      price: 3.0,
    },
  ];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Using sample data for demonstration
      setDashboardStats({
        totalAds: 12,
        activeAds: 8,
        totalImpressions: 27550,
        totalClicks: 645,
        overallCTR: 2.34,
        totalRevenue: 531.08,
      });

      setAds(sampleAds);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAdStatus = async (adId) => {
    try {
      const updatedAds = ads.map((ad) =>
        ad.id === adId ? { ...ad, active: !ad.active } : ad,
      );
      setAds(updatedAds);
    } catch (error) {
      console.error("Error toggling ad status:", error);
    }
  };

  const StatCard = ({ title, value, icon: Icon, trend, subtitle }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
          </div>
          <div className="flex items-center space-x-2">
            <Icon className="h-8 w-8 text-blue-600" />
            {trend && (
              <span className="text-sm text-green-600 font-medium">
                +{trend}%
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Advertising Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Manage your advertising campaigns and track performance
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Revenue"
          value={`£${dashboardStats.totalRevenue.toFixed(2)}`}
          icon={DollarSign}
          trend={12.5}
          subtitle="This month"
        />
        <StatCard
          title="Total Impressions"
          value={dashboardStats.totalImpressions.toLocaleString()}
          icon={Eye}
          trend={8.2}
          subtitle="All time"
        />
        <StatCard
          title="Total Clicks"
          value={dashboardStats.totalClicks.toLocaleString()}
          icon={MousePointer}
          trend={15.3}
          subtitle="All time"
        />
        <StatCard
          title="Average CTR"
          value={`${dashboardStats.overallCTR}%`}
          icon={TrendingUp}
          trend={5.1}
          subtitle="Click-through rate"
        />
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Active Campaigns</h2>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create New Ad
          </Button>
        </div>

        <div className="grid gap-4">
          {ads.map((ad) => (
            <Card key={ad.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{ad.title}</h3>
                      <p className="text-gray-600 text-sm">{ad.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant={ad.active ? "default" : "secondary"}>
                          {ad.active ? "Active" : "Paused"}
                        </Badge>
                        <Badge variant="outline">{ad.placement}</Badge>
                        <Badge variant="outline">{ad.category}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 text-sm">
                    <div className="text-center">
                      <p className="font-semibold">
                        {ad.impressions.toLocaleString()}
                      </p>
                      <p className="text-gray-500">Impressions</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">
                        {ad.clicks.toLocaleString()}
                      </p>
                      <p className="text-gray-500">Clicks</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">{ad.ctr}%</p>
                      <p className="text-gray-500">CTR</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">£{ad.revenue.toFixed(2)}</p>
                      <p className="text-gray-500">Revenue</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleAdStatus(ad.id)}
                    >
                      {ad.active ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdDashboard;
