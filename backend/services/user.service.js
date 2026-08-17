import * as userRepository from "../repositories/user.repository.js";
import createError from "http-errors";
import sendEmail from "../utils/sendEmail.js";
import { registrationSuccessTemplate } from "../utils/emailTemplates.js";

export const createUser = async (teamName, teamMembers, email, phone) => {
  if (!teamName) {
    throw createError(400, "Team name is required");
  }

  if (!Array.isArray(teamMembers) || teamMembers.length < 1) {
    throw createError(400, "At least one team member is required");
  }

  if (teamMembers.length > 4) {
    throw createError(400, "A team can have maximum 4 members");
  }

  if (!email) {
    throw createError(400, "Email is required");
  }

  if (!phone) {
    throw createError(400, "Phone is required");
  }

  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    throw createError(409, "User already exists");
  }

  const user = await userRepository.createUser({
    teamName,
    teamMembers,
    email,
    phone,
  });

  const html = registrationSuccessTemplate({
    teamName,
    teamMembers,
  });

  await sendEmail(
    email,
    "ConnectX Hackathon — Registration Successful 🎉",
    html,
  );

  return user;
};
