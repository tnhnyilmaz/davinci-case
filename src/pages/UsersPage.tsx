import { useDispatch, useSelector } from 'react-redux';
import BackgroundShape from '../components/background/BackgroundShape'
import UserCard from '../components/users/UserCard'
import type { AppDispatch, RootState } from '../redux/store';
import { useEffect } from 'react';
import { fetchUsers } from '../redux/usersSlice';

const UsersPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { users, loading, error } = useSelector(
        (state: RootState) => state.users
    );


    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    if (loading) return <p>Loading users...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="relative w-full min-h-screen bg-bgLight overflow-hidden">
            {/* BackgroundShape arka plana absolute yerleştirilir */}
            <div className="fixed inset-0 z-0">
                <BackgroundShape />
            </div>

            {/* İçerik navbar’ın ve arkaplanın üstünde */}
            <div className="relative z-10 container mx-auto pt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {users.map((user) => (
                        <UserCard key={user.id} user={user} />
                    ))}
                </div>

            </div>
        </div >
    )
}

export default UsersPage