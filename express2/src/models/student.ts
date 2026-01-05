import mongoose, {Schema, Document} from "mongoose";

 interface IStudent extends Document {
    name: string;
    email: string;
    age: number;
    class: string;
}

const StudentSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number, required: true },
    class: { type: String, required: true },
});

export const StudentModel = mongoose.model<IStudent>('Student', StudentSchema); 