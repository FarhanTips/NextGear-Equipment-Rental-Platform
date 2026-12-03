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

function createAuthInstance(client: MongoClient) {
    const db = client.db("NextGear");
    return betterAuth({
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
                },
            },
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
                maxAge: 5 * 60, // 5 minutes
            },
        },
        database: mongodbAdapter(db, {
            client,
        }),
    });
}

type AuthInstance = ReturnType<typeof createAuthInstance>;

type AuthCache = {
    client: MongoClient;
    authPromise: Promise<AuthInstance>;
};

const globalForAuth = globalThis as unknown as {
    __nextGearAuthCache?: AuthCache;
};

function isTopologyClosed(client: MongoClient): boolean {
    const state = (client as unknown as {
        topology?: { s?: { state?: string } };
    }).topology?.s?.state;
    return state === "closed" || state === "closing";
}

async function resolveAuth(): Promise<AuthInstance> {
    const existing = globalForAuth.__nextGearAuthCache;
    if (existing && !isTopologyClosed(existing.client)) {
        try {
            const instance = await existing.authPromise;
            if (!isTopologyClosed(existing.client)) {
                return instance;
            }
        } catch {
            // Reset below and retry
        }
    }

    const mongoUrl = process.env.MONGODB_URL?.trim();
    if (!mongoUrl) {
        throw new Error("MONGODB_URL is missing in environment variables");
    }

    const client = new MongoClient(mongoUrl, {
        serverSelectionTimeoutMS: 20000,
        connectTimeoutMS: 20000,
        maxPoolSize: 10,
        minPoolSize: 0,
    });

    const clearCache = () => {
        if (globalForAuth.__nextGearAuthCache?.client === client) {
            delete globalForAuth.__nextGearAuthCache;
        }
    };

    client.on("topologyClosed", clearCache);
    client.on("close", clearCache);

    const authPromise = client
        .connect()
        .then(() => createAuthInstance(client))
        .catch((err) => {
            clearCache();
            throw err;
        });

    globalForAuth.__nextGearAuthCache = { client, authPromise };
    return authPromise;
}

// প্রজেক্টের বাকি সব ফাইলে আগের মতোই `auth` ব্যবহার করা যাবে
export const auth = new Proxy({} as AuthInstance, {
    get(_target, prop, receiver) {
        return async (...args: unknown[]) => {
            const realAuth = await resolveAuth();
            const value = Reflect.get(realAuth, prop, receiver);
            if (typeof value === "function") {
                return value.apply(realAuth, args);
            }
            return value;
        };
    },
});
