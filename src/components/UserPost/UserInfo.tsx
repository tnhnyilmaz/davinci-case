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


const UserInfo = ({ user, }: UserInfoProps) => {
    return (
        <div className="container flex h-52 mx-auto p-4 bg-slate-400  w-3/4 rounded-lg shadow-md">

            {/* Avatar */}
            <div className="w-36 h-36  rounded-full overflow-hidden ring-4 ring-white shadow mx-auto mt-4 shrink-0 ">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/6858/6858485.png"
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Kullanıcı bilgileri */}
            <div className="flex flex-col items-center justify-center text-white w-full px-10 gap-5">
                <div>
                    <h2 className="text-2xl font-bold text-center mt-2">
                        {user.name} | @{user.username}
                    </h2>
                </div>
                <div className="flex gap-10 text-white">
                    <div className="flex flex-col gap-2 justify-start items-start">
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <MdOutlineMail />
                            {user.email}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <TbWorld />
                            {user.website}
                        </div>

                        <div className='flex items-center gap-2 text-white text-sm'>
                            <FaPhone />
                            {user.phone}
                        </div>

                    </div>
                    <div className="flex flex-col gap-2 justify-start items-start">
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <IoLocationSharp />
                            {user.address.city}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <SiGooglestreetview />
                            {user.company.name}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <FaSignsPost />
                            {user.address.zipcode}
                        </div>
                    </div>


                    <div className="flex flex-col gap-2 justify-start items-start">
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <SiJirasoftware />
                            {user.company.name}
                        </div>

                        <div className='flex items-center gap-2 text-white text-sm'>
                            <IoMegaphone />
                            {user.company.catchPhrase}
                        </div>
                        <div className='flex items-center gap-2 text-white text-sm'>
                            <IoMegaphone />
                            {user.company.bs}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserInfo