import {
  ArrowDown,
  ArrowUp,
  Award,
  Calendar,
  CreditCard,
  DollarSign,
  Download,
  Eye,
  PoundSterling,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../../../services/api";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";

const RevenueDashboard = ({ admin }) => {
  const [revenueData, setRevenueData] = useState({
    total_platform_revenue: 0,
    total_tutor_payouts: 0,
    total_transactions: 0,
    average_commission: 0,
    monthly_revenue: {},
    tutor_revenue_data: {},
    commission_rate: 0.2,
  });
  const [subscriptionPricing, setSubscriptionPricing] = useState({});
  const [monthlySummary, setMonthlySummary] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRevenueDashboard();
    fetchSubscriptionPricing();
    fetchMonthlySummary();
  }, []);

  const fetchRevenueDashboard = async () => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/admin/revenue/dashboard?admin_id=${admin.id}`,
      );
      if (response.ok) {
        const data = await response.json();
        setRevenueData(data);
      }
    } catch (error) {
      console.error("Error fetching revenue dashboard:", error);
    }
  };

  const fetchSubscriptionPricing = async () => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/admin/revenue/subscription-pricing`,
      );
      if (response.ok) {
        const data = await response.json();
        setSubscriptionPricing(data.subscription_tiers);
      }
    } catch (error) {
      console.error("Error fetching subscription pricing:", error);
    }
  };

  const fetchMonthlySummary = async () => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/admin/revenue/monthly-summary?admin_id=${admin.id}`,
      );
      if (response.ok) {
        const data = await response.json();
        setMonthlySummary(data);
      }
    } catch (error) {
      console.error("Error fetching monthly summary:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(amount);
  };

  const getMonthlyGrowth = () => {
    const months = Object.keys(revenueData.monthly_revenue).sort();
    if (months.length < 2) return { percentage: 0, direction: "up" };

    const currentMonth = parseFloat(
      revenueData.monthly_revenue[months[months.length - 1]] || 0,
    );
    const previousMonth = parseFloat(
      revenueData.monthly_revenue[months[months.length - 2]] || 0,
    );

    if (previousMonth === 0) return { percentage: 0, direction: "up" };

    const growth = ((currentMonth - previousMonth) / previousMonth) * 100;
    return {
      percentage: Math.abs(growth).toFixed(1),
      direction: growth >= 0 ? "up" : "down",
    };
  };

  const growth = getMonthlyGrowth();

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Platform Revenue Dashboard
        </h1>
        <p className="text-gray-600">
          Track your I Learn Tutors platform earnings and performance
        </p>
      </div>

      {/* Revenue Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">
                  Total Platform Revenue
                </p>
                <p className="text-3xl font-bold">
                  {formatCurrency(revenueData.total_platform_revenue)}
                </p>
                <div className="flex items-center mt-2">
                  {growth.direction === "up" ? (
                    <ArrowUp className="w-4 h-4 mr-1" />
                  ) : (
                    <ArrowDown className="w-4 h-4 mr-1" />
                  )}
                  <span className="text-sm">
                    {growth.percentage}% vs last month
                  </span>
                </div>
              </div>
              <PoundSterling className="w-12 h-12 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">
                  Total Transactions
                </p>
                <p className="text-3xl font-bold">
                  {revenueData.total_transactions.toLocaleString()}
                </p>
                <p className="text-blue-100 text-sm mt-2">Sessions processed</p>
              </div>
              <CreditCard className="w-12 h-12 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">
                  Average Commission
                </p>
                <p className="text-3xl font-bold">
                  {formatCurrency(revenueData.average_commission)}
                </p>
                <p className="text-purple-100 text-sm mt-2">
                  {revenueData.commission_rate * 100}% per session
                </p>
              </div>
              <Target className="w-12 h-12 text-purple-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium">
                  This Month
                </p>
                <p className="text-3xl font-bold">
                  {formatCurrency(monthlySummary.total_revenue || 0)}
                </p>
                <p className="text-orange-100 text-sm mt-2">
                  {monthlySummary.total_sessions || 0} sessions
                </p>
              </div>
              <Calendar className="w-12 h-12 text-orange-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Your Revenue Models */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-green-600" />
              Your Revenue Models
            </CardTitle>
            <CardDescription>
              How you earn money from I Learn Tutors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border border-green-200 bg-green-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-green-800">
                    Commission Model
                  </h4>
                  <Badge variant="success">Active</Badge>
                </div>
                <p className="text-green-700 text-sm mb-2">
                  20% commission on every session
                </p>
                <div className="text-2xl font-bold text-green-800">
                  {formatCurrency(revenueData.total_platform_revenue)}
                </div>
                <p className="text-xs text-green-600">
                  Total commission earned
                </p>
              </div>

              <div className="border border-blue-200 bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-blue-800">
                    Subscription Model
                  </h4>
                  <Badge variant="secondary">Available</Badge>
                </div>
                <p className="text-blue-700 text-sm mb-2">
                  Monthly fees from tutors
                </p>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>Basic:</span>
                    <span className="font-medium">
                      {formatCurrency(
                        subscriptionPricing.basic?.monthly_fee || 29.99,
                      )}
                      /month
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Premium:</span>
                    <span className="font-medium">
                      {formatCurrency(
                        subscriptionPricing.premium?.monthly_fee || 49.99,
                      )}
                      /month
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pro:</span>
                    <span className="font-medium">
                      {formatCurrency(
                        subscriptionPricing.pro?.monthly_fee || 99.99,
                      )}
                      /month
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Revenue Generating Tutors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="w-5 h-5 mr-2 text-yellow-600" />
              Top Revenue Tutors
            </CardTitle>
            <CardDescription>
              Tutors generating the most platform revenue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(revenueData.tutor_revenue_data)
                .sort(
                  (a, b) =>
                    b[1].total_generated_revenue - a[1].total_generated_revenue,
                )
                .slice(0, 5)
                .map(([tutorId, data], index) => (
                  <div
                    key={tutorId}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">
                          {data.tutor_name || "Unknown Tutor"}
                        </p>
                        <p className="text-sm text-gray-600">
                          {data.total_sessions} sessions
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">
                        {formatCurrency(data.total_generated_revenue)}
                      </p>
                      <p className="text-xs text-gray-500">revenue generated</p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Revenue Trend */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
              Revenue Trend
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </CardTitle>
          <CardDescription>Monthly platform revenue over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(revenueData.monthly_revenue)
              .sort()
              .slice(-6) // Last 6 months
              .map(([month, revenue]) => (
                <div
                  key={month}
                  className="p-4 border border-gray-200 rounded-lg"
                >
                  <div className="text-sm text-gray-600 mb-1">{month}</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {formatCurrency(revenue)}
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Revenue Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="w-5 h-5 mr-2 text-purple-600" />
            Revenue Configuration
          </CardTitle>
          <CardDescription>
            Manage your platform monetization settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">Commission Settings</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span>Standard Commission Rate</span>
                  <Badge variant="success">
                    {revenueData.commission_rate * 100}%
                  </Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span>Premium Member Rate</span>
                  <Badge variant="secondary">15%</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span>Pro Member Rate</span>
                  <Badge variant="outline">10%</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Quick Actions</h4>
              <div className="space-y-2">
                <Button className="w-full justify-start" variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  View Detailed Reports
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Tutor Subscriptions
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export Financial Data
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RevenueDashboard;
