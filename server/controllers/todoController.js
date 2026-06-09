import Todo from '../models/Todo.js';

export const getTodos = async (req, res) => {
  try {
    const { filter } = req.query;
    const query = { userId: req.user._id };

    if (filter === 'completed') {
      query.completed = true;
    } else if (filter === 'pending') {
      query.completed = false;
    }

    const todos = await Todo.find(query).sort({ createdAt: -1 });

    const total = await Todo.countDocuments({ userId: req.user._id });
    const completed = await Todo.countDocuments({ userId: req.user._id, completed: true });
    const pending = total - completed;

    res.status(200).json({
      todos,
      stats: { total, completed, pending },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Todo title is required' });
    }

    const todo = await Todo.create({
      title: title.trim(),
      userId: req.user._id,
    });

    res.status(201).json({
      message: 'Todo created successfully',
      todo,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { title, completed } = req.body;

    const todo = await Todo.findOne({ _id: req.params.id, userId: req.user._id });

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ message: 'Todo title cannot be empty' });
      }
      todo.title = title.trim();
    }

    if (completed !== undefined) {
      todo.completed = completed;
    }

    await todo.save();

    res.status(200).json({
      message: 'Todo updated successfully',
      todo,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid todo ID' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    res.status(200).json({ message: 'Todo deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid todo ID' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
