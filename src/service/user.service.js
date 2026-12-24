
import Client from "../../prisma.config";
import bcrypt from "bcrypt"

export async function createUser(name, email, password) {
    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = await Client.orm.public.User.whereUnique({
        email:normalizedEmail})
        .first()
    if (existingUser){
        throw new Error("Un compte existe déjà avec ce email")
    }
    
    const password_hash = await bcrypt.hash(password, 12)

    try {
        const createdUser = await Client.orm.public.User.Create({
            full_name: name.trim(),
            email: normalizedEmail,
            password_hash,
        })
        return {
            id: createdUser.id,
            full_name: createdUser.full_name,
            email: createdUser.email
        }
    } catch (err) {
        if (err?.code === "23505" || err?.code === "P2002") {
            throw new Error("Un compte existe déjà avec cet email1")
        }
        throw err
    }
}

export async function getUserByEmail(email) {
    try{
        return await Client.orm.public.User.whereUnique({email: email}).select({
            full_name,
            email,
            password_hash
        })
    } catch (e) {
        throw e
    }
}

export async function deleteUser(id) {
    try {
        return await Client.orm.public.User.deleteFirst({id: id})
    } catch (e) {
        throw e
    }
}