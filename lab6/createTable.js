const AWS = require("aws-sdk");

AWS.config.update({
    region: "local",
    endpoint: "http://localhost:8000",
    accessKeyId: "fakeMyKeyId",
    secretAccessKey: "fakeSecretAccessKey"
});

const dynamodb = new AWS.DynamoDB();

const params = {
    TableName: "Products",
    KeySchema: [
        { AttributeName: "id", KeyType: "HASH" }
    ],
    AttributeDefinitions: [
        { AttributeName: "id", AttributeType: "S" }
    ],
    BillingMode: "PAY_PER_REQUEST"
};

dynamodb.createTable(params, (err, data) => {
    if (err) console.log(err);
    else console.log("Table created!");
});