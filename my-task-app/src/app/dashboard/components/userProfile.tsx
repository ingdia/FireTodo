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
    <div className="flex justify-between items-center  transparent px-12 py-3  shadow-md">
      
<div className="flex flex-row justify-center items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-pink-900 flex items-center justify-center text-white font-bold">
        {userInitials}
      </div>

      
      <div className="text-sm text-pink-900">
        <p className="font-semibold">hello! {user.email}</p>
      </div>
</div>

      
      <button
        onClick={handleLogout}
        className="ml-4 bg-red-700 hover:bg-red-800 px-8 py-2 rounded-full text-white text-sm font-medium transition-colors"
      >
        Logout
       
        
      </button>
    </div>
  );
}
