import { v2 } from "cloudinary";
import essentialCredentials from "../env.js";

v2.config({
    cloud_name: essentialCredentials.CLOUD_NAME,
    api_key: essentialCredentials.CLOUD_API_KEY,
    api_secret: essentialCredentials.CLOUD_API_SECRET,
})

export default v2;