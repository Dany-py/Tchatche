import * as service from '../service/user.service'

/**
 * HTTP handler: crée un utilisateur.
 */
export const createUser = async (req, res) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    } catch (error) {
    if (error instanceof Error) {
    res.status(400).json({ error: error.message })
    } else {
        console.error(error);
        res.status(500).json({ error: 'Internal Error Server.' })
    }
  }
};
