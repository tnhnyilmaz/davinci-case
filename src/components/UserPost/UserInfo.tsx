import React from 'react'
import { FaPhone } from 'react-icons/fa'
import { FaSignsPost } from 'react-icons/fa6'
import { IoLocationSharp, IoMegaphone } from 'react-icons/io5'
import { MdOutlineMail } from 'react-icons/md'
import { SiGooglestreetview, SiJirasoftware } from 'react-icons/si'
import { TbWorld } from 'react-icons/tb'

type UserInfoProps = {
    user: {
        id: number;
        name: string;
        username: string;
        email: string;
        phone: string;
        website: string;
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
        company: {
            name: string;
            catchPhrase: string;
            bs: string;
        };
    };
};

const UserInfo = ({ user }: UserInfoProps) => {
    return (
        <div className="container mx-auto p-4 bg-slate-400 rounded-lg shadow-md w-full md:w-full flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
            {/* Avatar */}
            <div className="w-36 h-36 rounded-full overflow-hidden ring-4 ring-white shadow mx-auto md:mx-0 mt-4 md:mt-0 shrink-0">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/6858/6858485.png"
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Kullanıcı bilgileri */}
            <div className="flex flex-col items-center md:items-start text-white gap-4 w-full px-4 md:px-0 ">
                {/* Name & Username */}
                <h2 className="text-xl md:text-2xl font-bold text-center md:text-left">
                    {user.name} | @{user.username}
                </h2>

                {/* Bilgiler container */}
                <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-full ">
                    {/* Sol kolon */}
                    <div className="flex flex-col gap-2">
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <MdOutlineMail /> {user.email}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <TbWorld /> {user.website}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <FaPhone /> {user.phone}
                        </div>
                    </div>

                    {/* Orta kolon */}
                    <div className="flex flex-col gap-2">
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <IoLocationSharp /> {user.address?.city ?? "N/A"}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <SiGooglestreetview /> {user.company?.name ?? "N/A"}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <FaSignsPost /> {user.address?.zipcode ?? "N/A"}
                        </div>
                    </div>

                    {/* Sağ kolon */}
                    <div className="flex flex-col gap-2">
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <SiJirasoftware /> {user.company?.name ?? "N/A"}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <IoMegaphone /> {user.company?.catchPhrase ?? "N/A"}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <IoMegaphone /> {user.company?.bs ?? "N/A"}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserInfo;
