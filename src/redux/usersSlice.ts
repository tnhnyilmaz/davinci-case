import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}
interface UserState {
    users: User[];
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    users: [],
    loading: false,
    error: null,
};

// Async thunk to fetch users
export const fetchUsers = createAsyncThunk<User[]>(
    'users/fetchUsers',
    async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        return res.json();
    }
);


// Tek kullanıcıyı id’ye göre çekmek için
export const fetchUserById = createAsyncThunk<User, number>(
    'users/fetchUserById',
    async (id: number) => {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        return res.json();
    }
);


const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'an error occurred'
            })

            .addCase(fetchUserById.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUserById.fulfilled, (state, action) => {
                state.loading = false;
                // Eğer kullanıcı zaten varsa ekleme
                const exists = state.users.find(u => u.id === action.payload.id);
                if (!exists) {
                    state.users.push(action.payload);
                }
            })

            .addCase(fetchUserById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'an error occurred';
            });

}
});
export default usersSlice.reducer;