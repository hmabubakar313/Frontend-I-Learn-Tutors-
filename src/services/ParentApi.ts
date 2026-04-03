import ILearnApi from "@/api/ILearnApi";
import type {
  AddChildToDraftRequest,
  AddChildToDraftResponse,
  CheckUserExistsResponse,
  CompleteParentDraftRequest,
  CompleteParentDraftResponse,
  GetDraftByEmailResponse,
  GetParentStudentsDashboardStatusResponse,
  GetLinkedStudentsResponse,
  LinkStudentRequest,
  LinkStudentResponse,
  ParentRegisterRequest,
  ParentRegisterResponse,
  StartParentDraftRequest,
  StartParentDraftResponse,
  UnlinkStudentResponse,
  VerifyLinkResponse,
} from "@/types/parent";

/**
 * ParentApi - Service layer for parent registration and student linking
 * All endpoints use /parent base path
 */
class ParentApi {
  async checkUserExists(email: string) {
    const encodedEmail = encodeURIComponent(email);
    return ILearnApi.get<CheckUserExistsResponse>(
      `auth/check-user-exists?email=${encodedEmail}`,
    );
  }

  /**
   * Start or resume parent draft registration
   * POST /parent/draft/start
   */
  async startOrResumeDraft(data: StartParentDraftRequest) {
    return ILearnApi.post<StartParentDraftResponse>(
      "/parent/draft/start",
      data,
    );
  }

  /**
   * Get draft by email (check for existing draft to resume)
   * GET /parent/draft-by-email/{email}
   * @param email - Parent email (URL encoded)
   */
  async getDraftByEmail(email: string) {
    const encodedEmail = encodeURIComponent(email);
    return ILearnApi.get<GetDraftByEmailResponse>(
      `/parent/draft-by-email/${encodedEmail}`,
    );
  }

  /**
   * Add a child student to parent draft
   * POST /parent/draft/{draft_id}/add-student
   */
  async addChildToDraft(draftId: string, data: AddChildToDraftRequest) {
    return ILearnApi.post<AddChildToDraftResponse>(
      `/parent/draft/${draftId}/add-student`,
      data,
    );
  }

  /**
   * Remove a child student from parent draft
   * DELETE /parent/draft/{draft_id}/students/{student_user_id}
   */
  async removeChildFromDraft(draftId: string, studentUserId: string) {
    return ILearnApi.delete(
      `/parent/draft/${draftId}/students/${studentUserId}`,
    );
  }

  /**
   * Complete parent draft registration
   * POST /parent/draft/{draft_id}/complete
   */
  async completeParentDraft(
    draftId: string,
    data: CompleteParentDraftRequest,
  ) {
    return ILearnApi.post<CompleteParentDraftResponse>(
      `/parent/draft/${draftId}/complete`,
      data,
    );
  }

  /**
   * Legacy: Single-step parent registration (no children draft flow)
   * POST /parent/register
   */
  async registerParent(data: ParentRegisterRequest) {
    return ILearnApi.post<ParentRegisterResponse>("/parent/register", data);
  }

  /**
   * Link existing student to parent account by email
   * POST /parent/link-student
   */
  async linkStudent(data: LinkStudentRequest) {
    return ILearnApi.post<LinkStudentResponse>("/parent/link-student", data);
  }

  /**
   * Verify student link using verification token
   * POST /parent/verify-link/{verification_token}
   */
  async verifyStudentLink(verificationToken: string) {
    return ILearnApi.post<VerifyLinkResponse>(
      `/parent/verify-link/${verificationToken}`,
      {},
    );
  }

  /**
   * Get linked students for parent
   * GET /parent/{parent_id}/students
   */
  async getLinkedStudents(parentId: string) {
    return ILearnApi.get<GetLinkedStudentsResponse>(
      `/parent/${parentId}/students`,
    );
  }

  /**
   * Get linked students + statuses for parent dashboard.
   * GET /parent/{parent_id}/students/dashboard-status
   */
  async getStudentsDashboardStatus(parentId: string) {
    return ILearnApi.get<GetParentStudentsDashboardStatusResponse>(
      `/parent/${parentId}/students/dashboard-status`,
    );
  }

  /**
   * Unlink student from parent account
   * DELETE /parent/{parent_id}/students/{student_id}
   */
  async unlinkStudent(parentId: string, studentId: string) {
    return ILearnApi.delete<UnlinkStudentResponse>(
      `/parent/${parentId}/students/${studentId}`,
    );
  }
}

const parentApi = new ParentApi();

export default parentApi;
