import { model, Schema } from 'mongoose';

const sessionSchema = new Schema({});

export const Session = model('Session', sessionSchema, 'sessions');
