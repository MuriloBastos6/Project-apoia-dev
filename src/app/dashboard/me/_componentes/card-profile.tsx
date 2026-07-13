import { SectionIcon } from "lucide-react";
import Image from "next/image";
import { Name } from "./name";

interface CardProfileProps {
    user: {
        id: string;
        name: string | null;
        uerName: string | null;
        bio: string | null;
        image: string | null;
    }
}

export function CardProfile({ user }: CardProfileProps) {
    return (
        <section className="w-fll flex-col items-center mx-auto px-4">
            <div className="justify-center flex items-center gap-4">
            <Image
            src={user.image ?? "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRY"}
            alt="foto de perfil do usuário"
            width={104}
            height={104}
            className="rounded-xl bg-gray-50 obeject-cover border-4 border-white hover:shadow-xl duration-300"
            priority quality={100}
            />
            </div>
            <div>
            <Name  initialName={user.name ?? "Digite seu nome?"} />
            </div>

        </section>
    )
}