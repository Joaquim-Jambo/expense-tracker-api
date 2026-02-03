import z from "zod";

export const createUserSchema = z.object({
    nome: z.string().min(1, "Nome é obrigatório"),
    email: z.email("Email inválido"),
    senha: z.string()
        .min(8, { message: "Senha deve ter no mínimo 8 caracteres" })
        .regex(/[a-z]/, { message: 'Senha deve conter pelo menos uma letra minúscula' })
        .regex(/[A-Z]/, { message: 'Senha deve conter pelo menos uma letra maiúscula' })
        .regex(/[0-9]/, { message: 'Senha deve conter pelo menos um número' })
        .regex(/[^A-Za-z0-9]/, { message: 'Senha deve conter pelo menos um caractere especial' }),
    confirmSenha: z.string().min(1, "Confirmação de senha é obrigatória"),
}).refine((data) => {
    return data.senha === data.confirmSenha;
}, {
    message: "As senhas precisam coincidir",
    path: ["confirmSenha"],
}).required();
