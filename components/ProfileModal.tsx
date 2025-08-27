"use client"


type profileModalProps = {
    profileOpen:boolean;
    setProfileOpen:(open: boolean) => void;
}

export default function ProfileModal ({setProfileOpen, profileOpen}: profileModalProps) {

    return (
<div
  onClick={() => setProfileOpen(false)}
  className="fixed inset-0 z-40 bg-black/20 flex items-center justify-center md:bg-transparent md:inset-auto md:flex-none"
>
  <div
    onClick={(e) => e.stopPropagation()}
    className="
      absolute
      w-48 bg-white text-black rounded-xl shadow-lg p-4 z-50
      left-0 right-0 mx-auto top-1/2 transform -translate-y-1/2
      md:top-auto md:mt-20 md:pt-10 md:right-0 md:left-auto md:w-60 md:mx-0 md:translate-y-0
    "
  >
    <p className="font-semibold">Dylan Frank</p>
    <p className="text-sm text-gray-500">dylan96@mail.com</p>
    <hr className="my-3" />
    <ul className="space-y-2 text-sm">
      <li className="cursor-pointer hover:text-blue-600">Teams</li>
      <li className="cursor-pointer hover:text-blue-600">Contact Persons</li>
      <li className="cursor-pointer hover:text-blue-600">Change Password</li>
      <li className="cursor-pointer hover:text-blue-600">2FA</li>
      <li className="cursor-pointer text-red-500">Logout</li>
    </ul>
  </div>
</div>


    )
}