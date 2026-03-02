import { HealthCheck } from "@/components/heatk-check";
import { prisma } from "@/lib/prisma";
// import Image from "next/image";

export default async function Home() {
    // const users = await prisma.user.findMany()

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* <div>
         {users.map((user) => (
          <div key={user.id} className="mb-4">
            <p>ID: {user.id}</p>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </div>
        ))}
      </div> */}
      <HealthCheck/>
    </div>
  );
}
