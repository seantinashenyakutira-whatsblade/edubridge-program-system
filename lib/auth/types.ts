import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    role: string;
    eduBridgeId?: string;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
    gender?: string;
    countryCode?: string;
    phoneNumber?: string;
    nationality?: string;
    address?: string;
    city?: string;
    department?: string;
  }

  interface Session {
    user: {
      id: string;
      role: string;
      eduBridgeId?: string;
      firstName?: string;
      lastName?: string;
      dateOfBirth?: string;
      gender?: string;
      countryCode?: string;
      phoneNumber?: string;
      nationality?: string;
      address?: string;
      city?: string;
      department?: string;
    } & DefaultSession["user"];
  }

  interface JWT {
    id: string;
    role: string;
    eduBridgeId?: string;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
    gender?: string;
    countryCode?: string;
    phoneNumber?: string;
    nationality?: string;
    address?: string;
    city?: string;
    department?: string;
  }
}
