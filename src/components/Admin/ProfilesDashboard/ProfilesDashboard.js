import { useEffect, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaEllipsisH,
  FaWheelchair,
} from "react-icons/fa";
import api, { BACKEND_URL } from "../../../services/api";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { Input } from "../../ui/input";
import { dummyProfiles } from "./dummyData";
import ProfileDetailDialog from "./ProfileDetailDialog";
import StatsOverview from "./StatsOverview";
import PageLayout from "@/app-layout/PageLayout";

export default function ProfilesDashboard() {
  const [profiles, setProfiles] = useState([]);
  const [filteredProfiles, setFilteredProfiles] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showDisabilities, setShowDisabilities] = useState(false);
  const [loadingDisabilities, setLoadingDisabilities] = useState(false);
  const [disabilityProfiles, setDisabilityProfiles] = useState([]);
  const pageSize = 9;

  useEffect(() => {
    if (!showDisabilities) {
      fetchProfiles(currentPage);
      setPages();
    }
    // eslint-disable-next-line
  }, [currentPage, showDisabilities]);

  const setPages = async () => {
    try {
      const stats = await api.waitingList.getStats();
      setTotalPages(Math.ceil(stats.totalSubmissions / pageSize) || 5);
    } catch (error) {
      console.error("Error fetching stats:", error);
      setTotalPages(5); // Fallback to 5 pages if there's an error
    }
  };

  const fetchProfiles = async (page) => {
    api.waitingList
      .getProfiles(page, pageSize)
      .then((data) => {
        const fetchedProfiles = data.profiles || dummyProfiles;
        setProfiles(fetchedProfiles);
        setFilteredProfiles(fetchedProfiles);
      })
      .catch(() => {
        setProfiles(dummyProfiles);
        setFilteredProfiles(dummyProfiles);
      });
  };

  const fetchDisabilityProfiles = async () => {
    setLoadingDisabilities(true);
    try {
      const data = await api.waitingList.getStudentsWithDisabilities();
      setDisabilityProfiles(data.profiles || []);
    } catch (error) {
      setDisabilityProfiles([]);
    }
    setLoadingDisabilities(false);
  };

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setFilter(value);
    const filtered = profiles.filter((profile) => {
      const {
        firstName = "",
        lastName = "",
        email = "",
      } = profile.personalInfo || {};
      return (
        profile.userType?.toLowerCase().includes(value.toLowerCase()) ||
        firstName.toLowerCase().includes(value.toLowerCase()) ||
        lastName.toLowerCase().includes(value.toLowerCase()) ||
        email.toLowerCase().includes(value.toLowerCase())
      );
    });
    setFilteredProfiles(filtered);
  };

  const cardColors = {
    student: "from-green-100 to-green-50",
    tutor: "from-blue-100 to-blue-50",
    parent: "from-yellow-100 to-yellow-50",
    disability: "from-pink-100 to-pink-50",
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  // Toggle between all profiles and students with disabilities
  const handleShowDisabilities = async () => {
    if (!showDisabilities) {
      await fetchDisabilityProfiles();
    }
    setShowDisabilities((prev) => !prev);
  };

  return (
    <PageLayout title="Waiting List Profiles">
      <div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div />
          <div className="flex gap-2">
            <Button
              variant={showDisabilities ? "outline" : "default"}
              className="flex items-center gap-2"
              onClick={() => setShowDisabilities(false)}
            >
              All Profiles
            </Button>
            <Button
              variant={showDisabilities ? "default" : "outline"}
              className="flex items-center gap-2"
              onClick={handleShowDisabilities}
            >
              <FaWheelchair className="text-pink-500" />
              Students with Disabilities
            </Button>
          </div>
        </div>

        <StatsOverview />

        {!showDisabilities && (
          <>
            <div className="mb-6 flex gap-4">
              <Input
                placeholder="Filter by name, email or type..."
                value={filter}
                onChange={handleFilterChange}
                className="w-full max-w-md"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6 animate-fadeIn">
              {filteredProfiles.map((profile) => (
                <Card
                  key={profile._id}
                  className={`cursor-pointer hover:shadow-xl transition bg-gradient-to-br ${
                    cardColors[profile.userType] || "from-gray-100 to-white"
                  }`}
                  onClick={() => setSelectedProfile(profile)}
                >
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-2">
                      <h2 className="text-xl font-semibold">
                        {profile.personalInfo?.firstName || "-"}{" "}
                        {profile.personalInfo?.lastName || "-"}
                      </h2>
                      <Badge variant="secondary">
                        {profile.userType
                          ? profile.userType.charAt(0).toUpperCase() +
                            profile.userType.slice(1)
                          : "-"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">
                      {profile.personalInfo?.email || "-"}
                    </p>
                    <p className="text-sm text-gray-500 mb-3">
                      {profile.personalInfo?.country || "-"}
                    </p>
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap justify-center mt-10 gap-2 items-center">
              <Button
                variant="outline"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center px-3 py-2"
                aria-label="Previous Page"
              >
                <FaChevronLeft className="mr-1" />
                <span className="hidden sm:inline">Previous</span>
              </Button>

              {currentPage > 2 && (
                <Button
                  variant="outline"
                  onClick={() => handlePageChange(1)}
                  className="px-3 py-2"
                >
                  1
                </Button>
              )}
              {currentPage > 3 && (
                <span className="px-2 text-gray-400">
                  <FaEllipsisH />
                </span>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (pageNum) =>
                    pageNum === currentPage ||
                    pageNum === currentPage - 1 ||
                    pageNum === currentPage + 1
                )
                .map((pageNum) => (
                  <Button
                    key={pageNum}
                    variant={pageNum === currentPage ? "default" : "outline"}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-3 py-2 ${
                      pageNum === currentPage
                        ? "font-bold border-indigo-500"
                        : ""
                    }`}
                    aria-current={pageNum === currentPage ? "page" : undefined}
                  >
                    {pageNum}
                  </Button>
                ))}
              {currentPage < totalPages - 2 && (
                <span className="px-2 text-gray-400">
                  <FaEllipsisH />
                </span>
              )}
              {currentPage < totalPages - 1 && (
                <Button
                  variant="outline"
                  onClick={() => handlePageChange(totalPages)}
                  className="px-3 py-2"
                >
                  {totalPages}
                </Button>
              )}

              <Button
                variant="outline"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex items-center px-3 py-2"
                aria-label="Next Page"
              >
                <span className="hidden sm:inline">Next</span>
                <FaChevronRight className="ml-1" />
              </Button>
            </div>
          </>
        )}

        {/* Students with Disabilities Section */}
        {showDisabilities && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-pink-700">
              <FaWheelchair className="inline-block" /> Students with
              Disabilities
            </h2>
            {loadingDisabilities ? (
              <div className="text-center py-12 text-lg text-gray-500">
                Loading...
              </div>
            ) : disabilityProfiles.length === 0 ? (
              <div className="text-center py-12 text-lg text-gray-500">
                No profiles found.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fadeIn">
                {disabilityProfiles.map((profile) => (
                  <Card
                    key={profile._id}
                    className="cursor-pointer hover:shadow-xl transition bg-gradient-to-br from-pink-100 to-pink-50"
                    onClick={() => setSelectedProfile(profile)}
                  >
                    <CardContent className="p-6">
                      <div className="flex justify-between items-center mb-2">
                        <h2 className="text-xl font-semibold">
                          {profile.personalInfo?.firstName || "-"}{" "}
                          {profile.personalInfo?.lastName || "-"}
                        </h2>
                        <Badge className="bg-pink-500 text-white">
                          Disability
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500 mb-1">
                        {profile.personalInfo?.email || "-"}
                      </p>
                      <p className="text-sm text-gray-500 mb-3">
                        {profile.personalInfo?.country || "-"}
                      </p>
                      <p className="text-sm text-gray-500 mb-3">
                        {profile.accessibility?.disabilityType || "-"}
                      </p>
                      <Button variant="outline" className="w-full">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        <ProfileDetailDialog
          profile={selectedProfile}
          onClose={() => setSelectedProfile(null)}
        />
      </div>
    </PageLayout>
  );
}
