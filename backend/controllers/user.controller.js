import * as userService from "../services/user.service.js";

export const createUser = async (req, res, next) => {
  try {
    console.log("REQ BODY:", req.body);
    const { teamName, teamMembers, email, phone } = req.body;

    const user = await userService.createUser(
      teamName,
      teamMembers,
      email,
      phone,
    );

    res.status(201).json({
      success: true,
      message: "Team registered successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};
