import { db } from "@/app/lib/firebaseConfig";
import { NextResponse } from "next/server";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

export async function GET(){
const taskSnapshot= await getDocs(collection(db, "tasks"));
 console.log(taskSnapshot);
const tasksList= taskSnapshot.docs.map((doc)=>{

    return {id: doc.id, ...doc.data()}
})
console.log(tasksList);
return NextResponse.json({tasksList})
}

export async function POST( req: Request){
    try{
        const data = await req.json()
        const newTaskRef =  await addDoc(collection(db, 'tasks'),{
        title: data.title,
        description: data.description,
        frequency: data.frequency,
        completed: false,
        priority: data.priority || "medium",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        });

        return NextResponse.json ({
        id: newTaskRef.id,
        title: data.title,
        description: data.description || "",
        completed: false,
        frequenct: data.frequency || "once",
        priority: data.priority || "medium",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    });

    } catch (error){
    console.error("POST /api/tasks error:", error);
    return NextResponse.json({error:"Failed to create task"}, {status: 500});
  }

}