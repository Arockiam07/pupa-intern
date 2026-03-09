const Task = require('../models/Task');
const User = require('../models/User');

// Get all tasks
exports.getTasks = async (req, res) => {
    try {
        const { userId } = req.query;
        // Filter tasks where the user is an assignee. 
        // Note: If userId is provided, we filter by it. 
        // Based on requirement: "visible only to the specific user who was assigned as the assignee"
        const query = userId ? { assignees: userId } : {};
        const tasks = await Task.find(query).populate({ path: 'assignees', select: 'name email' });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new task
exports.createTask = async (req, res) => {
    try {
        const task = new Task(req.body);
        const savedTask = await task.save();
        const populatedTask = await Task.findById(savedTask._id).populate({ path: 'assignees', select: 'name email' });
        res.status(201).json(populatedTask);
    } catch (error) {
        console.error('Task creation failed:', error);
        res.status(400).json({ message: error.message });
    }
};

// Update task
exports.updateTask = async (req, res) => {
    try {
        const oldTask = await Task.findById(req.params.id);
        if (!oldTask) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).populate({ path: 'assignees', select: 'name email' });

        // Activity log for adding an assignee
        if (req.body.assignees && req.body.updatedBy) {
            const oldAssigneeIds = oldTask.assignees.map(a => a.toString());
            const newAssigneeIds = req.body.assignees;

            // Find newly added assignees
            const addedIds = newAssigneeIds.filter(id => !oldAssigneeIds.includes(id));

            if (addedIds.length > 0) {
                const addedUsers = await User.find({ _id: { $in: addedIds } });
                const addedNames = addedUsers.map(u => u.name).join(', ');

                const newActivity = {
                    user: req.body.updatedBy,
                    action: 'assigned',
                    target: addedNames,
                    createdAt: new Date(),
                    avatar: req.body.userAvatar
                };

                task.activities.unshift(newActivity);
                if (task.activities.length > 20) task.activities.pop();
                await task.save();
            }
        }

        res.json(task);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Add comment to task
exports.addComment = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        if (!Array.isArray(task.comments)) {
            task.comments = [];
        }

        const newComment = {
            text: req.body.text,
            user: req.body.user,
            createdAt: new Date()
        };

        task.comments.push(newComment);

        // Log activity for comment
        const newActivity = {
            user: req.body.user,
            action: 'added a comment',
            target: req.body.text.substring(0, 30) + (req.body.text.length > 30 ? '...' : ''),
            createdAt: new Date(),
            avatar: req.body.userAvatar
        };

        if (!task.activities) task.activities = [];
        task.activities.unshift(newActivity);
        if (task.activities.length > 20) task.activities.pop();

        await task.save();

        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete task
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
