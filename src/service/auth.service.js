
import * as userService from './user.service';
import crypt from 'bcrypt'

async function register(full_name, email, password) {
    try {
        await userService.createUser(full_name, email, password)
    } catch (error) {
        throw error
    }
}

async function login (email, password) {
    try {
        const user = await userService.getUserByEmail(email)
        if (!crypt.compare(password, user.password_hash)) {
            throw new Error('Email or Password error.')
        }
        return {
            id: user.id,
            name: user.full_name,
            email: user.email
        }
    } catch (error) {
        throw error
    }
}