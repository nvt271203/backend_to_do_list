import { getAllUsersService, createUserService, deleteUserService, getUserByIdService, updateUserService } from "../models/userModel.js";

const handleResponse = (res, status, message, data) => {
    res.status(status).json({
        status,
        message,
        data
    });
}
export const createUser = async (req, res, next) => {
    try {
        const { name, email } = req.body;
        const newUser = await createUserService(name, email);
        handleResponse(res, 201, "User created successfully", newUser);
    } catch (err) {
        next(err);
    }
} 
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await getAllUsersService();
        handleResponse(res, 200, "Users retrieved successfully", users);
    } catch (err) {
        next(err);
    }
};
export const getUserById = async (req, res, next) => {
    try {
        const users = await getUserByIdService(req.params.id);
        if (!users) {
            return handleResponse(res, 404, "User not found", null);
        }
        handleResponse(res, 200, "Users retrieved successfully", users);
    } catch (err) {
        next(err);
    }
};
export const updateUser = async (req, res, next) => {
    const {name, email} = req.body;
    try {
        const users = await updateUserService(req.params.id, name, email);
        if (!users || users.length === 0) {
            return handleResponse(res, 404, "User not found", null);
        }
        handleResponse(res, 200, "Users updated successfully", users);
    } catch (err) {
        next(err);
    }
};
export const deleteUser = async (req, res, next) => {
    try {
        const users = await deleteUserService(req.params.id);
        if (!users) {
            return handleResponse(res, 404, "User not found", null);
        }
        handleResponse(res, 200, "Users deleted successfully", users);
    } catch (err) {
        next(err);
    }
};