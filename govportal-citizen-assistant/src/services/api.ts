const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    let message = `API request failed: ${response.status}`;

    try {
      const error = await response.json();
      message = error.detail || message;
    } catch {
      // Keep default error message
    }

    throw new Error(message);
  }

  return response.json();
}

export const api = {
  getComplaints: () =>
    request<any[]>("/complaints"),

  getComplaint: (complaintId: string) =>
    request<any>(`/complaints/${encodeURIComponent(complaintId)}`),

  getComplaintHistory: (complaintId: string) =>
    request<any[]>(
      `/complaints/${encodeURIComponent(complaintId)}/history`
    ),

  updateComplaintStatus: (complaintId: string, status: string) =>
    request<any>(
      `/complaints/${encodeURIComponent(complaintId)}/status`,
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }
    ),

  processAndCreateTicket: async (audioBlob: Blob) => {
    const formData = new FormData();

    const extension =
      audioBlob.type.includes("webm") ? "webm" : "wav";

    formData.append(
      "file",
      audioBlob,
      `citizen-complaint-${Date.now()}.${extension}`
    );

    const response = await fetch(
      `${API_BASE_URL}/process-and-create-ticket`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      let message = `API request failed: ${response.status}`;

      try {
        const error = await response.json();
        message = error.detail || message;
      } catch {
        // Keep default message
      }

      throw new Error(message);
    }

    return response.json();
  },
};