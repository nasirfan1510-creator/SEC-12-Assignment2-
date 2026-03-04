const { User, Task } = require('../models');

exports.createUser = async (req, res) => {
    const user = await User.create(req.body);
    res.status(201).json(user);
};

exports.getUsers = async (req, res) => {
    const users = await User.findAll();
    res.json(users);
};

exports.getUserWithTasks = async (req, res) => {
    const user = await User.findByPk(req.params.id, {
        include: Task
    });

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
};
