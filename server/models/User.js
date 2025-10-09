import docClient from "../db/dynamoClient.js";
import { PutCommand, ScanCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";

const TABLE = process.env.DYNAMO_TABLE;
const SALT_ROUNDS = 10;

export default class User {
  constructor({ id, name, email, password, userInviteCode, usedBy = [] } = {}) {
    this.id = id || uuidv4();
    this.name = name;
    this.email = email;
    this.password = password;
    this.userInviteCode = userInviteCode || User.#generateInviteCode();
    this.usedBy = usedBy;
  }

  // 🔒 Private method to generate a unique 6-character invite code
  static #generateInviteCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  // ✅ Register a new user
  static async register({ name, email, password, inviteUsed = null }) {
    if (!name || !email || !password) throw new Error("Name, email and password are required.");

    // normalize email & inviteUsed
    email = email.toLowerCase();
    inviteUsed = inviteUsed?.toUpperCase();

    // Check if email exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) throw new Error("Email already registered.");

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create new user instance
    const newUser = new User({ name, email, password: hashedPassword });

    // Save in DynamoDB with usedBy always as List
    await docClient.send(
      new PutCommand({
        TableName: TABLE,
        Item: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          password: newUser.password,
          userInviteCode: newUser.userInviteCode,
          usedBy: [], // force List type
        },
        ConditionExpression: "attribute_not_exists(email)",
      })
    );

    // Register invite usage if any
    let inviteOwner = null;
    if (inviteUsed) {
      inviteOwner = await User.#registerInviteUse(inviteUsed, newUser.id);
    }

    return {
      newUser,
      inviteOwner, // includes usedBy array updated
    };
  }

  // 🔁 Login
  static async login(email, password) {
    email = email.toLowerCase();
    const user = await User.findByEmail(email);
    if (!user) throw new Error("User not found.");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error("Invalid password.");

    delete user.password;
    return user;
  }

  // 🔍 Find by email
  static async findByEmail(email) {
    const command = new ScanCommand({
      TableName: TABLE,
      FilterExpression: "#e = :email",
      ExpressionAttributeNames: { "#e": "email" },
      ExpressionAttributeValues: { ":email": email },
    });
    const data = await docClient.send(command);
    return data.Items && data.Items.length > 0 ? data.Items[0] : null;
  }

  // 🧾 Register that someone used this user's invite code
  static async #registerInviteUse(inviteUsed, newUserId) {
  // Encontrar o dono do código de convite (case-insensitive)
  const command = new ScanCommand({
    TableName: TABLE,
    FilterExpression: "#c = :code",
    ExpressionAttributeNames: { "#c": "userInviteCode" },
    ExpressionAttributeValues: { ":code": inviteUsed },
  });

  const data = await docClient.send(command);
  if (!data.Items || data.Items.length === 0) return null;

  const owner = data.Items[0];

  // Buscar os dados do novo usuário que usou o código
  const newUser = await this.findById(newUserId);
  if (!newUser) return null;

  // Garantir que usedBy seja uma lista
  if (!Array.isArray(owner.usedBy)) owner.usedBy = [];

  // Atualizar usedBy no DynamoDB com id e name do usuário
  await docClient.send(
    new UpdateCommand({
      TableName: TABLE,
      Key: { id: owner.id },
      UpdateExpression:
        "SET usedBy = list_append(if_not_exists(usedBy, :empty_list), :newUser)",
      ExpressionAttributeValues: {
        ":newUser": [{ id: newUserId, name: newUser.name }],
        ":empty_list": [],
      },
    })
  );

  // Atualizar objeto local para refletir a mudança
  owner.usedBy.push({ id: newUserId, name: newUser.name });

  return owner;
}

// 🔍 Find by ID
  static async findById(id) {
    const command = new ScanCommand({
      TableName: TABLE,
      FilterExpression: "#id = :id",
      ExpressionAttributeNames: { "#id": "id" },
      ExpressionAttributeValues: { ":id": id },
    });

    const data = await docClient.send(command);
    return data.Items && data.Items.length > 0 ? data.Items[0] : null;
  }
}
