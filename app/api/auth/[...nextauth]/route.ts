import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { createServerSupabaseClient } from "@/app/lib/supabase/server";
import passwordHash from "password-hash";
import { NextResponse } from "next/server";

const authOptions: NextAuthOptions = {
  secret: process.env.AUTH_SECRET
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "example@domain.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const supabase = createServerSupabaseClient();

        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Quering Supabase by email to validate
        const { data: user, error } = await supabase
          .from("users")
          .select("*")
          .eq("email", credentials.email)
          .single();

        if (error || !user) {
          return null;
        }

        // Verifying hashed password

        const isValid = passwordHash.verify(
          credentials.password,
          user.password,
        );

        if (!isValid) {
          return null;
        }

        // Finally Returning the user

        return {
          id: user.id,
          name: `${user.first_name} ${user.last_name}`,
          email: user.email,
        };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      const supabase = createServerSupabaseClient();

      // Check if user exists in Supabase
      const { data: existingUser, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", user.email)
        .single();

      if (error && error.code !== "PGRST116") {
        console.error("Supabase error:", error.message);
        return false;
      }

      if (!existingUser) {
        const { error: insertError } = await supabase.from("users").insert([
          {
            name: user.name,
            email: user.email,
            image: user.image,
          },
        ]);

        if (insertError) {
          console.error(
            "Failed to insert new OAuth user:",
            insertError.message,
          );
          return false;
        }
      }
      return true;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
