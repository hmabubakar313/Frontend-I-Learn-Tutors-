import {
  CheckCircle,
  Download,
  Eye,
  Shield,
  Trash2,
  Video,
  VideoOff,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const GDPRRecordingManager = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [recordings, setRecordings] = useState([]);
  const [_consents, setConsents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [currentConsentRequest, setCurrentConsentRequest] = useState(null);

  // Consent text for recording
  const recordingConsentText = `I consent to this tutoring session being recorded for educational purposes.

I understand that:
• The recording will be stored securely on I Learn Tutors' servers
• The recording will be automatically deleted after 30 days
• Only session participants can access the recording
• I can withdraw this consent at any time, which will stop any active recordings
• Withdrawing consent may affect the ability to record future sessions
• The recording is used solely for educational review and improvement

By clicking "I Consent", I acknowledge that I have read and understood this consent notice and agree to the recording of this session under these terms.`;

  useEffect(() => {
    if (user?.id) {
      fetchUserRecordings();
      fetchUserConsents();
    }
  }, [user]);

  const fetchUserRecordings = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BACKEND_URL}/recording/user/${user.id}`);
      const data = await response.json();

      if (data.success) {
        setRecordings(data.recordings);
      }
    } catch (error) {
      console.error("Error fetching recordings:", error);
      toast({
        title: "Error",
        description: "Failed to fetch recordings",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchUserConsents = async () => {
    try {
      // This would need to be implemented in the backend
      // For now, we'll use a placeholder
      setConsents([]);
    } catch (error) {
      console.error("Error fetching consents:", error);
    }
  };

  const requestRecordingConsent = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/recording/consent/request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          consent_text: recordingConsentText,
          ip_address: null, // Would be captured on backend
          user_agent: navigator.userAgent,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setCurrentConsentRequest(data);
        setShowConsentModal(true);
      } else {
        throw new Error("Failed to create consent request");
      }
    } catch (error) {
      console.error("Error requesting consent:", error);
      toast({
        title: "Error",
        description: "Failed to request recording consent",
        variant: "destructive",
      });
    }
  };

  const grantConsent = async () => {
    try {
      if (!currentConsentRequest) return;

      const response = await fetch(
        `${BACKEND_URL}/recording/consent/${currentConsentRequest.consent_id}/grant`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user.id,
            ip_address: null, // Would be captured on backend
          }),
        },
      );

      const data = await response.json();

      if (data.success) {
        toast({
          title: "✅ Consent Granted",
          description: "You have granted consent for session recording",
        });
        setShowConsentModal(false);
        setCurrentConsentRequest(null);
        fetchUserConsents();
      } else {
        throw new Error("Failed to grant consent");
      }
    } catch (error) {
      console.error("Error granting consent:", error);
      toast({
        title: "Error",
        description: "Failed to grant consent",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getDaysUntilDeletion = (retentionDate) => {
    const retention = new Date(retentionDate);
    const now = new Date();
    const diffTime = retention - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Session Recordings & GDPR</h1>
          <p className="text-gray-600 mt-2">
            Manage your session recordings and privacy consents in compliance
            with GDPR
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={requestRecordingConsent}
            className="bg-green-600 hover:bg-green-700"
          >
            <Shield className="w-4 h-4 mr-2" />
            Grant Recording Consent
          </Button>
        </div>
      </div>

      {/* GDPR Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            GDPR Data Rights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Your Data Rights</h4>
              <p className="text-sm text-gray-600">
                Under GDPR, you have the right to access, export, and delete
                your personal data. All recordings are automatically deleted
                after 30 days.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export My Data
              </Button>
              <Button variant="destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete All Data
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recordings List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5" />
            Your Session Recordings
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading recordings...</p>
            </div>
          ) : recordings.length === 0 ? (
            <div className="text-center py-8">
              <VideoOff className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No recordings found</p>
              <p className="text-sm text-gray-500">
                Recordings will appear here after you participate in recorded
                sessions
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {recordings.map((recording) => {
                const daysLeft = getDaysUntilDeletion(
                  recording.retention_until,
                );
                return (
                  <div key={recording.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">Session Recording</h4>
                        <p className="text-sm text-gray-600">
                          Session ID: {recording.session_id}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Badge
                          variant={
                            recording.status === "ready"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {recording.status}
                        </Badge>
                        <Badge
                          variant={
                            recording.all_participants_consented
                              ? "default"
                              : "destructive"
                          }
                        >
                          {recording.all_participants_consented
                            ? "Consented"
                            : "No Consent"}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Created:</span>
                        <br />
                        {formatDate(recording.created_at)}
                      </div>
                      <div>
                        <span className="text-gray-500">Auto-delete in:</span>
                        <br />
                        <span
                          className={
                            daysLeft <= 7 ? "text-red-600 font-medium" : ""
                          }
                        >
                          {daysLeft} days
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <Button size="sm" disabled={recording.status !== "ready"}>
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={recording.status !== "ready"}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Consent Modal */}
      {showConsentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl font-bold">
                  Recording Consent Required
                </h2>
              </div>

              <div className="mb-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <h3 className="font-semibold text-blue-800 mb-2">
                    📹 Session Recording Consent
                  </h3>
                  <div className="text-sm text-blue-700 whitespace-pre-line">
                    {recordingConsentText}
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">
                    ⚠️ Important Information
                  </h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• This consent is required for session recording</li>
                    <li>• You can withdraw consent at any time</li>
                    <li>
                      • Recordings are automatically deleted after 30 days
                    </li>
                    <li>• Only session participants can access recordings</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={grantConsent}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />I Consent to Recording
                </Button>
                <Button
                  onClick={() => setShowConsentModal(false)}
                  variant="outline"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GDPRRecordingManager;
