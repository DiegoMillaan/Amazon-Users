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

// src/handlers/getUser.ts
var getUser_exports = {};
__export(getUser_exports, {
  getUser: () => getUser
});
module.exports = __toCommonJS(getUser_exports);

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

// src/handlers/getUser.ts
var import_lib_dynamodb2 = require("@aws-sdk/lib-dynamodb");

// src/lib/response.ts
var ok = (data) => {
  return {
    statusCode: 200,
    body: JSON.stringify(data)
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

// src/handlers/getUser.ts
var getUserHandler = async (event) => {
  try {
    const id = event.pathParameters?.id;
    if (!id) {
      return notFound("Usuario no encontrado");
    }
    const result = await dynamo.send(new import_lib_dynamodb2.GetCommand({
      TableName: process.env.USERS_TABLE,
      Key: { userId: id }
    }));
    if (!result.Item) {
      return notFound("Usuario no encontrado en la base de datos");
    }
    const { password, ...userPublic } = result.Item;
    return ok({ user: userPublic });
  } catch (error) {
    console.error("Error en getUser:", error);
    return internalError("Internal server error");
  }
};
var getUser = withCors(getUserHandler);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getUser
});
//# sourceMappingURL=getUser.js.map
