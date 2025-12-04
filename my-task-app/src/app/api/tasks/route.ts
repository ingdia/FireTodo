// import { NextResponse } from "next/server";
// import { db } from "../../lib/firebaseConfig";
// import { collection, addDoc, getDocs } from "firebase/firestore";

// export async function POST(req:Request) {
//   try {
//     const data = await req.json();
//     const newTaskRef = await addDoc(collection(db, "tasks"), {
//       title: data.title,
//       description: data.description || "",
//       frequency: data.frequency || "once",
//       completed: false,
//       priority: data.priority || "medium",
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     });

//     return NextResponse.json({
//       id: newTaskRef.id,
//       ...data,
//     });
//   } catch (error) {
//     console.error("POST /api/tasks error:", error);
//     return NextResponse.json({ error: "Failed to create task" }, { status: 500 });
//   }
// }

// export async function GET() {
//   try {
//     const snapshot = await getDocs(collection(db, "tasks"));
//     const tasks = snapshot.docs.map((doc) => ({
//       id: doc.id,
//       ...doc.data(),
//     }));

//     return NextResponse.json(tasks);
//   } catch (error) {
//     console.error("GET /api/tasks error:", error);
//     return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { db } from "../../lib/firebaseConfig";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // For now, we'll use the email from the request data
    // In production, you should verify the token properly
    const userEmail = data.userEmail;

    const newTaskRef = await addDoc(collection(db, "tasks"), {
      title: data.title,
      description: data.description || "",
      completed: false,
      priority: data.priority || "Medium",
      frequency: data.frequency || "once",
      userEmail,
    });

    return NextResponse.json({
      id: newTaskRef.id,
      ...data,
    });
  } catch (error) {
    console.error("POST /api/tasks error:", error);
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const userEmail = url.searchParams.get('userEmail');
    
    if (!userEmail) {
      return NextResponse.json({ error: "User email required" }, { status: 400 });
    }

    // Only fetch tasks for this user
    const q = query(collection(db, "tasks"), where("userEmail", "==", userEmail));
    const snapshot = await getDocs(q);
    const tasks = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("GET /api/tasks error:", error);
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}

