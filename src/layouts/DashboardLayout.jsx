import React, { useState, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router';
import logo from "../assets/logo.png";
import {
    FaBell,
} from 'react-icons/fa';
import {
    RxDashboard,
    RxCube
} from 'react-icons/rx';
import { LuUsers } from 'react-icons/lu';
import { GoGitBranch, GoDatabase } from 'react-icons/go';
import { PiUsers } from 'react-icons/pi';
import { MdOutlinePending } from 'react-icons/md';
import { IoClipboardOutline, IoDocumentTextOutline } from 'react-icons/io5';
import { TbHistory, TbLogout2 } from 'react-icons/tb';
import { CgProfile } from 'react-icons/cg';
import { IoIosArrowDown, IoMdNotificationsOutline } from 'react-icons/io';
import { HiMenuAlt2 } from 'react-icons/hi';

const DashboardLayout = () => {
    const [openEmployee, setOpenEmployee] = useState(false);
    const [openCareer, setOpenCareer] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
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
        <div className="flex h-screen font-['Inter'] bg-[#F5F6FA]">

            {/* ===== Mobile Overlay ===== */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                />
            )}

            {/* ===== Sidebar ===== */}
            <aside
                className={`
                w-64 bg-white fixed h-full border-r border-gray-200 shadow-sm flex flex-col z-40
                transform transition-transform duration-300
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                lg:translate-x-0
            `}
            >
                {/* Logo */}
                <div className="h-16 flex items-center px-4">
                    <img
                        src={logo}
                        alt="logo"
                        className="w-[160px] h-[27.56px] object-contain px-4"
                    />
                </div>

                {/* Nav */}
                <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100%-64px)]">

                    <NavLink to="/dashboard" className="sidebar-link flex items-center">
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
                            <IoIosArrowDown className={`transition ${openEmployee && 'rotate-180'} sidebar-icon`} />
                        </button>

                        {openEmployee && (
                            <div className="w-[209px] bg-[#F5F6FA] rounded-[6px] px-4 py-3 mt-1">
                                <div className="pl-[36px] space-y-3">
                                    {[
                                        ['employee-database', 'Employee Database'],
                                        ['add-employee', 'Add New Employee'],
                                        ['performance-report', 'Performance Report'],
                                        ['performance-history', 'Performance History'],
                                    ].map(([path, label]) => (
                                        <NavLink
                                            key={path}
                                            to={`/${path}`}
                                            className={({ isActive }) =>
                                                `block text-sm transition ${isActive
                                                    ? 'text-black font-medium'
                                                    : 'text-[#5A5F7D] hover:text-black'
                                                }`
                                            }
                                        >
                                            {label}
                                        </NavLink>
                                    ))}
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

                    <NavLink className="sidebar-link flex items-center" to="/dashboard/document-manager">
                        <IoDocumentTextOutline className="sidebar-icon" />
                        Document Manager
                    </NavLink>

                    <NavLink className="sidebar-link flex items-center" to="/notice-board">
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
            <div className="flex-1 flex flex-col lg:ml-64 min-w-0">

                {/* Navbar */}
                <header className="h-16 bg-white px-4 lg:px-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">

                    {/* Left */}
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden text-2xl text-[#232948]"
                        >
                            <HiMenuAlt2 />
                        </button>

                        <div className="min-w-0">
                            <p className="text-[16px] font-medium text-[#232948] truncate">
                                {greeting} Asif
                            </p>
                            <p className="text-[14px] text-[#232948] truncate">
                                {dateStr}
                            </p>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-6 flex-shrink-0">
                        <div className="relative">
                            <IoMdNotificationsOutline className="w-6 h-6 text-[#8C92AF]" />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full px-1">
                                3
                            </span>
                        </div>

                        <div className="flex items-center gap-3 flex-shrink-0">
                            <div className="text-right">
                                <p className="text-[16px] font-medium text-[#232948]">
                                    Asif Rahman
                                </p>
                                <p className="text-[14px] text-[#232948]">
                                    HR Manager
                                </p>
                            </div>
                            <img
                                src="https://i.pravatar.cc/40"
                                alt="profile"
                                className="w-10 h-10 rounded-full flex-shrink-0"
                            />
                        </div>
                    </div>
                </header>

                {/* Outlet */}
                <main className="flex-1 flex flex-col overflow-hidden">
                    <div className="flex-1 p-4 lg:p-6 overflow-y-auto min-w-0">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;