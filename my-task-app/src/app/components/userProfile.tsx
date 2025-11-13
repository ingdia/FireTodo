"use client";
import { useEffect, useState } from "react";
import { auth } from "../lib/firebaseConfig"; 
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function UserProfile() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (!user) return null;

  const userInitials = user.displayName
    ? user.displayName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : user.email
    ? user.email[0].toUpperCase()
    : "?";

  // Logout handler
  const handleLogout = async () => {
    try {
      await signOut(auth);
       router.push("/login")
      console.log("User logged out successfully");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div className="flex items-center gap-3 bg-gray-700/60 px-4 py-2 rounded-xl shadow-md">
      {/* Circle with initials */}
      <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
        {userInitials}
      </div>

      {/* Email */}
      <div className="text-sm text-gray-200">
        <p className="font-semibold">{user.email}</p>
      </div>

      {/* Logout button */}
      <button
        onClick={handleLogout}
        className="ml-4 bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white text-sm font-medium transition-colors"
      >
        Logout
       
        
      </button>
    </div>
  );
}
