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