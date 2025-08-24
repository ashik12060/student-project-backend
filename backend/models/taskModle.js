// // models/taskModel.js
// const mongoose = require("mongoose");

// const taskSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//     },
//     description: String,
//     file: {
//       data: String, // Base64 or cloud storage URL
//       name: String,
//       type: String,
//     },
//     assignedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User", // Teacher (admin)
//       required: true,
//     },
//     assignedTo: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User", // Student (user)
//       required: true,
//     },
//     studentResponse: {
//       content: String,
//       file: {
//         data: String,
//         name: String,
//         type: String,
//       },
//     },

//     feedback: [
//       {
//         content: String,
//         file: {
//           data: String,
//           name: String,
//           type: String,
//         },
//         givenAt: {
//           type: Date,
//           default: Date.now,
//         },
//         givenBy: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "User",
//         },
//       },
//     ],

//     status: {
//       type: String,
//       enum: ["assigned", "submitted", "reviewed"],
//       default: "assigned",
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Task", taskSchema);

// models/taskModel.js
const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
  data: String, // Base64 or cloud storage URL
  name: String,
  type: String,
});

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    file: fileSchema, // Task file

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Teacher (admin)
      required: [true, "AssignedBy is required when creating a task"],
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Student (user)
      required: [true, "AssignedTo is required when creating a task"],
    },

    studentResponse: {
      content: { type: String, trim: true },
      file: fileSchema,
      submittedAt: {
        type: Date,
      },
    },

    feedback: [
      {
        content: { type: String, trim: true },
        file: fileSchema,
        givenAt: {
          type: Date,
          default: Date.now,
        },
        givenBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      },
    ],

    status: {
      type: String,
      enum: ["assigned", "submitted", "reviewed"],
      default: "assigned",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
