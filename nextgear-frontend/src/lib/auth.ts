// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { jwt } from "better-auth/plugins"
// // import dns from "node:dns";

// // if (process.env.NODE_ENV === "development") {
// //     dns.setServers(["8.8.8.8", "8.8.4.4"]);
// // }


// const globalForMongo = globalThis as typeof globalThis & {
//     mongoClientPromise?: Promise<MongoClient>;
// };

// const clientPromise =
//     globalForMongo.mongoClientPromise ??=
//         new MongoClient(process.env.MONGODB_URL as string, {
//             serverSelectionTimeoutMS: 10000,
//             connectTimeoutMS: 10000,
//             maxPoolSize: 10,
//             minPoolSize: 0,
//         })
//         .connect()
//         .catch((error) => {
//             globalForMongo.mongoClientPromise = undefined;
//             throw error;
//         });

// const client = await clientPromise;

// const db = client.db("NextGear");

// export const auth = betterAuth({
//     emailAndPassword: {
//         enabled: true,
//         autoSignIn: false,
//         minPasswordLength: 6,
//         maxPasswordLength: 18,
//     },
//     socialProviders: {
//         google: {
//             clientId: process.env.GOOGLE_CLIENT_ID as string,
//             clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
//         },
//     },
//     user: {
//         additionalFields: {
//             userRole: {
//                 type: ["customer", "owner", "admin"],
//                 input: false,
//                 defaultValue: "customer",
//                 required: true,
//             }
//         }
//     },
//     plugins: [
//         jwt({
//             jwt: {
//                 expirationTime: "2m",
//             },
//         }),
//     ],
//     session: {
//         expiresIn: 30 * 60, // 30 minutes
//         disableSessionRefresh: true,
//         cookieCache: {
//             enabled: true,
//             strategy: "jwt",
//             maxAge: 5 * 60,  // 5 minutes
//         }
//     },
//     database: mongodbAdapter(db, {
//         client,
//     }),
// });



import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const globalForMongo = globalThis as typeof globalThis & {
    mongoClient?: MongoClient;
};

function getMongoClient(): MongoClient {
    const existing = globalForMongo.mongoClient;
    // কানেকশন যদি আগে থেকেই থাকে এবং ক্লোজ না হয়ে থাকে, সেটাই রিইউজ করবে
    const state = (existing as unknown as { topology?: { s?: { state?: string } } })?.topology?.s?.state;
    if (existing && state !== "closed" && state !== "closing") {
        return existing;
    }

    const client = new MongoClient(process.env.MONGODB_URL as string, {
        serverSelectionTimeoutMS: 20000, // 10s থেকে বাড়িয়ে 20s করা হলো
        connectTimeoutMS: 20000,
        maxPoolSize: 10,
        minPoolSize: 0,
    });

    // কানেকশন ক্লোজ হয়ে গেলে ক্যাশ ক্লিয়ার করবে
    const clear = () => {
        if (globalForMongo.mongoClient === client) {
            globalForMongo.mongoClient = undefined;
        }
    };
    client.on("topologyClosed", clear);
    client.on("close", clear);

    globalForMongo.mongoClient = client;
    return client;
}

const client = getMongoClient();
const db = client.db("NextGear");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        minPasswordLength: 6,
        maxPasswordLength: 18,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },
    user: {
        additionalFields: {
            userRole: {
                type: ["customer", "owner", "admin"],
                input: false,
                defaultValue: "customer",
                required: true,
            }
        }
    },
    plugins: [
        jwt({
            jwt: {
                expirationTime: "2m",
            },
        }),
    ],
    session: {
        expiresIn: 30 * 60, // 30 minutes
        disableSessionRefresh: true,
        cookieCache: {
            enabled: true,
            strategy: "jwt",
            maxAge: 5 * 60,  // 5 minutes
        }
    },
    database: mongodbAdapter(db, {
        client,
    }),
});

