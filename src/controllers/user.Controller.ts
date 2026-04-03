import { Request, Response } from "express";

const users = [
  { id: 1, name: "Kwame", role: "admin" },
  { id: 2, name: "Ama", role: "vendor" },
  { id: 3, name: "Kojo", role: "customer" },
];

export const getUserRole = (req: Request, res: Response) => {
  const { role } = req.query;

  try {
    if (!role) {
      return res
        .status(400)
        .json({ error: "Role query parameter is required" });
    }

    if (role === "all") {
      return res.json({ users });
    }

    const user = users.find((u) => u.role === role);

    if (!user) {
      return res
        .status(404)
        .json({ error: "User with the specified role not found" });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const createuser = (req: Request, res: Response) => {
  const { name, role } = req.body;

  if (!name || !role) {
    return res.status(400).json({ error: "Name and role are required" });
  }

  try {
    const newUser = {
      id: users.length + 1,
      name,
      role,
    };

    users.push(newUser);
    res.status(201).json({ user: newUser });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};
export const updateUser = (req: Request, res: Response) => {
  const { userId } = req.params;
  const { name, role } = req.body;

  try {
    const userIndex = users.findIndex(
      (u) => u.id === parseInt(userId as string),
    );

    if (userIndex === -1) {
      return res.status(404).json({ error: "User not found" });
    }

    const updatedUser = {
      id: users[userIndex].id,
      name: name || users[userIndex].name,
      role: role || users[userIndex].role,
    };
    users[userIndex] = updatedUser;
    res.json({ user: updatedUser });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const deleteUser = (req: Request, res: Response) => {
    const { userId } = req.params;
    const userIndex = users.findIndex((u) => u.id === parseInt(userId as string));

    if (userIndex === -1) {
      return res.status(404).json({ error: "User not found" });
    }
    users.splice(userIndex, 1);
    res.json({ message: "User deleted successfully" });
};
