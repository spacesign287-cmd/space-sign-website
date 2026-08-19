import { gql } from '@apollo/client';

export const REQUEST_LOGIN_OTP = gql`
  mutation WebsiteRequestLoginOtp($websiteId: String!, $email: String!) {
    websiteRequestLoginOtp(websiteId: $websiteId, email: $email) {
      otpSent
      message
      email
    }
  }
`;

export const VERIFY_LOGIN_OTP = gql`
  mutation WebsiteVerifyLoginOtp($websiteId: String!, $email: String!, $otp: String!) {
    websiteVerifyLoginOtp(websiteId: $websiteId, email: $email, otp: $otp) {
      token
      userId
      email
      firstName
      lastName
      role
      websiteId
    }
  }
`;

export const WEBSITE_ID = 'cc6b4700-bcb1-44bf-9c34-5506347e4579';
