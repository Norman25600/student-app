let users = [];

export default function handler(req, res) {
  if (req.method === "POST") {
    users.push(req.body);
    return res.status(200).json({ message: "User added" });
  }

  if (req.method === "GET") {
    return res.status(200).json(users);
  }
}