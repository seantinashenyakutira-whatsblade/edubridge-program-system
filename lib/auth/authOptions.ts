import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcryptjs from "bcryptjs";
import { isValidEduBridgeId } from "@/lib/utils/eduBridgeId";
import { prisma } from "@/lib/db/prisma";

// Hardcoded admin credentials - can login with username "Admin" or email
const ADMIN_USERNAME = "Admin";
const ADMIN_EMAIL = "admin@edubridge.com";
const ADMIN_PASSWORD = "Cairo@admin";
const ADMIN_EDUBRIDGE_ID = "edu000001";

export const authOptions: NextAuthOptions = {
  providers: [
    // Email/Password or Username credentials for students
    Credentials({
      id: "email-password",
      name: "Email & Password",
      credentials: {
        identifier: { label: "Email or Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials?.password) {
          return null;
        }

        try {
          // Check if it's the admin account (by username)
          if (
            credentials.identifier === ADMIN_USERNAME &&
            credentials.password === ADMIN_PASSWORD
          ) {
            return {
              id: "admin-system",
              email: ADMIN_EMAIL,
              name: ADMIN_USERNAME,
              role: "ADMIN",
            };
          }

          // Check if it's the admin by email
          if (
            credentials.identifier === ADMIN_EMAIL &&
            credentials.password === ADMIN_PASSWORD
          ) {
            return {
              id: "admin-system",
              email: ADMIN_EMAIL,
              name: ADMIN_USERNAME,
              role: "ADMIN",
            };
          }

          // Try to find student by email in database
          const user = await prisma.user.findUnique({
            where: { email: credentials.identifier }
          });
          
          if (user && user.password) {
            // Verify password
            const isPasswordValid = await bcryptjs.compare(
              credentials.password,
              user.password
            );

            if (!isPasswordValid) {
              return null;
            }

            return {
              id: user.id,
              email: user.email,
              name: user.name || undefined,
              role: String(user.role),
              eduBridgeId: user.eduBridgeId || undefined,
              firstName: user.firstName || undefined,
              lastName: user.lastName || undefined,
              dateOfBirth: user.dateOfBirth ? user.dateOfBirth.toISOString() : undefined,
              gender: user.gender || undefined,
              countryCode: user.countryCode || undefined,
              phoneNumber: user.phoneNumber || undefined,
              nationality: user.nationality || undefined,
              address: user.address || undefined,
              city: user.city || undefined,
              department: user.department || undefined,
            };
          }

          return null;
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
    // Edubridge ID credentials for admin and staff
    Credentials({
      id: "edubridge-id",
      name: "EduBridge ID",
      credentials: {
        identifier: { label: "EduBridge ID or Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials?.password) {
          return null;
        }

        try {
          // Check if it's the admin account (by username or EduBridge ID)
          if (
            (credentials.identifier === ADMIN_USERNAME ||
              credentials.identifier === ADMIN_EDUBRIDGE_ID) &&
            credentials.password === ADMIN_PASSWORD
          ) {
            return {
              id: "admin-system",
              email: ADMIN_EMAIL,
              name: ADMIN_USERNAME,
              role: "ADMIN",
            };
          }

          // Validate Edubridge ID format if it looks like an edu ID
          if (credentials.identifier.startsWith("edu")) {
            if (!isValidEduBridgeId(credentials.identifier)) {
              return null;
            }

            // Check database for staff/teacher with this Edubridge ID
            try {
              const user = await prisma.user.findUnique({
                where: { eduBridgeId: credentials.identifier }
              });

              if (!user || !user.password) {
                return null;
              }

              // Verify password (stored in database as hashed)
              const isPasswordValid = await bcryptjs.compare(
                credentials.password,
                user.password
              );

              if (!isPasswordValid) {
                return null;
              }

              return {
                id: user.id,
                email: user.email,
                name: user.name || undefined,
                role: String(user.role),
              };
            } catch (error) {
              console.error("Database error:", error);
              return null;
            }
          }

          return null;
        } catch (error) {
          console.error("Edubridge auth error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.eduBridgeId = user.eduBridgeId;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.dateOfBirth = user.dateOfBirth;
        token.gender = user.gender;
        token.countryCode = user.countryCode;
        token.phoneNumber = user.phoneNumber;
        token.nationality = user.nationality;
        token.address = user.address;
        token.city = user.city;
        token.department = user.department;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.eduBridgeId = token.eduBridgeId as string;
        session.user.firstName = token.firstName as string;
        session.user.lastName = token.lastName as string;
        session.user.dateOfBirth = token.dateOfBirth as string;
        session.user.gender = token.gender as string;
        session.user.countryCode = token.countryCode as string;
        session.user.phoneNumber = token.phoneNumber as string;
        session.user.nationality = token.nationality as string;
        session.user.address = token.address as string;
        session.user.city = token.city as string;
        session.user.department = token.department as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET || "dev-secret-key-change-in-production",
};
