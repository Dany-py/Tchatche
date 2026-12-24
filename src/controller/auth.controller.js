import * as authService from '../service'

async function register(req, res) {
    try {
        const user = await authService.register(req.body)
        res.status(201).json(user)
    } catch (error) {
        console.error(error);
        res.status(500).json({error: 'Internal Error Server.'})
    }
}

async function login(req, res) {
    try {
        const user = await authService.login(req.body)
        res.status(201).json(user)
    } catch (error) {
        console.error(error);
        res.status(500).json({error: 'Internal Error Server.'})
    }
}