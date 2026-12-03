"use server"

export type ProgramFormState = { error?: string };

// TODO Reto 3: createProgramAction
import { ApiError } from "@/lib/api";
import { getToken } from "@/lib/session";
import { createProgram, NewProgram } from "@/lib/program-api";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function createProgramAction(
    _prev: ProgramFormState, formData: FormData
): Promise<ProgramFormState> {
    const token = await getToken();
    if (!token) redirect("/login?from=/programs/new");

    const program: NewProgram = {
        name: String(formData.get("name") ?? "").trim(),
        code: String(formData.get("code") ?? "").trim(),
        credits: Number(formData.get("credits"))
    }

    let id: string;

    try {
        ({ id } = await createProgram(program, token));
    } catch (error) {
        if (error instanceof ApiError && error.status === 401) redirect("/login?from=/programs/new")
        if (error instanceof ApiError && error.status === 403) {
            return { error: "Solo los admins pueden crear programas" }
        }
        if (error instanceof ApiError && error.status === 409) {
            return { error: "Ya existe un programa con ese nombre o código" }
        }
        return { error: error instanceof ApiError ? error.message : "Error inesperado, contacte a su admin" }

    }

    updateTag("programs");
    redirect(`/programs/${id}`);
}