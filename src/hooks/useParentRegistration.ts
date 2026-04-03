import { useCallback, useState } from "react";
import parentApi from "@/services/ParentApi";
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

function unwrapApiResponse<T>(response: T | { data: T }): T {
  if (
    typeof response === "object" &&
    response !== null &&
    "data" in response
  ) {
    return (response as { data: T }).data;
  }
  return response as T;
}

// ============ UTILITY FUNCTIONS ============

/**
 * Parse API error response - handles both string and object detail formats
 */
export function parseApiError(error: any): string {
  if (!error) return "An unknown error occurred";

  // Handle axios error response
  if (error.response?.data) {
    const data = error.response.data;

    if (typeof data.detail === "string") {
      return data.detail;
    }

    if (typeof data.detail === "object" && data.detail?.message) {
      return data.detail.message;
    }

    if (data.message) {
      return data.message;
    }
  }

  // Handle plain error objects
  if (typeof error === "object") {
    if (typeof error.detail === "string") {
      return error.detail;
    }

    if (error.message) {
      return error.message;
    }
  }

  // Unknown
  if (typeof error === "string") {
    return error;
  }

  return "An unknown error occurred";
}

// ============ MUTATION HOOKS ============

/**
 * Hook: Start or resume parent draft
 */
export function useStartOrResumeDraft() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (data: StartParentDraftRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.startOrResumeDraft(data);
      return unwrapApiResponse<StartParentDraftResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

export function useCheckUserExists() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (email: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.checkUserExists(email);
      return unwrapApiResponse<CheckUserExistsResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

/**
 * Hook: Get draft by email (check for resume)
 */
export function useGetDraftByEmail() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (email: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.getDraftByEmail(email);
      return unwrapApiResponse<GetDraftByEmailResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

/**
 * Hook: Add child student to draft
 */
export function useAddChildToDraft() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (draftId: string, data: AddChildToDraftRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.addChildToDraft(draftId, data);
      return unwrapApiResponse<AddChildToDraftResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

/**
 * Hook: Remove child from draft
 */
export function useRemoveChildFromDraft() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (draftId: string, studentUserId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.removeChildFromDraft(
        draftId,
        studentUserId,
      );
      return unwrapApiResponse(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

/**
 * Hook: Complete parent draft
 */
export function useCompleteParentDraft() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (
    draftId: string,
    data: CompleteParentDraftRequest,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.completeParentDraft(draftId, data);
      return unwrapApiResponse<CompleteParentDraftResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

/**
 * Hook: Register parent (legacy single-step)
 */
export function useRegisterParent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (data: ParentRegisterRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.registerParent(data);
      return unwrapApiResponse<ParentRegisterResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

/**
 * Hook: Link existing student
 */
export function useLinkStudent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (data: LinkStudentRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.linkStudent(data);
      return unwrapApiResponse<LinkStudentResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

/**
 * Hook: Verify student link
 */
export function useVerifyStudentLink() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (verificationToken: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.verifyStudentLink(verificationToken);
      return unwrapApiResponse<VerifyLinkResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

/**
 * Hook: Get linked students
 */
export function useGetLinkedStudents() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<GetLinkedStudentsResponse | null>(null);

  const query = useCallback(async (parentId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.getLinkedStudents(parentId);
      const result = unwrapApiResponse<GetLinkedStudentsResponse>(response);
      setData(result);
      return result;
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { query, data, loading, error };
}

/**
 * Hook: Get parent dashboard students statuses.
 */
export function useGetParentStudentsDashboardStatus() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<GetParentStudentsDashboardStatusResponse | null>(null);

  const query = useCallback(async (parentId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.getStudentsDashboardStatus(parentId);
      const result = unwrapApiResponse<GetParentStudentsDashboardStatusResponse>(response);
      setData(result);
      return result;
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { query, data, loading, error };
}

/**
 * Hook: Unlink student
 */
export function useUnlinkStudent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (parentId: string, studentId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await parentApi.unlinkStudent(parentId, studentId);
      return unwrapApiResponse<UnlinkStudentResponse>(response);
    } catch (err) {
      const errorMsg = parseApiError(err);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}

// ============ UTILITY HELPER: FILE TO BASE64 ============

/**
 * Convert File to base64 upload payload
 * @param file - File object from input
 * @returns Promise resolving to { filename, content_base64 }
 */
export async function fileToBase64Upload(
  file: File,
): Promise<{ filename: string; content_base64: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(",")[1];
      resolve({
        filename: file.name,
        content_base64: base64,
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
