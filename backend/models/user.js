import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    teamName: {
      type: String,
      required: true,
      trim: true,
    },

    teamMembers: {
      type: [
        {
          name: {
            type: String,
            required: true,
            trim: true,
          },
        },
      ],
      validate: {
        validator: (members) => members.length >= 1 && members.length <= 4,
        message: "A team must have between 1 and 4 members",
      },
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;
