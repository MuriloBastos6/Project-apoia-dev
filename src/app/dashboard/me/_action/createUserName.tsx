"use server";

import { z } from "zod";
import { auth } from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import { createSlug } from "@/utils/create-slug";


const createUserNameSchema = z.object({
    username: z.string({message: "O username é obrigatório"}).min(4, "O username deve ter pelo menos 4 caracteres")
});

type createUserNameFormaData = z.infer<typeof createUserNameSchema>;

export async function createUserName(data: createUserNameFormaData) {
      const session = await auth();
    
      if (!session?.user) {
        return {
            data: null,
            error: "Usuário não autenticado"
        }
      }

    const schema = createUserNameSchema.safeParse(data);

    if (!schema.success) {
        console.log(schema)
        return{
            data : null,
            error: schema.error.issues[0].message
        }
    }

    try {
        const userId = session.user.id;

        const slug = createSlug(data.username);
        const existingUser = await prisma.user.findUnique({
            where: {
                uerName: slug
            },
        })

        if(existingUser) {
            return {
                data: null,
                error: "O username já está em uso, tente outro"
            }
        }

        await prisma.user.update({
            where: {
                id: userId
            },
            data:{
                uerName:slug
            }
        })

        return {
            data: slug,
            error: null,
        }

        
    } catch (error) {
        return {
            data: null,
            error: "Ocorreu um erro ao criar o username"
        }
    }
}