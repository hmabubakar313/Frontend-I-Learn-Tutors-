import { useUser } from "@clerk/clerk-react";
import PageLayout from "@/app-layout/PageLayout";
// import { SubscriptionTiers } from "@/components/SubscriptionTiers";

export default function SubscriptionPlan() {
  const { user } = useUser();

  return (
    <PageLayout title="Your Subscription">
      <div className="p-8">
        {user?.subscription_status === "active" ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-green-800 mb-4">
              ✅ Active Subscription
            </h2>
            <p className="text-green-700 mb-4">
              You have an active subscription with full access to all features.
            </p>
            <div className="space-y-2">
              <p>
                <strong>Plan:</strong> {user?.subscription_plan || "Premium"}
              </p>
              <p>
                <strong>Status:</strong> Active
              </p>
              <p>
                <strong>Next Billing:</strong>{" "}
                {user?.next_billing_date || "Contact support for details"}
              </p>
            </div>
          </div>
        ) : user?.subscription_status === "trial" ? (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-blue-800 mb-4">
              🎯 Trial Account
            </h2>
            <p className="text-blue-700 mb-4">
              You're currently on a free trial with access to all features.
            </p>
            <div className="space-y-2">
              <p>
                <strong>Plan:</strong> Trial
              </p>
              <p>
                <strong>Status:</strong> Trial Active
              </p>
              <p>
                <strong>Trial Ends:</strong>{" "}
                {user?.trial_end_date || "Contact support for details"}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-yellow-800 mb-4">
              ⚠️ No Active Subscription
            </h2>
            <p className="text-yellow-700 mb-4">
              You don't have an active subscription. Subscribe to unlock all
              features.
            </p>
          </div>
        )}

        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Available Plans
          </h2>
          {/* <SubscriptionTiers /> */}
        </div>
      </div>
    </PageLayout>
  );
}
