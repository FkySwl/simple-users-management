import users from '../users/users.js';
import { useState } from 'react';
//userList dari sistem

function UserLists() {
    const [dataUser, setDataUser] = useState(users);
    console.log(dataUser);

    return (
        <>
            <div className='bg-slate-700 rounded-lg shadow-2xl shadow-gray-900 p-3 text-slate-100 w-11/12 md:w-5/6'>
                <h2 className='text-4xl font-bold'>List Users From File</h2>
                <ul className='flex flex-row gap-2 mt-2 md:grid grid-cols-2'>
                    {dataUser.map(user => (
                        <li key={user.id}
                            className='bg-slate-500 p-2 rounded-xl text-gray-800 flex justify-between items-center'>
                            <div>
                                <p className='text-xl font-bold'>{user.nama}</p>
                                <p className='inline'>{user.profesi} | </p>
                                <p className='inline'>{user.kota}</p>
                            </div>
                            <button className='bg-red-700 py-1 px-2 text-red-300 font-bold rounded-lg'
                            onClick={() => setDataUser(dataUser.filter(usr => usr.id !== user.id))}>Delete</button>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default UserLists