/* eslint-disable import/extensions, import/no-absolute-path */
import { SQSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { Order } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  for (const record of event.Records) {
    //messages comes through sns so parse it twice
    const recordBody = JSON.parse(record.body);
    const order: Order = JSON.parse(recordBody.Message);

    //saves the order with a timestamp
    await ddbDocClient.send(
      new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: { ...order, timeStamp: new Date().toString() },
      })
    );
  }
};
