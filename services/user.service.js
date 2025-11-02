import User from '../models/user.js'

export const getAllUsersService = async () => {
  try {
    return await User.find().sort({ createdAt: -1 });
  } catch (error) {
    throw error
  }
}

export const getUserService = async (id) => {
  try {
    return await User.findById(id);
  } catch (error) {
    throw error
  }
}

export const createUserService = async (email, firebase_uid) => {
  try {
    const newUser = new User({
      email,
      firebase_uid
    });

    return await newUser.save();
  } catch (error) {
    throw error
  }
}

export const deleteUserService = async (id) => {
  try {
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      throw new Error('User not found');
    }

    return { message: 'User deleted successfully', user: deletedUser };
  } catch (error) {
    throw error;
  }
}
