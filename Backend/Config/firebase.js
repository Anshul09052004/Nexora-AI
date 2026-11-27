import { initializeApp, cert } from "firebase-admin/app";
import serviceAccount from "../serviceAccountKey.json" with { type: "json" };

function connectFirebase()
{
    return initializeApp({
        credential: cert(serviceAccount)
    });
}

export default connectFirebase();