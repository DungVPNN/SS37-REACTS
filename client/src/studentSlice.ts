import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
}

interface StudentState {
  list: Student[];
  loading: boolean;
  error: string | null;
}

const initialState: StudentState = {
  list: [],
  loading: false,
  error: null,
};

export const fetchStudents = createAsyncThunk("students/fetchAll", async () => {
  const res = await axios.get<Student[]>("http://localhost:8080/students");
  return res.data;
});

export const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action: PayloadAction<Student>) => {
      state.list.push(action.payload);
    },
    updateStudent: (state, action: PayloadAction<Student>) => {
      const index = state.list.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteStudent: (state, action: PayloadAction<number>) => {
      state.list = state.list.filter((s) => s.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Lỗi khi tải dữ liệu";
      });
  },
});

export const { addStudent, updateStudent, deleteStudent } = studentSlice.actions;

export default studentSlice.reducer;
