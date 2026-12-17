import { User } from "../models/user.models.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../../../Completed-building-complete-backend/src/utils/async-handler.js";
import { sendEmail } from "../../../Completed-building-complete-backend/src/utils/mail.js";

// generat user access and refresh tokens
const generateAccessAndRefreshTokens = async (userId) => {
  try {
    const user = await User.findById(userId);

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    // set the rfresh token
    user.refreshToken = refreshToken;

    // save the data
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(
      500,
      "Something went wrong while generating access token",
    );
  }
};

const registerUser = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  //   check if the user already exists
  const existedUser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existedUser) {
    throw new ApiError(409, "User with email or username already exists", []);
  }

  //   if not create new user
  const user = await User.create({
    email,
    password,
    username,
    isEmailVerified: false,
  });

  //   generate temporary token for the user for email
  const { unhashedToken, hashedToken, tokenExpiry } =
    user.generateTemporaryToken();

  // set the temp token to email values
  user.emailVerificationToken = hashedToken;
  user.emailVerificationExpiry = tokenExpiry;

  //   save values
  await user.save({ validateBeforeSave: false });

  //   now send the mail
  await sendEmail({
    email: user?.email,
    subject: "Please verify your email",
    mailgenContent: emailVerificationMailgenContent(
      user.username,
      `${req.protocol}://${req.get("host")}/api/v1/users/verify-email/${unhashedToken}`,
    ),
  });

  //   get response with selected values
  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken -emailVerificationToken -emailVerificationExpiry",
  );

  if (!createdUser) {
    throw new ApiError(500, "Something went wrong while registering a user");
  }

  return res
    .status(201)
    .json(
      new ApiResponse(
        200,
        { user: createdUser },
        "User registered successfully and verification email has been sent on your email",
      ),
    );
});
