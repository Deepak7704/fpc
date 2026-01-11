import Image from "next/image";
import axios from "axios";


//adding a loader in next => the route that is getting stuck(add a loading.tsx)
async function getUserDetails(){
  await new Promise((r) => setTimeout(r,5000))
  // this is bad we need to fix thsi  - sending a req back to own next js server
  const response = await axios.get("http://localhost:3000/api/user");
  return response.data;
}

// make this component async => next supports async components only in server components(that are by default component (use client components does not support such functionalityu))
export default async function Home() {
  const userDetail = await getUserDetails();
  return (
   <div>
    {userDetail.name}
    <br/>
    {userDetail.email}
   </div>
  );
}
