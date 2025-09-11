import { FaPhone } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { MdOutlineMail } from 'react-icons/md'
import { SiJirasoftware } from 'react-icons/si'
import { TbWorld } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'

type UserCardProps = {
    user: {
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
    };
}
//Confirm Deletion Are you sure you want to delete this post?
const UserCard = ({ user }: UserCardProps) => {
    const navigation = useNavigate();

    return (
        <div className="relative flex justify-center mt-32 group">
            <div className="w-full h-80  bg-blackCard rounded-2xl p-5  flex flex-col justify-between shadow-lg relative overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:shadow-2xl">
                {/* Card içeriği */}
                <p
                    className={"text-left text-white mt-28 mx-auto text-sm"}
                >
                    {user.name} | @{user.username}
                </p>
                <div className='flex  gap-4 justify-center '>
                    <div className='flex flex-col gap-2'>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <MdOutlineMail />
                            {user.email}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <IoLocationSharp />
                            {user.address?.city ?? "Loading..."}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <FaPhone />
                            {user.phone}
                        </div>

                    </div>
                    <div className='flex flex-col justify-start items-start gap-2 text-white text-sm'>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <TbWorld />
                            {user.website}
                        </div><div className='flex items-center gap-2 text-white text-sm'>
                            <SiJirasoftware />
                            {user.company.name}
                        </div>
                    </div>
                </div>
                <button className='p-2 bg-orange rounded-lg text-white font-semibold hover:bg-opacity-40 duration-300'
                    onClick={() => navigation(`/user/${user.id}/posts`)}
                >Show Posts</button>
            </div>
            {/* Card başlığı */}
            <div
                className="absolute top-0 left-1/2 text-center font-semibold -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-white rounded-full p-1 shadow-lg flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:shadow-2xl"
            >
                <img
                    src="https://cdn-icons-png.flaticon.com/512/6858/6858485.png"
                    alt="User Avatar"
                    className="w-full h-full object-cover rounded-full"
                />
            </div>
        </div>

    )
}

export default UserCard