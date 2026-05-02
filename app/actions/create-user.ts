"use server";
import bcrypt from "bcryptjs";
import { FormSchema } from "../page";
import { prisma } from "@/lib/prisma";


export const CreateUser = async (data: FormSchema) => {
  const hashaPassword = await bcrypt.hash(data.password, 12);

  const user = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      password: hashaPassword,
      
    }

  })
  return user;
} 