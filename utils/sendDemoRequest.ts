import { gql } from "@apollo/client";
import client from "@/lib/apolloClient";

const CREATE_DEMO_REQUEST = gql`
  mutation CreateDemoRequest($input: CreateDemoRequestInput!) {
    createDemoRequest(input: $input) {
      _id
      firstName
      lastName
      email
      company
      phoneNumber
      companySize
      projectDetails
      formType
    }
  }
`;

export async function sendDemoRequestFromChat({
  name = "",
  email = "",
  phoneNumber = "",
}: {
  name?: string;
  email?: string;
  phoneNumber?: string;
}) {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || "User";
  // If only one name provided, use it for both firstName and lastName
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : nameParts[0] || "User";

  const input = {
    firstName,
    lastName,
    email,
    phoneNumber,
    company: "Lead from SPACE SIGN CHATBOT",
    companySize: "from chat bot",
    projectDetails: "Lead from Space Sign chatbot",
    formType: "SpaceSign",
  };

  try {
    const res = await client.mutate({
      mutation: CREATE_DEMO_REQUEST,
      variables: { input },
    });
    console.log("✅ Demo request created:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ Error creating demo request:", err);
    throw err;
  }
}