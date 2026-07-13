import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { UrlPreview } from "./_componentes/url";
import { CardProfile } from "./_componentes/card-profile";


export default async function Me() {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

const userData = {
  id: session.user.id,
  name: session.user.name || null,
  uerName: session.user?.uerName || null,
  bio: session.user?.bio || null,
  image: session.user?.image || null,
}

  return (
    <main className="w-full h-full flex gap-4 flex-col items-center p-4">
      <section
        className="w-full flex lg:flex-row flex-col lg:items-center mx-auto bg-zinc-900 rounded-md p-4 gap-2"
      >
        <UrlPreview  username={userData.uerName}/>
      </section>

      <CardProfile user={userData} />


    </main >
  )
}