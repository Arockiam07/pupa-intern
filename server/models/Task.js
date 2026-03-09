const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ["Not Started", "In Research", "In Progress", "Complete", "Done"],
  },
  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
    default: "Low",
  },
  date: {
    type: String,
    default: () =>
      new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
  },
  assignees: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  comments: {
    type: [
      {
        text: String,
        user: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    default: [],
  },
  links: {
    type: Number,
    default: 0,
  },
  column: {
    type: String,
    enum: ["todo", "inProgress", "done"],
    required: true,
  },
  userId: {
    type: String,
    required: true,
  },
  activities: [
    {
      user: String,
      action: String,
      target: String,
      createdAt: { type: Date, default: Date.now },
      avatar: String,
    },
  ],
  tags: {
    type: [String],
    default: [],
  },
});

module.exports = mongoose.model("Task", TaskSchema);
