import { create } from "zustand";

export const usePostStore = create((set) => ({
    posts: [],
    loading: false,
    error: null,
    fetchPosts: async () => {
        set({loading: true, error: null})
        try {
            const res = await fetch("https://69e7417d68208c1debe88dc2.mockapi.io/api/users/user");
            const data = await res.json();
            set({posts: data, loading: false})
        } catch (error) {
            set({error: 'Failed'})
        }
    }
}))