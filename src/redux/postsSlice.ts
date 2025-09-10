import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface Post {
    id: number;
    title: string;
    body: string;
}
interface PostState {
    posts: Post[];
    userPosts: Post[];
    loading: boolean;
    error: string | null;
}

const initialState: PostState = {
    posts: [],
    userPosts: [],
    loading: false,
    error: null,
};

export const fetchPosts = createAsyncThunk<Post[]>(
    'posts/fetchPosts',
    async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        return res.json();
    }
);


export const fetchPostsByUserId = createAsyncThunk<Post[], number>(
    'posts/fetchPostsByUserId',
    async (userId: number) => {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        return res.json();
    }
);

export const deletePost = createAsyncThunk<number, number>(
    'posts/deletePost',
    async (id: number, { rejectWithValue }) => {
        try {
            const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                throw new Error('Failed to delete post');
            }

            return id;
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

export const editPost = createAsyncThunk<Post, { id: number; title: string; body: string }>(
    'posts/editPost',
    async ({ id, title, body }, { rejectWithValue }) => {
        try {
            const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title: title, body: body }),
            });

            if (!res.ok) {
                throw new Error('Failed to edit post');
            }

            const updatedPost = await res.json();
            return updatedPost;
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);


const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.loading = false;
                state.posts = action.payload;
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'an error occurred'
            })
            .addCase(fetchPostsByUserId.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchPostsByUserId.fulfilled, (state, action) => {
                state.loading = false;
                state.userPosts = action.payload;
            })
            .addCase(fetchPostsByUserId.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'An error occurred';
            })
            .addCase(deletePost.pending, (state) => {
                state.loading = true;
            })
            .addCase(deletePost.fulfilled, (state, action) => {
                state.loading = false;
                state.posts = state.posts.filter(post => post.id !== action.payload);
                state.userPosts = state.userPosts.filter(post => post.id !== action.payload);
            })
            .addCase(deletePost.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || 'An error occurred';
            })
            .addCase(editPost.pending, (state) => {
                state.loading = true;
            })
            .addCase(editPost.fulfilled, (state, action) => {
                state.loading = false;
                state.posts = state.posts.map(post =>
                    post.id === action.payload.id ? action.payload : post
                );
                state.userPosts = state.userPosts.map(post =>
                    post.id === action.payload.id ? action.payload : post
                );
            })
            .addCase(editPost.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || 'An error occurred';
            })
            ;
    }
});
export default postsSlice.reducer;