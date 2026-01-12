import React, { useState, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router';
import logo from "../assets/logo.png"
import {
    FaTachometerAlt,
    FaUsers,
    FaMoneyCheckAlt,
    FaFileInvoice,
    FaCalendarCheck,
    FaInbox,
    FaBriefcase,
    FaFolderOpen,
    FaBullhorn,
    FaHistory,
    FaSignOutAlt,
    FaUser,
    FaBell,
    FaChevronDown,

} from 'react-icons/fa';
import { RxCube, RxDashboard, RxExit } from 'react-icons/rx';
import { LuUsers } from 'react-icons/lu';
import { GoDatabase, GoGitBranch } from 'react-icons/go';
import { PiUsers } from 'react-icons/pi';
import { MdOutlinePending } from 'react-icons/md';
import { IoClipboardOutline, IoDocumentTextOutline } from 'react-icons/io5';
import { TbHistory, TbLogout2 } from 'react-icons/tb';
import { CiLogout } from 'react-icons/ci';
import { CgProfile } from 'react-icons/cg';
import { IoIosArrowDown } from 'react-icons/io';


const DashboardLayout = () => {
    const [openEmployee, setOpenEmployee] = useState(false);
    const [openCareer, setOpenCareer] = useState(false);
    const [greeting, setGreeting] = useState('');
    const [dateStr, setDateStr] = useState('');

    useEffect(() => {
        const now = new Date();
        const hour = now.getHours();

        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 17) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');

        const options = { day: '2-digit', month: 'long', year: 'numeric' };
        setDateStr(now.toLocaleDateString('en-GB', options));
    }, []);

    return (
        <div className="flex h-screen bg-gray-100 font-['Inter'] max-w-[1600px] mx-auto">
            {/* ===== Sidebar ===== */}
            <aside className="w-64 bg-white fixed h-full border-r border-gray-200 shadow-sm flex flex-col">
                {/* Logo */}
                <div className="h-16 flex items-center px-4">
                    <img
                        src={logo}
                        alt="logo"
                        className="w-[160px] h-[27.56px] object-contain px-4"
                    />
                </div>

                {/* Nav Links */}
                <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100%-64px)]">
                    <NavLink
                        to="/dashboard"
                        className="sidebar-link flex items-center"
                    >
                        <RxDashboard className="sidebar-icon" />
                        Dashboard
                    </NavLink>

                    {/* Employee */}
                    <div>
                        <button
                            onClick={() => setOpenEmployee(!openEmployee)}
                            className="sidebar-link flex justify-between items-center w-full"
                        >
                            <span className="flex items-center gap-4">
                                <LuUsers className="sidebar-icon" />
                                Employee
                            </span>
                            <IoIosArrowDown
                                className={`transition ${openEmployee && 'rotate-180'} sidebar-icon`}
                            />
                        </button>
                {openEmployee && (
    <div className="w-[209px] bg-[#F5F6FA] rounded-[6px] px-4 py-3 mt-1">
        <div className="pl-[36px] space-y-3">
            <NavLink
                to="/dashboard/employee-database"
                className={({ isActive }) =>
                    `block text-sm transition ${
                        isActive
                            ? 'text-black font-medium'
                            : 'text-[#5A5F7D] hover:text-black'
                    }`
                }
            >
                Employee Database
            </NavLink>

            <NavLink
                to="/dashboard/add-employee"
                className={({ isActive }) =>
                    `block text-sm transition ${
                        isActive
                            ? 'text-black font-medium'
                            : 'text-[#5A5F7D] hover:text-black'
                    }`
                }
            >
                Add New Employee
            </NavLink>

            <NavLink
                to="/dashboard/performance-report"
                className={({ isActive }) =>
                    `block text-sm transition ${
                        isActive
                            ? 'text-black font-medium'
                            : 'text-[#5A5F7D] hover:text-black'
                    }`
                }
            >
                Performance Report
            </NavLink>

            <NavLink
                to="/dashboard/performance-history"
                className={({ isActive }) =>
                    `block text-sm transition ${
                        isActive
                            ? 'text-black font-medium'
                            : 'text-[#5A5F7D] hover:text-black'
                    }`
                }
            >
                Performance History
            </NavLink>
        </div>
    </div>
)}


                    </div>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/payroll">
                        <RxCube className="sidebar-icon" />
                        Payroll
                    </NavLink>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/payslip">
                        <GoGitBranch className="sidebar-icon" />
                        Pay Slip
                    </NavLink>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/attendance">
                        <PiUsers className="sidebar-icon" />
                        Attendance
                    </NavLink>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/request-center">
                        <MdOutlinePending className="sidebar-icon" />
                        Request Center
                    </NavLink>

                    {/* Career Database */}
                    <div>
                        <button
                            onClick={() => setOpenCareer(!openCareer)}
                            className="sidebar-link flex justify-between items-center w-full"
                        >
                            <span className="flex items-center gap-4">
                                <GoDatabase className="sidebar-icon" />
                                Career Database
                            </span>
                            <IoIosArrowDown
                                className={`transition ${openCareer && 'rotate-180'} sidebar-icon`}
                            />
                        </button>

                        {openCareer && (
                            <div className="ml-12 mt-2 space-y-2 text-sm text-[#232948]">
                                <NavLink to="/dashboard/job-posts">Job Posts</NavLink>
                                <NavLink to="/dashboard/applicants">Applicants</NavLink>
                            </div>
                        )}
                    </div>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/document-manager">
                        <IoDocumentTextOutline className="sidebar-icon" />
                        Document Manager
                    </NavLink>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/notice-board">
                        <IoClipboardOutline className="sidebar-icon" />
                        Notice Board
                    </NavLink>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/activity-log">
                        <TbHistory className="sidebar-icon" />
                        Activity Log
                    </NavLink>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/exit-interview">
                        <TbLogout2 className="sidebar-icon" />
                        Exit Interview
                    </NavLink>

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/profile">
                        <CgProfile className="sidebar-icon" />
                        Profile
                    </NavLink>
                </nav>
            </aside>

            {/* ===== Main Content ===== */}
            <div className="flex-1 ml-64 flex flex-col">
                {/* Navbar */}
                <header className="h-16 bg-[#FFFFFF] px-6 flex items-center justify-between sticky top-0 z-10">
                    {/* Left */}
                    <div>
                        <p className="text-[16px] font-medium text-[#232948] leading-6">
                            {greeting} Asif
                        </p>
                        <p className="text-[14px] font-normal text-[#232948] leading-[22px]">
                            {dateStr}
                        </p>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-6">
                        {/* Notification */}
                        <div className="relative">
                            <FaBell className="w-6 h-6 text-[#8C92AF]" />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                                3
                            </span>
                        </div>

                        {/* User Info */}
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-[16px] font-medium text-[#232948] leading-6">
                                    Asif Rahman
                                </p>
                                <p className="text-[14px] font-normal text-[#232948] leading-[22px]">
                                    HR Manager
                                </p>
                            </div>
                            <img
                                src="https://i.pravatar.cc/40"
                                alt="profile"
                                className="w-10 h-10 rounded-full"
                            />
                        </div>
                    </div>
                </header>

                {/* Scrollable Outlet */}
                <main className="flex-1 overflow-y-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
