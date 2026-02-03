import { UUID } from "crypto";

export class CreateUserDto {
    id: UUID;
    nome: string;
    email: string;
    senha: string;
    confirmSenha: string;
}
