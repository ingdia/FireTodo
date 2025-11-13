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
import { adminAuth } from "../../lib/firebaseAdmin";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const token = authHeader.split(" ")[1];
    const decodedToken = await adminAuth.verifyIdToken(token);
    const userEmail = decodedToken.email;

    const data = await req.json();

    const newTaskRef = await addDoc(collection(db, "tasks"), {
      title: data.title,
      description: data.description || "",
      frequency: data.frequency || "once",
      completed: false,
      priority: data.priority || "medium",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userEmail,
    });

    return NextResponse.json({
      id: newTaskRef.id,
      ...data,
      userEmail,
    });
  } catch (error) {
    console.error("POST /api/tasks error:", error);
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const token = authHeader.split(" ")[1];
    const decodedToken = await adminAuth.verifyIdToken(token);
    const userEmail = decodedToken.email;

    // Only fetch tasks for this user with that specified email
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

