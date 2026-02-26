import express from "express";
import db from "./db.js";
import Swal from "sweetalert2";

const router = express.Router();

// post a content
router.post("/", async (req, res) => {
    const { title, contents, author } = req.body;
    if (!title || !contents || !author) {
        return res.status(400).json({
            message: "Input fields can't be empty",
            status: false
        });


    }
    console.log(req.body)

    try {

        const result = await db.query("INSERT INTO blogcontent(title, contents, author) VALUES ($1, $2, $3) RETURNING *",
            [title, contents, author])


        res.status(201).json({
            message: "contents added sucessfully",
            status: true,
            data: result.rows[0]
        })

    } catch (error) {
        res.status(500).json({
            message: "failed to add contents",
            status: false,
            error: error.message
        })
    }
});

// get all posts
router.get("/", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM blogcontent")
        res.status(200).json({
            message: "contents fetched",
            status: true,
            data: result.rows
        })
    } catch (error) {
        res.status(500).json({
            message: "failed to fetch contents",
            status: false
        })
    }
});

// get a particular post
router.get("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const result = await db.query("SELECT * FROM blogcontent WHERE id = $1", [id]);

        res.json({
            data: result.rows[0]
        })
    } catch (error) {
        res.status(500).json({
            message: "failed to fetch the content",
            status: false
        })
    }
});

// delete a post
router.delete("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id)

        const result = await db.query("SELECT * FROM blogcontent WHERE id = $1", [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Content not found",
                status: false
            });
        }
        await db.query("DELETE FROM blogcontent WHERE id = $1", [id]);

        res.json({
            data: "content deleted"
        })
    } catch (error) {
        res.status(500).json({
            message: "failed to detele the content",
            status: false
        })
    }
})

// register an admin
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const adminCheck = await db.query("SELECT * FROM admin_t WHERE email = $1", [email]);

        if (adminCheck.rows.length > 0) {
            res.status(400).json({ message: "Account already exists" })
        } else {
            await db.query("INSERT INTO admin_t (name, email, password) VALUES($1, $2, $3)",
                [name, email, password]);

            res.status(201).json({ message: "user created successfully" })
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server Error" })
    }
});

// login a user
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        const result = await db.query("SELECT * FROM admin_t WHERE email = $1", [email]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "No account found"
            })
        };
        const user = result.rows[0]
        const storedpassword = user.password;

        if (password !== storedpassword) {
            return res.status(401).json({
                message: "Incorrect password",
            });
        }

        res.status(200).json({
            message: "Login successful",
            admin: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Server error",
        });
    }
});

export default router;