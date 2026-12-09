/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event, EventType, VenueType } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  for (const record of event.Records) {
    //gets the event details from the message
    const message: Event = JSON.parse(record.Sns.Message);
    const venueType = record.Sns.MessageAttributes.venue_type.Value as VenueType;
    const eventType = record.Sns.MessageAttributes.event_type.Value as EventType;

    //sport events can't be in a theatre
    if (venueType === "Theatre" && eventType === "Sport") {
      throw new Error("Sport events cannot be held in a Theatre venue");
    }

    const item: DBEventItem = {
      ...message,
      venueType,
      eventType,
    };

    //stores the new event
    await ddbDocClient.send(
      new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: item,
      })
    );
  }
};
