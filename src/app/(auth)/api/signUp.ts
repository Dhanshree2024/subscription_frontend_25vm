import axios from 'axios';

export interface RegisterOrganizationPayload {
  firstName: string;
  lastName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  industryId: number | string;
  industryName?: string;
  selectedPlanId?: number;
}

interface RegisterOrganizationResponse {
  statusCode: number;
  message?: string;
  data?: {
    organization_id: number;
    email_sent: boolean;
    email: string;
    userId:number;
    schema: string;
    subscriptionId: number;
  };
}

export interface IndustryType {
  industryId: number;
  industryName: string;
}

export async function fetchIndustryTypes(): Promise<IndustryType[]> {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/fetchindustrytype`
    );

    if (response.data.result?.status === 'success') {
      return response.data.result.data;
    } else {
      throw new Error(response.data?.message || 'Failed to fetch industries');
    }
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || 'Network error while fetching industries'
    );
  }
}

// export async function registerOrganization(
//   payload: RegisterOrganizationPayload
// ): Promise<RegisterOrganizationResponse> {
//   try {
//     const response = await axios.post( process.env.NEXT_PUBLIC_API_URL + "/organization/create", payload);

//     console.log("response create org api", response)
//     return response.data;
//   } catch (error: any) {
//     throw new Error(
//       error.response?.data?.message || 'Failed to register organization'
//     );
//   }
// }
export async function registerOrganization(
  payload: RegisterOrganizationPayload
): Promise<RegisterOrganizationResponse> {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/organization/create`,
      payload
    );

    console.log("response create org api", response);
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || 'Failed to register organization'
    );
  }
}