import {Request, Response} from "express";
import pool from "../models/db";
import { send } from "process";

export const fetchAllMessagesByConversationId = async (req: Request, res: Response) => {
    const { conversationId } = req.params;

    
    try {
        const result = await pool.query(
            `
            SELECT m.id, m.content, m.sender_id, m.conversation_id, m.created_at
            From messages m
            Where m.conversation_id = $1
            Order by m.created_at ASC;
            `,
            [conversationId]
        );
        res.json(result.rows);

    } catch(err) {
        res.status(500).json({error : 'Failed to fetch messages :\n ${err}'});
    }
}

export const saveMessage = async (conversationId: String, senderId: String, content: String) => {

    console.log({ conversationId, senderId, content });
    try {
        const result = await pool.query(
            `
            INSERT INTO messages (conversation_id, sender_id, content)
            Values ($1,$2,$3)
            Returning *;
            `,
            [conversationId, senderId, content]
        );
        return result.rows[0];

    } catch(err) {
        console.error('Error saving message: ', err);
        throw new Error('Failed to save message');
    }
}