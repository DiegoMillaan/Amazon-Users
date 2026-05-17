"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/handlers/updateUser.ts
var updateUser_exports = {};
__export(updateUser_exports, {
  updateUser: () => updateUser
});
module.exports = __toCommonJS(updateUser_exports);

// src/common/cors.ts
var withCors = (handler) => {
  return async (event, context) => {
    const response = await handler(event, context);
    return {
      ...response,
      headers: {
        ...response?.headers,
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,Authorization,X-Amz-Date,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "OPTIONS,POST,GET,PUT,PATCH,DELETE"
      }
    };
  };
};

// src/lib/dynamodb.ts
var import_client_dynamodb = require("@aws-sdk/client-dynamodb");
var import_lib_dynamodb = require("@aws-sdk/lib-dynamodb");
var client = new import_client_dynamodb.DynamoDBClient({});
var dynamo = import_lib_dynamodb.DynamoDBDocumentClient.from(client);

// src/handlers/updateUser.ts
var import_lib_dynamodb2 = require("@aws-sdk/lib-dynamodb");

// src/lib/response.ts
var ok = (data) => {
  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };
};
var badRequest = (message) => {
  return {
    statusCode: 400,
    body: JSON.stringify({ message })
  };
};
var notFound = (message) => {
  return {
    statusCode: 404,
    body: JSON.stringify({ message })
  };
};
var internalError = (message) => {
  return {
    statusCode: 500,
    body: JSON.stringify({ message })
  };
};

// src/handlers/updateUser.ts
var updateUserHandler = async (event) => {
  try {
    const id = event.pathParameters?.id;
    const callerId = event.requestContext?.authorizer?.userId;
    if (callerId !== id) {
      return badRequest("Solo puedes actualizar a tu propio usuario");
    }
    const body = event.body ? JSON.parse(event.body) : {};
    const { name } = body;
    if (!name) {
      return badRequest("El nombre es requerido");
    }
    const result = await dynamo.send(new import_lib_dynamodb2.GetCommand({
      TableName: process.env.USERS_TABLE,
      Key: { userId: id }
    }));
    if (!result.Item) {
      return notFound("Usuario no encontrado");
    }
    const updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    await dynamo.send(new import_lib_dynamodb2.UpdateCommand({
      TableName: process.env.USERS_TABLE,
      Key: { userId: id },
      UpdateExpression: "set #n = :name, updatedAt = :updatedAt",
      ExpressionAttributeNames: { "#n": "name" },
      // Usamos #n porque 'name' es palabra reservada en DynamoDB
      ExpressionAttributeValues: {
        ":name": name,
        ":updatedAt": updatedAt
      }
    }));
    return ok({ message: "Usuario actualizado exitosamente" });
  } catch (error) {
    console.error("Error en updateUser:", error);
    return internalError("Internal server error");
  }
};
var updateUser = withCors(updateUserHandler);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  updateUser
});
//# sourceMappingURL=updateUser.js.map
