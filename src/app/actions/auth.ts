"use server";

import fs from "fs/promises";
import path from "path";
import { redirect } from "next/navigation";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function signupAction(formData: FormData) {
  const fullName = formData.get("fullName");
  const email = formData.get("email");
  const password = formData.get("password");

  // process.cwd() is critical to find the root folder in Next.js
  const filePath = path.join(process.cwd(), "users.json");

  try {
    let users = [];
    
    // 1. Try to read the file
    try {
      const fileData = await fs.readFile(filePath, "utf8");
      // If file is empty string, JSON.parse will fail, so we check:
      users = fileData ? JSON.parse(fileData) : [];
    } catch (readError) {
      // If file doesn't exist yet, we start with an empty array
      users = [];
    }

    // 2. Add the new user
    users.push({ fullName, email, password });

    // 3. Write the updated list back to the file
    await fs.writeFile(filePath, JSON.stringify(users, null, 2));
    
  } catch (error) {
    console.error("Signup Error Details:", error);
    return { error: "Failed to save data to the server." };
  }

  // 4. Success redirect
  redirect("/login");
}


export async function loginAction(prevState: any, formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/dashboard", 
    });
  } catch (error: any) {
    // If it's a redirect error, let Next.js handle it
    if (error.message?.includes("NEXT_REDIRECT")) throw error;
    
    return { error: "Invalid email or password." };
  }
}
// export async function loginAction(prevState: any, formData: FormData) {
  
//    console.log("1. Action Triggered");

//   const email = formData.get("email") as string;
//   const password = formData.get("password") as string;
   
//    console.log("2. Data received:", { email, password });

//   const filePath = path.join(process.cwd(), "users.json");
  


//   let userFound = false;

//   try {
//     const fileData = await fs.readFile(filePath, "utf8");
//      console.log("3. Database file read successfully");
//     const users = JSON.parse(fileData);

//     const user = users.find((u: any) => u.email === email);
//      console.log("4. User search result:", userFound);
//     if (user && user.password === password) {
//       //redirect("/dashboard");
//       userFound = true;
//     } else {
      
//       return { error: "Invalid email or password" };
//     }
//   } catch (err) {
//     // Check if file simply doesn't exist
//     return { error: "Database not found. Please sign up first." };
//   }

//   // REDIRECT MUST BE OUTSIDE THE TRY/CATCH
//   if (userFound) {
//      console.log("4. User search result:", userFound);
//     redirect("/dashboard");
//   }
// }

