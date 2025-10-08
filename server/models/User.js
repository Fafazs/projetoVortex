import docClient from "../db/dynamoClient.js";
import { PutCommand, ScanCommand, GetCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";

dotenv.config();

const TABLE = process.env.DYNAMO_TABLE;
const SALT_ROUNDS = 10;

export default class User{
constructor({id, name, email, password, inviteCode, usedBy} = {}){
    this.id = id || uuidv4();
    this.name = name || null;
    this.email = email || null;
    this.password = password;
    this.inviteCode = inviteCode || null;
    this.usedBy = usedBy || [];
}

//cadastrar

//login

//gerar código de convitegit

//validar código de convite e adicionar usuário ao usedBy

//listar usuários
}