import { SQSHandler } from "aws-lambda";

export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  for (const record of event.Records) {
    //the failed event is inside requestPayload
    const body = JSON.parse(record.body);
    console.log("Failed event: ", JSON.stringify(body.requestPayload));
  }
};
