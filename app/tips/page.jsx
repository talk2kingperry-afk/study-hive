"use server"
import StudyHiveResources from "./tips";
import { auth } from "@/auth"

export default async function Tips () {
  const session = await auth()
  return(
    <main>
      <StudyHiveResources session={session}/>
    </main>
  )
}