import { z } from "zod";

let essentialCredentials = {}

const credentialsSchema = z.object({
    PORT: z.coerce.number().int().default(3000),
    DATABASE_URI: z.string(),
    JWT_SECRET: z.string(),
    CLOUD_NAME: z.string(),
    CLOUD_API_KEY: z.coerce.number().int(),
    CLOUD_API_SECRET: z.string()
})

try{ 
    essentialCredentials = credentialsSchema.parse({
        PORT: process.env.PORT,
        DATABASE_URI: process.env.DATABASE_URI,
        JWT_SECRET: process.env.JWT_SECRET,
        CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
        CLOUD_API_KEY: process.env.CLOUDINARY_API_KEY,
        CLOUD_API_SECRET: process.env.CLOUDINARY_API_SECRET
    })
}
catch (err) {
    console.error(`Environment Validation Error: ${err}`);
    process.exit(1);
}

export default essentialCredentials;