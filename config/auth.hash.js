import bcrypt from "bcryptjs";  

export const generateHashedPassword = async (userPassword) => {
    // Generating Salt for the password
    const passwordSalt = await bcrypt.genSalt(10);   // 10(default) is salt rounds 

    // Generating Hash value of password using salt
    const hashedPassword = await bcrypt.hash(userPassword, passwordSalt);

    return hashedPassword;
};

export const isPasswordValid = async (userPassword, hashedPassword) => await bcrypt.compare(userPassword, hashedPassword);