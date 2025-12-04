"use client";
import { useEffect, useState } from "react";
import { auth } from "../../lib/firebaseConfig"; 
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
    <div className="flex border rounded-full justify-between items-center bg-transparent px-3 sm:px-6 lg:px-12 py-2 sm:py-3 shadow-md">
      <div className="flex flex-row justify-center items-center gap-2 sm:gap-4">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-pink-900 flex items-center justify-center text-white font-bold text-xs sm:text-sm">
          {userInitials}
        </div>
        <div className="text-xs sm:text-sm text-pink-900 hidden sm:block">
          <p className="font-semibold">hello! {user.email}</p>
        </div>
      </div>
      <button
        onClick={handleLogout}
        className="ml-2 sm:ml-4 bg-red-700 hover:bg-red-800 px-3 sm:px-6 lg:px-8 py-1 sm:py-2 rounded-full text-white text-xs sm:text-sm font-medium transition-colors"
      >
        Logout
      </button>
    </div>
  );
}
}
