// src/auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import fs from "fs/promises";
import path from "path";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        const filePath = path.join(process.cwd(), "users.json");
        
        try {
          const fileData = await fs.readFile(filePath, "utf8");
          const users = JSON.parse(fileData);

          // Find user in your JSON file
          const user = users.find((u: any) => u.email === credentials.email);

          if (user && user.password === credentials.password) {
            // RETURN THIS OBJECT - This is what useSession() will see!
            return {
              id: user.email, 
              name: user.fullName, // Make sure this matches your JSON key
              email: user.email,
            };
          }
        } catch (err) {
          return null;
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      // Transfer the name from the token to the session object
      if (token && session.user) {
        session.user.name = token.name;
      }
      return session;
    },
  },
});